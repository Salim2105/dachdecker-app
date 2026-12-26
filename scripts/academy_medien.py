"""Private Academy-ZIPs prüfen und optional neue lokale Mac-Kataloge anlegen."""
import argparse
from collections import defaultdict
import hashlib
import json
import math
import os
from pathlib import Path, PurePosixPath
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile

from medieninventar import ARCHIVE, pruefsumme


ROOT = Path(__file__).resolve().parents[1]
PAARE = "Academy308.zip"
VERTIEFUNG = "Academy478.zip"
PAKETE = {n: p for n, p in ARCHIVE.items() if p[0]}
MIB = 1024 * 1024
ZEIT = re.compile(r"(?:(\d{2,}):)?([0-5]\d):([0-5]\d)\.(\d{3})")


def verlange(ok, grund):
    if not ok:
        raise ValueError(grund)


def sha(daten):
    return hashlib.sha256(daten).hexdigest()


def kennung(thema):
    # Gleiche Kennungen wie in import-vertiefung.cjs und filmpaare/installieren.mjs.
    if not isinstance(thema, str):
        thema = json.dumps(thema, ensure_ascii=False, separators=(",", ":"))
    return sha(thema.encode())[:24]


def appziele():
    ergebnis = subprocess.run(["node", str(ROOT / "scripts/academy_medienziele.mjs")],
                              capture_output=True, timeout=90)
    verlange(not ergebnis.returncode, "App-Ziele nicht lesbar. Node.js 24 und npm ci im Projekt prüfen.")
    return json.loads(ergebnis.stdout)


def praxis():
    register = json.loads((ROOT / "docs/medienregister.json").read_bytes())
    for name, info in register["praxisvideos"].items():
        if info["status"] != "aktiv":
            continue
        digest = pruefsumme(ROOT / name)
        verlange(digest == register["dateien"][name]["sha256"], f"Praxisfilm geändert – {name}")
        yield {"quelle": "App", "id": info["id"], "version": info["version"],
               "titel": info["titel"], "sha256": digest, "datei": name}


def medienaufruf(programm, argumente):
    lauf = subprocess.run([programm, "-v", "error", "-protocol_whitelist", "file", *argumente],
                          capture_output=True, timeout=600)
    verlange(not lauf.returncode and not lauf.stderr.strip(),
             f"{programm} konnte die Datei nicht fehlerfrei lesen.")
    return lauf.stdout


def zeit(wert):
    m = ZEIT.fullmatch(wert)
    verlange(m, "Ungültige Zeitangabe im WebVTT.")
    h, m, s, ms = map(int, m.groups("0"))
    return h * 3600 + m * 60 + s + ms / 1000


def pruefe_text(datei, dauer):
    pruefe_webvtt(datei.read_bytes(), dauer)


def pruefe_webvtt(daten, dauer):
    zeilen = daten.decode("utf-8-sig").splitlines()
    verlange(zeilen and zeilen[0].split()[:1] == ["WEBVTT"], "WebVTT-Kopf fehlt.")
    vorher = -1
    for i, zeile in enumerate(zeilen):
        if "-->" not in zeile:
            continue
        werte = zeile.split()
        verlange(len(werte) >= 3 and werte[1] == "-->", "Ungültige Untertitelzeile.")
        start, ende = zeit(werte[0]), zeit(werte[2])
        verlange(vorher <= start < ende <= dauer + 0.5 and i + 1 < len(zeilen)
                 and zeilen[i + 1].strip() and "-->" not in zeilen[i + 1],
                 "Untertitel leer, unsortiert oder außerhalb der Filmzeit.")
        vorher = start
    verlange(vorher >= 0, "Keine Untertitel gefunden.")


def pruefe_medien(film, bild, text, referenz, komplett):
    daten = json.loads(medienaufruf("ffprobe", [
        "-show_format", "-show_streams", "-of", "json", str(film)]))
    spuren = daten.get("streams", [])
    video = next((s for s in spuren if s["codec_type"] == "video"
                  and not s.get("disposition", {}).get("attached_pic")), None)
    audio = next((s for s in spuren if s["codec_type"] == "audio"), None)
    verlange(video and audio, "Bild- oder Tonspur fehlt.")
    verlange((video["width"], video["height"]) == (1920, 1080), "Auflösung weicht von Full HD ab.")
    dauer = float(daten["format"]["duration"])
    verlange(math.isfinite(dauer) and dauer > 0, "Ungültige Dauer.")
    for wert in [referenz, video.get("duration"), audio.get("duration")]:
        if wert is not None:
            verlange(abs(dauer - float(wert)) <= .5, "Laufzeiten weichen um mehr als 0,5 s ab.")
    pruefe_text(text, dauer)
    medienaufruf("ffmpeg", ["-nostdin", "-xerror", "-i", str(bild),
                            "-map", "0:v:0", "-frames:v", "1", "-f", "null", "-"])
    medienaufruf("ffmpeg", ["-nostdin", "-xerror", "-i", str(film),
                            "-map", f"0:{video['index']}", "-map", f"0:{audio['index']}",
                            *([] if komplett else ["-t", "1"]), "-f", "null", "-"])
    return dauer


def zielpruefung(lf, einheit, kapitel, ziele, hinweise):
    if lf in ziele["kurse"]:
        kurs = ziele["kurse"][lf]
        if einheit:
            verlange(einheit in kurs, f"Veraltete oder ungültige Einheit – {lf}/{einheit}")
            ziel = kurs[einheit]
            verlange(not kapitel or kapitel == ziel["kapitel"], "Kapitel passt nicht zur Einheit.")
            if not ziel["aufgaben"] and not ziel["aktivitaet"]:
                hinweise.append("Einheit ohne direkt hinterlegte Lernaufgabe")
        else:
            verlange(not kapitel or any(z["kapitel"] == kapitel for z in kurs.values()),
                     "Unbekanntes Kapitel.")
            hinweise.append("Keine eindeutige Einheit. Manuell in der App zuordnen.")
    else:
        verlange(lf in ziele["faecher"], "Unbekannter Videobereich.")
        verlange(not einheit or einheit in ziele["faecher"][lf], f"Unbekanntes Ziel – {lf}/{einheit}")
        if not einheit:
            hinweise.append("Fachvideo ohne zugeordnete Übung")


def eintrag(paket, katalog, v, ziele):
    """Erzeuge nur bekannte lokale App-Felder. Keine Pfade oder URLs aus dem Paket übernehmen."""
    hinweise = []
    pfad = PurePosixPath(katalog).parent
    titel = v["titel"]
    verlange(isinstance(titel, str) and titel.strip(), "Titel fehlt.")
    if paket == PAARE:
        thema = v["id"]
        verlange(re.fullmatch(r"[a-z0-9_-]+-[ab]", thema), "Filmkennung ungültig.")
        gruppe, aufgabe, kapitel = v["bereich"], v["aufgabeId"], thema[-1]
        verlange(aufgabe in ziele["paare"].get(gruppe, []), f"Unbekannte Aufgabe – {gruppe}/{aufgabe}")
        verlange(v["rolle"] == {"a": "vormachen", "b": "fehleranalyse"}[kapitel], "Filmrolle falsch.")
        lf, einheit = "filmpaare", gruppe + ":" + aufgabe
        id_ = kennung("filmpaar-v1:" + thema)
        beschreibung = v["gruppe"] + (" · Vormachen" if kapitel == "a" else " · Fehleranalyse")
        namen = ["medien/" + thema + "." + endung for endung in ["mp4", "jpg", "vtt"]]
        summen = [v["hashes"][ext] for ext in ["mp4", "jpg", "vtt"]]
        verlange(summen[0] == v.get("sha256", summen[0]), "Widersprüchliche Prüfsummen.")
    else:
        lf = v.get("lernfeldId") or pfad.name
        einheit, kapitel = v.get("einheitId"), v.get("kapitelId")
        zielpruefung(lf, einheit, kapitel, ziele, hinweise)
        thema = v.get("themaId")
        if paket == VERTIEFUNG:
            verlange(isinstance(thema, str) and thema.strip(), "Themenkennung fehlt.")
            id_ = kennung(["vertiefung", lf, thema])
        else:
            original = v.get("id", "")
            id_ = original if re.fullmatch("[a-f0-9]{24}", original) else kennung(
                ["kurzfilm", lf, thema or original or v["datei"]])
        beschreibung = v.get("beschreibung", "")
        verlange(isinstance(beschreibung, str), "Beschreibung ungültig.")
        namen = [v["datei"], v["vorschaubild"], v["untertitel"]]
        summen = [v["sha256"], v["bildHash"], v["textHash"]]
    verlange(namen[0].endswith(".mp4") and namen[1].endswith((".jpg", ".webp"))
             and namen[2].endswith(".vtt"), "Unbekanntes Medienformat.")
    for name in namen:
        verlange("\\" not in name and not set(name.split("/")) & {"", ".", ".."},
                 "Dateiname verlässt das Paket.")
    verweise = [(str(pfad / name), digest) for name, digest in zip(namen, summen)]
    film = dict(id=id_, quelle=paket, version=v.get("version", 1), lernfeldId=lf,
                einheitId=einheit, kapitelId=kapitel, titel=titel, beschreibung=beschreibung,
                sha256=summen[0], bildHash=summen[1], textHash=summen[2], hinweise=hinweise)
    if thema:
        film["themaId"] = thema
    if paket == VERTIEFUNG:
        film["vertiefung"] = True
    return film, verweise


def entnehme(z, dateiname, erwartet, ziel):
    with z.open(dateiname) as quelle, ziel.open("xb") as kopie:
        shutil.copyfileobj(quelle, kopie, MIB)
    verlange(pruefsumme(ziel) == erwartet, "Prüfsumme falsch – " + dateiname)


def kataloge(z, paket):
    namen = z.namelist()
    verlange(len(namen) == len(set(namen)), "Doppelter Pfad im Archiv.")
    configs = [n for n in namen if PurePosixPath(n).name == "lernvideo-kapitel.json"]
    if paket == PAARE or not configs:
        configs = [n for n in namen if PurePosixPath(n).name == "paket.json"]
    verlange(configs, "Kein Filmkatalog gefunden.")
    for name in sorted(configs):
        verlange(z.getinfo(name).file_size <= 16 * MIB, "Katalog unerwartet groß.")
        config = json.loads(z.read(name))
        videos = config["videos"]
        verlange(isinstance(videos, list) and len(videos) == config.get("anzahl", len(videos)),
                 "Katalog und Anzahl widersprechen sich.")
        for v in videos:
            if config.get("lernfeldId") and not v.get("lernfeldId"):
                v["lernfeldId"] = config["lernfeldId"]
            yield name, v


def paket_pruefen(datei, ziele, ablage, komplett):
    paket = datei.name
    anzahl, digest = PAKETE[paket]
    filme, dateien, rollen = {}, set(), set()
    with datei.open("rb") as quelle:
        h = hashlib.sha256()
        for block in iter(lambda: quelle.read(MIB), b""):
            h.update(block)
        verlange(h.hexdigest() == digest, "Archiv weicht von der bestätigten SHA-256 ab.")
        with zipfile.ZipFile(quelle) as z:
            liste = list(kataloge(z, paket))
            verlange(len(liste) == anzahl, "Unerwartete Anzahl von Filmen im Katalog.")
            for katalog, v in liste:
                film, medien = eintrag(paket, katalog, v, ziele)
                lf, id_ = film["lernfeldId"], film["id"]
                verlange(id_ not in filme, "Doppelte Filmkennung – " + id_)
                if paket == PAARE:
                    rolle = (film["einheitId"], film["kapitelId"])
                    verlange(rolle not in rollen, "Doppelte Rolle im Filmpaar.")
                    rollen.add(rolle)
                ordner = ablage / lf
                ordner.mkdir(exist_ok=True, mode=0o700)
                ziele_im_ordner = []
                for name, soll in medien:
                    ziel = ordner / (id_ + PurePosixPath(name).suffix)
                    entnehme(z, name, soll, ziel)
                    ziele_im_ordner.append(ziel)
                mp4, bild, text = ziele_im_ordner
                dateien.add(medien[0][0])
                film["datei"] = medien[0][0]
                film["bytes"] = mp4.stat().st_size
                verlange(film["bytes"] == v.get("bytes", film["bytes"]), "Dateigröße weicht ab.")
                film["dauer"] = pruefe_medien(mp4, bild, text, v.get("dauer"), komplett)
                basis = f"/__lernvideo/{lf}/{id_}"
                film.update(videopfad=basis+".mp4", vorschaubild=basis+bild.suffix,
                            untertitelpfad=basis+".vtt", quellDatei=mp4.name)
                filme[id_] = film
                if len(filme) % 25 == 0:
                    print(f"{paket} · {len(filme)} von {anzahl} geprüft", flush=True)
            verlange(dateien == {p for p in z.namelist() if p.lower().endswith(".mp4")}
                     and len(dateien) == anzahl, "Nicht zugeordnete oder mehrfach verwendete MP4.")
    if paket == PAARE:
        verlange(all((e, "a") in rollen and (e, "b") in rollen for e, _ in rollen),
                 "Unvollständiges Filmpaar.")
    return list(filme.values())


def katalog_erstellen(ablage, dateien):
    """Erstimport in eine frische, private Ablage. Das Quellverzeichnis bleibt dort bestehen."""
    gruppen = defaultdict(list)
    for film in dateien:
        gruppen[film["lernfeldId"]].append(film)
    for lf, filme in gruppen.items():
        quelle = ablage / lf
        fassung = kennung(sorted((f["id"], f["sha256"]) for f in filme))
        begleiter = quelle / fassung
        begleiter.mkdir(mode=0o700)
        for f in filme:
            mp4 = quelle / f["quellDatei"]
            # Electron vergleicht die Zeit in Millisekunden. Nur Kopien im neuen Ordner normalisieren.
            zeitpunkt = mp4.stat().st_mtime_ns // 1_000_000_000
            os.utime(mp4, (zeitpunkt, zeitpunkt))
            f["geaendertAm"] = zeitpunkt * 1000
            for feld in ["vorschaubild", "untertitelpfad"]:
                name = PurePosixPath(f[feld]).name
                (quelle / name).rename(begleiter / name)
        katalog = dict(version=1, fassung=fassung, lernfeldId=lf, videos=filme,
                       quellOrdner=str(quelle.resolve()))
        with (quelle / "katalog.json").open("x", encoding="utf-8") as stream:
            json.dump(katalog, stream, ensure_ascii=False)


def abgleich(quellen, ziel, importieren=False, komplett=False):
    quelle = {}
    for name in PAKETE:
        funde = { (p / name).resolve() for p in quellen if (p / name).is_file() }
        verlange(len(funde) <= 1, "Mehrere Originale gefunden. Quelle eindeutig angeben – " + name)
        if funde:
            quelle[name] = funde.pop()
    offen = sorted(set(PAKETE) - set(quelle))
    for name in offen:
        print("Fehlt – " + name)
    verlange(quelle, "Keine der fünf Video-ZIPs gefunden. Keine Daten verändert.")
    verlange(not importieren or not offen, "Erstimport nur mit vollständigen Quellen. Teilbestand über --ziel prüfen.")
    ziel = ziel.expanduser()
    verlange(not ziel.is_symlink(), "Verknüpfungen als Ziel sind nicht zulässig.")
    ziel = ziel.resolve()
    verlange(not any((p / ".git/HEAD").exists() or (p / ".git").is_file()
                     for p in (ziel, *ziel.parents)), "Privates Ziel außerhalb des Projekts wählen.")
    verlange(not ziel.exists(), "Ziel existiert bereits. Einen neuen leeren Pfad angeben.")
    ziele = appziele()
    intern = list(praxis())
    ziel.parent.mkdir(parents=True, exist_ok=True)
    verlange(shutil.disk_usage(ziel.parent).free > sum(p.stat().st_size for p in quelle.values()),
             "Zu wenig Platz für die Videokopien.")
    # Verzeichnisse werden exklusiv erstellt. Bei Fehler bleibt die Arbeitskopie
    # außerhalb der App zur Prüfung erhalten. Niemals einen Katalog ersetzen.
    ablage = Path(tempfile.mkdtemp(prefix="Academy-Pruefung-", dir=ziel.parent))
    print("Private Arbeitskopie –", ablage, flush=True)
    filme = []
    for pfad in quelle.values():
        filme.extend(paket_pruefen(pfad, ziele, ablage, komplett or importieren))
    verlange(len({f["id"] for f in filme}) == len(filme), "Kennung in mehreren Paketen vorhanden.")
    hashes = defaultdict(list)
    for f in intern + filme:
        hashes[f["sha256"]].append([f["quelle"], f["id"]])
    doppelt = {h: ids for h, ids in hashes.items() if len(ids) > 1}
    bericht = dict(version=1, fehlend=offen, extern=len(filme), intern=len(intern), doppelt=doppelt,
                   vollstaendigDekodiert=komplett or importieren, fachlichFreigegeben=False,
                   filme=intern + filme)
    if not offen:
        bericht["verschiedeneMP4Dateien"] = len(hashes)
    katalog_erstellen(ablage, filme)
    with (ablage / "Abgleich.json").open("x", encoding="utf-8") as stream:
        json.dump(bericht, stream, ensure_ascii=False, indent=2)
    if importieren:
        verlange(not doppelt, "Doppelte MP4 vor dem Import prüfen. Siehe Abgleich.json.")
    # Nur fertige Bereiche freigeben. Die Originalkopien bleiben außerhalb des
    # aktiven Lernvideoordners. Der Server liest die MP4 am festen Quellort.
    ziel.mkdir(mode=0o700)
    for lf in sorted({f["lernfeldId"] for f in filme}):
        ordner = ziel / lf
        ordner.mkdir(mode=0o700)
        eintrag = ablage / lf / "katalog.json"
        fassung = json.loads(eintrag.read_bytes())["fassung"]
        shutil.copytree(ablage / lf / fassung, ordner / fassung)
        shutil.copyfile(eintrag, ordner / "katalog.json")
    shutil.copyfile(ablage / "Abgleich.json", ziel / "Abgleich.json")
    print(f"{len(filme)} externe Medien technisch geprüft. {len(doppelt)} Gruppen gleicher Bytes.")
    print("Beide Ordner behalten. Fachliche Freigabe offen. Ergebnis –", ziel)
    return 2 if offen else 0


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--quelle", type=Path, action="append", required=True)
    ziel = parser.add_mutually_exclusive_group(required=True)
    ziel.add_argument("--ziel", type=Path, help="Neuer privater Prüfpfad außerhalb der App")
    ziel.add_argument("--mac-erstimport", action="store_true", help="Nur für Dachdecker Neu ohne Lernvideoordner")
    parser.add_argument("--komplett", action="store_true", help="Gesamte Videos mit ffmpeg dekodieren")
    args = parser.parse_args()
    if args.mac_erstimport and sys.platform != "darwin":
        parser.error("Mac-Erstimport nur unter macOS.")
    pfad = args.ziel or Path.home() / "Library/Application Support/Dachdecker Neu/Lernvideos"
    return abgleich(args.quelle, pfad, args.mac_erstimport, args.komplett)


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (ValueError, KeyError, TypeError, OSError, zipfile.BadZipFile, subprocess.SubprocessError) as exc:
        sys.exit(f"Medienabgleich nicht abgeschlossen – {exc}")
