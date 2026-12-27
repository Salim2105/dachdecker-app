"""Private Mac-Bibliothek prüfen, sichern oder als separate Kopie für die App vorbereiten."""
import argparse
from collections import Counter, defaultdict
from contextlib import contextmanager
import csv
import hashlib
import json
import math
import os
from pathlib import Path, PurePosixPath
import re
import shutil
import stat
import subprocess
import sys
import tempfile
import unicodedata
import zipfile

from academy_medien import appziele, praxis, pruefe_webvtt, pruefe_medien, verlange, MIB
from medieninventar import pruefsumme

MAC = Path.home() / "Library/Application Support/Dachdecker Neu/Lernvideos"
ZIP = Path.home() / "Desktop/Lernvideos.zip"
KENNUNG = re.compile(r"[0-9a-f]{24}")
MEDIEN = {".mp4", ".vtt", ".jpg", ".webp"}
GRENZE = 16 * MIB


def ziele_laden():
    # Das eigenständige Mac-Paket bringt die Ziele des geprüften App-Stands mit.
    if getattr(__spec__, "origin", None) and getattr(__spec__.loader, "archive", None):
        with zipfile.ZipFile(__spec__.loader.archive) as z:
            daten = json.loads(z.read("videoziele.json"))
    else:
        daten = appziele()
        daten["praxis"] = [p["sha256"] for p in praxis()]
    verlange(sum(map(len, daten["kurse"].values())) == 402, "Zielkatalog unvollständig.")
    return daten


def pfad(name):
    verlange(isinstance(name, str) and name and not set(name.split("/")) & {"", ".", ".."}
             and not any(c in name for c in ("\\", ":", "\0", "\n", "\r")),
             "Unzulässiger relativer Dateipfad.")
    return name


def nur_dateien(root):
    def fehler(exc):
        raise exc
    for ordner, unterordner, dateien in os.walk(root, onerror=fehler):
        for name in unterordner + dateien:
            p = Path(ordner) / name
            verlange(not p.is_symlink() and (p.is_dir() or p.is_file()),
                     "Verknüpfungen und Sonderdateien sind keine Bibliotheksdateien.")
            if p.is_file():
                yield p.relative_to(root).as_posix(), p.stat().st_size


def zip_dateien(z):
    infos = z.infolist()
    verlange(len(infos) <= 100000, "Zu viele ZIP-Einträge.")
    for info in infos:
        name = pfad(info.filename.removesuffix("/"))
        art = stat.S_IFMT(info.external_attr >> 16)
        verlange(not info.flag_bits & 1 and art in (0, stat.S_IFREG, stat.S_IFDIR)
                 and info.orig_filename == info.filename, "Verschlüsselte oder verknüpfte ZIP-Datei.")
        if not info.is_dir():
            yield name, info.file_size


class Quelle:
    """Ein lesender Zugriff für den Ordner und für Finder-ZIPs mit oder ohne Hüllordner."""
    def __init__(self, ort, z):
        self.ort, self.zip = ort, z
        eintraege = list(zip_dateien(z) if z else nur_dateien(ort))
        self.namen = {}
        self.groessen = {}
        bekannt = set()
        for name, groesse in eintraege:
            pfad(name)
            norm = unicodedata.normalize("NFC", name).casefold()
            verlange(norm not in bekannt, "Doppelte oder auf dem Mac kollidierende Dateinamen.")
            bekannt.add(norm)
            self.groessen[name] = groesse
        verlange(sum(self.groessen.values()) < 2 * 1024**4, "Bibliothek unerwartet groß.")
        # Finder-Ressourcen bleiben in der Sicherung, zählen aber nicht als Videos.
        nutzdaten = [n for n in self.groessen if not n.startswith("__MACOSX/")
                     and not PurePosixPath(n).name.startswith("._") and not n.endswith(".DS_Store")]
        self.praefix = "Lernvideos/" if nutzdaten and all(n.startswith("Lernvideos/") for n in nutzdaten) else ""
        self.namen = {n.removeprefix(self.praefix): n for n in nutzdaten}
        self.summen = {}

    def oeffnen(self, name):
        if self.zip:
            return self.zip.open(name)
        datei = self.ort / name
        verlange(datei.resolve(strict=True) == datei and datei.is_file(), "Quelldatei geändert.")
        return datei.open("rb")

    def lesen(self, name):
        original = self.namen[name]
        verlange(self.groessen[original] <= GRENZE, "Katalog oder Begleitdatei zu groß.")
        with self.oeffnen(original) as f:
            daten = f.read(GRENZE + 1)
        verlange(hashlib.sha256(daten).hexdigest() == self.summen[original], "Quelldatei geändert.")
        return daten

    def inventur(self):
        for i, (name, groesse) in enumerate(self.groessen.items(), 1):
            with self.oeffnen(name) as f:
                digest, n = kopieren(f)
            verlange(n == groesse, "Größe beim Lesen geändert.")
            self.summen[name] = digest
            if i % 200 == 0:
                print(f"{i} von {len(self.groessen)} Dateien gelesen", flush=True)
        self.medien = {n: self.summen[original] for n, original in self.namen.items()
                       if PurePosixPath(n).suffix.lower() in MEDIEN | {".json"}}
        self.filme = {n: h for n, h in self.medien.items() if n.lower().endswith(".mp4")}
        verlange(self.filme, "Keine MP4 in dieser Bibliothek.")
        return self

    def kopie(self, name, ziel):
        with self.oeffnen(self.namen[name]) as f, ziel.open("xb") as aus:
            digest, _ = kopieren(f, aus)
        verlange(digest == self.medien[name] == pruefsumme(ziel), "Abweichung in der Kopie.")


@contextmanager
def quelle(ort):
    verlange(not ort.is_symlink(), "Verknüpfung als Quelle abgelehnt.")
    ort = ort.resolve(strict=True)
    if ort.is_dir():
        yield Quelle(ort, None).inventur()
    else:
        verlange(ort.is_file(), "Keine reguläre Datei.")
        with zipfile.ZipFile(ort) as z:
            yield Quelle(ort, z).inventur()


def kopieren(eingang, ausgang=None):
    h = hashlib.sha256()
    n = 0
    for block in iter(lambda: eingang.read(MIB), b""):
        if ausgang is not None:
            ausgang.write(block)
        h.update(block)
        n += len(block)
    return h.hexdigest(), n


def platz(ziel, menge):
    verlange(shutil.disk_usage(ziel).free > menge + 64 * MIB,
             "Zu wenig freier Speicher. Die Quelle bleibt unverändert.")


def sichern(src, ziel):
    """Alle Dateien behalten, auch frühere Fassungen ohne aktiven Katalog."""
    datei = ziel / "Lernvideos.zip"
    platz(ziel, src.ort.stat().st_size if src.zip else sum(src.groessen.values()) + len(src.namen)*1024)
    if src.zip:
        with src.ort.open("rb") as f, datei.open("xb") as out:
            digest, _ = kopieren(f, out)
        verlange(pruefsumme(datei) == digest, "ZIP-Kopie weicht ab.")
    else:
        with zipfile.ZipFile(datei, "x", allowZip64=True) as z:
            for name in src.groessen:
                with src.oeffnen(name) as f, z.open(name, "w", force_zip64=True) as out:
                    digest, _ = kopieren(f, out)
                verlange(digest == src.summen[name], "Quelldatei während der Sicherung geändert.")
        verlange(dict(nur_dateien(src.ort)) == src.groessen, "Bestand während der Sicherung geändert.")
    # Die vollständige ZIP neu öffnen. Der Vergleich schließt auch inaktive Dateien ein.
    with quelle(datei) as neu:
        verlange(neu.summen == src.summen, "ZIP-Leseprobe weicht vom Quellbestand ab.")
    with (ziel / "Lernvideos.sha256").open("x") as f:
        f.write(pruefsumme(datei) + "  Lernvideos.zip\n")


def zahl(n):
    return type(n) in (float, int) and math.isfinite(n)


def videostand(raw, dauer):
    stand = json.loads(raw)
    pos = stand["position"]
    verlange(zahl(pos) and 0 <= pos <= dauer and type(stand["abgeschlossen"]) is bool,
             "Ungültige Wiedergabeposition oder Abschlussangabe.")
    bereiche = stand["gesehen"]
    verlange(isinstance(bereiche, list), "Gesehene Abschnitte fehlen.")
    ende, gesamt = 0, 0
    for paar in bereiche:
        verlange(isinstance(paar, list) and len(paar) == 2 and all(map(zahl, paar))
                 and ende <= paar[0] < paar[1] <= dauer, "Ungültige oder überlappende Wiedergabezeiten.")
        ende = paar[1]
        gesamt += ende - paar[0]
    fertig = gesamt >= dauer - min(.75, dauer * .02)
    verlange(fertig == stand["abgeschlossen"], "Abschluss und tatsächliche Sehzeit widersprechen sich.")
    return {"position": pos, "gesehenSekunden": gesamt, "abgeschlossen": fertig}


def filmuebung(raw, dauer):
    stand = json.loads(raw)
    verlange(isinstance(stand, dict) and set(stand) <= {"stelle", "urteil", "ergebnis"}
             and ("stelle" not in stand or zahl(stand["stelle"]) and 0 <= stand["stelle"] <= dauer)
             and ("urteil" not in stand or stand["urteil"] in ("passt", "pruefen"))
             and ("ergebnis" not in stand or stand["ergebnis"] in ("richtig", "ueben")),
             "Filmübung oder Szenenmarkierung ungültig.")
    return stand


def textbezug(einheit, video, untertitel):
    # Worttreffer sind Sichtungshilfen. Sie ändern weder die Zuordnung
    # noch die persönliche Beurteilung einer Szene.
    def worte(text):
        return set(re.findall(r"[^\W\d_]{5,}", unicodedata.normalize("NFC", text).casefold()))
    allgemein = set(("kannst können erklären welchen welche dieses diese einer einem "
                     "deine sollst damit warum worauf zwischen beispiel baustelle lerneinheit "
                     "richtig verstehen anwenden aufgabe eigenen worten nennen unterscheiden "
                     "sichtbar aufbau wichtig nach dem berücksichtigen beurteilen").split())
    suchworte = worte(einheit["titel"] + " " + einheit["lernziel"]) - allgemein
    text = re.sub(r"<[^>]*>|^.*-->.*$", " ", untertitel.decode("utf-8-sig"), flags=re.M)
    return dict(untertitel=sorted(suchworte & worte(text)),
                katalog=sorted(suchworte & worte(video["titel"] + " " + video["beschreibung"])))


def lernstand(datei):
    with zipfile.ZipFile(datei) as z:
        verlange(z.namelist().count("sicherung.json") == 1
                 and z.getinfo("sicherung.json").file_size <= 32*MIB, "Persönliche Lernstand-ZIP erwartet.")
        s = json.loads(z.read("sicherung.json"))
        verlange(s["app"] == "dachdecker-lernstand" and s["version"] == 2
                 and isinstance(s["daten"], dict), "Keine vollständige Lernstand-ZIP der App.")
        return {k: v for k, v in s["daten"].items() if k.startswith(("lernvideo-stand-", "lernvideo-zuordnung-", "lernvideo-praxis-"))}


def ort_im_paket(kat, lf):
    # Absolute Pfade aus fremden Katalogen nie öffnen. Nur bekannte lokale
    # Verzeichnisformen relativ zur gerade geprüften Quelle neu verbinden.
    basis = kat["quellOrdner"]
    verlange(isinstance(basis, str) and basis.startswith("/") and ".." not in basis.split("/"),
             "Quellordner ungültig.")
    teile = PurePosixPath(basis).parts
    if teile[-2:] == (lf, kat["fassung"]):
        return lf + "/" + kat["fassung"]
    verlange(teile[-1] == lf, "Externer Quellordner. Die Zuordnung muss separat geprüft werden.")
    return lf


def lernziel(lf, v, ziele, manuell, hinweise):
    kap, eid = v["kapitelId"], v["einheitId"]
    verlange(all(x is None or isinstance(x, str) for x in (kap, eid)), "Kapitel oder Einheit ungültig.")
    if lf == "filmpaare":
        gruppe, _, aufgabe = (eid or "").partition(":")
        verlange(aufgabe in ziele["paare"].get(gruppe, []) and kap in ("a", "b"),
                 "Unbekannte Aufgabe oder Rolle im Filmpaar.")
        return eid
    if lf in ziele["faecher"]:
        verlange(not eid or eid in ziele["faecher"][lf], "Ungültige Fachaufgabe.")
        if not eid:
            hinweise.append("Fachaufgabe offen")
        return eid
    kurs = ziele["kurse"][lf]
    kandidaten = [e for e, info in kurs.items() if info["kapitel"] == kap]
    verlange(not kap or kandidaten, "Kapitel gehört nicht zu diesem Lernfeld.")
    verlange(not eid or (eid in kurs and (not kap or eid in kandidaten)),
             "Lerneinheit passt nicht zu Kapitel und Lernfeld.")
    if manuell is not None:
        verlange(not manuell or manuell in kurs, "Persönliche Zuordnung ist veraltet.")
        if manuell != eid:
            hinweise.append("Persönliche Zuordnung weicht vom Katalog ab")
        return manuell
    if not eid and len(kandidaten) == 1:
        return kandidaten[0]
    if not eid:
        hinweise.append("Keine eindeutige Lerneinheit")
    return eid


def pruefe_film(src, lf, kat, v, tief):
    id_ = v["id"]
    verlange(v["lernfeldId"] == lf and isinstance(v["titel"], str) and v["titel"].strip()
             and isinstance(v["beschreibung"], str) and zahl(v["dauer"]) and v["dauer"] > 0,
             "Lernfeld, Titel oder Dauer ungültig.")
    basis = f"/__lernvideo/{lf}/{id_}"
    verlange(v["videopfad"] == basis + ".mp4" and v["vorschaubild"] in (basis+".jpg", basis+".webp")
             and v["untertitelpfad"] == basis + ".vtt", "Medienpfad oder Untertitelverweis fehlt oder ist falsch.")
    ordner = ort_im_paket(kat, lf)
    film = ordner + "/" + pfad(v["quellDatei"])
    begleiter = f"{lf}/{kat['fassung']}/{id_}"
    bild, text = begleiter + PurePosixPath(v["vorschaubild"]).suffix, begleiter + ".vtt"
    verlange(film in src.filme and src.groessen[src.namen[film]] == v["bytes"], "MP4 fehlt oder Größe weicht ab.")
    verlange(bild in src.medien, "Vorschaubild fehlt.")
    verlange(text in src.medien, "Untertiteldatei fehlt.")
    for feld, name in (("sha256", film), ("bildHash", bild), ("textHash", text)):
        verlange(feld not in v or v[feld] == src.medien[name], "Abweichung bei " + feld)
    with src.oeffnen(src.namen[film]) as f:
        verlange(f.read(12)[4:8] == b"ftyp", "MP4-Kopf ungültig.")
    pruefe_webvtt(src.lesen(text), v["dauer"])
    foto = src.lesen(bild)
    if bild.endswith(".jpg"):
        verlange(foto.startswith(b"\xff\xd8\xff") and foto.endswith(b"\xff\xd9") and len(foto)>32,
                 "JPEG unvollständig.")
    else:
        verlange(foto[:4] == b"RIFF" and foto[8:12] == b"WEBP"
                 and int.from_bytes(foto[4:8], "little") + 8 == len(foto), "WebP unvollständig.")
    if tief:
        pfade = [src.ort / src.namen[n] for n in (film, bild, text)]
        pruefe_medien(*pfade, v["dauer"], True)
    return film


def pruefen(src, ziele, daten=None, tief=False):
    if tief:
        verlange(not src.zip and shutil.which("ffmpeg") and shutil.which("ffprobe"),
                 "Für --tief den Ordner und lokal vorhandene Programme ffmpeg und ffprobe verwenden.")
    fehler, warnungen, filme, kataloge, staende = [], [], {}, {}, {}
    offen = set(daten or {})
    rollen = Counter()
    bezuege = defaultdict(list)
    gueltig, kapitel, bereiche = set(), set(), set()
    begleitdateien = 0
    for name in sorted(src.namen):
        if PurePosixPath(name).name != "katalog.json" or name.count("/") != 1:
            continue
        lf = name.split("/")[0]
        try:
            verlange(lf in ziele["kurse"] or lf in ziele["faecher"] or lf == "filmpaare", "Unbekannter Bereich.")
            kat = json.loads(src.lesen(name))
            verlange(kat["version"] == 1 and kat["lernfeldId"] == lf and KENNUNG.fullmatch(kat["fassung"])
                     and isinstance(kat["videos"], list) and kat["videos"], "Katalog ungültig oder leer.")
            kataloge[lf] = kat
        except (ValueError, KeyError, TypeError) as exc:
            fehler.append(f"{name} · {exc}")
            continue
        for i, v in enumerate(kat["videos"], 1):
            stelle = f"{lf} · Eintrag {i}"
            try:
                id_ = v["id"]
                verlange(isinstance(id_, str) and KENNUNG.fullmatch(id_), "Ungültige Film-ID.")
                key = lf + "-" + id_
                verlange(key not in filme, "Doppelte Film-ID im Lernfeld.")
                stand, wahl = ("lernvideo-" + art + "-" + key for art in ("stand", "zuordnung"))
                info = filme[key] = {"hinweise": [], "ziel": None}
                original = pruefe_film(src, lf, kat, v, tief)
                begleitdateien += 1
                if not src.zip:
                    datei = src.ort / src.namen[original]
                    soll = Path(kat["quellOrdner"]) / v["quellDatei"]
                    if datei != soll:
                        info["hinweise"].append("Der gespeicherte Mac-Pfad weicht vom aktuellen Ordner ab")
                    # Dieselbe Millisekundenberechnung wie bei Node.js Stats.
                    sek, ns = divmod(datei.stat().st_mtime_ns, 10**9)
                    if v.get("geaendertAm") != sek * 1000 + ns / 10**6:
                        info["hinweise"].append("Zeitstempel weicht ab. Die App kann das Video in der Quelle sperren")
                info.update(datei=original, sha256=src.filme[original], kapitel=v["kapitelId"])
                eid = lernziel(lf, v, ziele, (daten or {}).get(wahl), info["hinweise"])
                info["ziel"] = eid
                if lf in ziele["kurse"]:
                    offen.discard(wahl)
                    if eid:
                        bezuege[(lf, eid)].append(id_)
                        bereiche.add(lf)
                        einheit = ziele["kurse"][lf][eid]
                        kapitel.add((lf, einheit["kapitel"]))
                        vtt = f"{lf}/{kat['fassung']}/{id_}.vtt"
                        info["bereich"] = lf
                        info["textbezug"] = textbezug(einheit, v, src.lesen(vtt))
                        praxis = f"lernvideo-praxis-{key}-{eid}-v{einheit['uebungsversion']}"
                        if praxis in offen:
                            offen.remove(praxis)
                            info["uebung"] = filmuebung(daten[praxis], v["dauer"])
                if lf == "filmpaare":
                    rollen[eid, v["kapitelId"]] += 1
                gueltig.add(original)
                if stand in offen:
                    offen.remove(stand)
                    staende[key] = videostand(daten[stand], v["dauer"])
            except (ValueError, KeyError, TypeError, IndexError, subprocess.SubprocessError) as exc:
                fehler.append(f"{stelle} · {exc}")
    if not kataloge:
        fehler.append("Kein aktiver App-Katalog gefunden. Keine automatischen Zuordnungen aus Dateinamen.")
    for eid in sorted({e for e, _ in rollen}):
        if rollen[eid, "a"] != 1 or rollen[eid, "b"] != 1:
            fehler.append("Filmpaar fehlt oder ist doppelt belegt · " + eid)
    for k in sorted(offen):
        warnungen.append("Kein aktiver Filmeintrag für gespeicherten Schlüssel · " + k)
    inhalte = Counter(src.filme.values())
    aktiv = {src.filme[n] for n in gueltig}
    zahlen = dict(mp4=len(src.filme), inhalte=len(inhalte), kopien=len(src.filme)-len(inhalte),
                  aktiveKataloge=len(kataloge), katalogplaetze=sum(len(k["videos"]) for k in kataloge.values()),
                  eintraegeMitBildUndUntertiteln=begleitdateien, kapitelMitVerweis=len(kapitel),
                  bereicheMitEinheiten=len(bereiche),
                  aktiveDateien=len(gueltig), aktiveInhalte=len(aktiv),
                  inhalteOhneAktivenVerweis=len(set(inhalte)-aktiv),
                  auchPraxisfilm=len(set(inhalte) & set(ziele["praxis"])),
                  einheitenMitVerweis=len(bezuege), einheitenGesamt=sum(map(len, ziele["kurse"].values())),
                  gepruefteStaende=len(staende) if daten is not None else None,
                  abgeschlossen=sum(s["abgeschlossen"] for s in staende.values()) if daten is not None else None,
                  nichtZugeordneteSchluessel=len(offen), tiefenpruefung=tief)
    if (zahlen["mp4"], zahlen["inhalte"]) != (950, 872):
        warnungen.append("Datei- oder Inhaltszahl unterscheidet sich von der bestätigten Mac-Sicherung.")
    return dict(zahlen=zahlen, fehler=fehler, warnungen=warnungen, filme=filme, staende=staende,
                inaktiveMP4=sorted(set(src.filme)-gueltig), sha256=src.summen), kataloge, bezuege


def schreibe(p, obj):
    with p.open("x", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=2, allow_nan=False)
        f.write("\n")


def importieren(src, ziel, kataloge, ziele):
    """Erst die neu geprüfte Kopie erhält eine Freigabedatei für die App."""
    ordner = ziel / "Lernvideos"
    namen = [n for n in src.medien if PurePosixPath(n).suffix.lower() in MEDIEN]
    platz(ziel, sum(src.groessen[src.namen[n]] for n in namen))
    ordner.mkdir(mode=0o700)
    for n in namen:
        pf = ordner / n
        pf.parent.mkdir(parents=True, exist_ok=True)
        src.kopie(n, pf)
    liste = {}
    for lf, kat in kataloge.items():
        lokal = ordner / ort_im_paket(kat, lf)
        videos = []
        for v in kat["videos"]:
            mp4 = lokal / v["quellDatei"]
            # Electron fordert exakt dieselbe mtime in Millisekunden. Nur Kopien anpassen.
            sek = mp4.stat().st_mtime_ns // 10**9
            os.utime(mp4, (sek, sek))
            neu = {k: v[k] for k in ("id", "lernfeldId", "einheitId", "kapitelId", "titel",
                   "beschreibung", "dauer", "bytes", "quellDatei", "videopfad", "vorschaubild", "untertitelpfad")}
            neu["geaendertAm"] = sek * 1000
            neu["sha256"] = src.filme[mp4.relative_to(ordner).as_posix()]
            videos.append(neu)
        pfad_kat = ordner / lf / "katalog.json"
        schreibe(pfad_kat, dict(version=1, fassung=kat["fassung"], lernfeldId=lf,
                               quellOrdner=str(lokal), videos=videos))
        liste[lf] = pruefsumme(pfad_kat)
    with quelle(ordner) as kopie:
        verlange(kopie.filme == src.filme and all(kopie.medien[n] == src.medien[n] for n in namen),
                 "Medien in der Kopie weichen ab.")
        neu, _, _ = pruefen(kopie, ziele)
        verlange(not neu["fehler"], "Neue Kataloge bei der Leseprobe ungültig.")
    schreibe(ordner / "academy-import.json", {"version": 1, "kataloge": liste})


def bericht(ziel, info, ziele, bezuege):
    zahlen = info["zahlen"]
    zahlen["fehler"] = len(info["fehler"])
    zahlen["hinweise"] = len(info["warnungen"]) + sum(len(f["hinweise"]) for f in info["filme"].values())
    zahlen["einheitenJeBereich"] = {
        lf: {"verknuepft": sum(bool(bezuege.get((lf, eid))) for eid in kurs), "gesamt": len(kurs)}
        for lf, kurs in ziele["kurse"].items()
    }
    zahlen["veraltetePfade"] = sum("Mac-Pfad" in hinweis for f in info["filme"].values() for hinweis in f["hinweise"])
    zahlen["abweichendeZeitstempel"] = sum("Zeitstempel" in hinweis for f in info["filme"].values() for hinweis in f["hinweise"])
    zugeordnet = [f for f in info["filme"].values() if "textbezug" in f]
    zahlen["zugeordneteKursfilme"] = len(zugeordnet)
    zahlen["mitWorttrefferImUntertitel"] = sum(bool(f["textbezug"]["untertitel"]) for f in zugeordnet)
    zahlen["mitFilmuebung"] = sum("ergebnis" in f.get("uebung", {}) for f in zugeordnet) if zahlen["gepruefteStaende"] is not None else None
    schreibe(ziel / "Privater-Bericht.json", info)
    with (ziel / "Filmsichtung.csv").open("x", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f, delimiter=";")
        w.writerow(["Einheit", "Film-ID", "Lernziel", "Übung", "Transfer", "Wörter im Untertitel",
                    "Wörter im Katalog", "Persönliches Urteil", "Szene in s", "Übungsversuch",
                    "Gesehen in s", "Position in s", "Sichtung"])
        for key, film in info["filme"].items():
            if "textbezug" not in film:
                continue
            eid = film["ziel"]
            einheit = ziele["kurse"][film["bereich"]][eid]
            bezug = film["textbezug"]
            praxis = film.get("uebung", {})
            stand = info["staende"].get(key, {})
            naechstes = ("Zuordnung prüfen" if praxis.get("urteil") == "pruefen" else
                         "Szene mit Übung vergleichen" if bezug["untertitel"] else
                         "Untertitel ohne Worttreffer · zuerst sichten")
            w.writerow([eid, key, einheit["lernziel"], einheit["uebung"], einheit["transfer"],
                        ", ".join(bezug["untertitel"]), ", ".join(bezug["katalog"]),
                        praxis.get("urteil", ""), praxis.get("stelle", ""), praxis.get("ergebnis", ""),
                        stand.get("gesehenSekunden", ""), stand.get("position", ""), naechstes])
    with (ziel / "Einheiten.csv").open("x", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f, delimiter=";")
        w.writerow(["Bereich", "Kapitel", "Einheit", "Titel", "Aufgaben", "Aktivität", "Film-IDs", "Zuordnung", "Lernziel", "Übung", "Transfer"])
        for lf, einheiten in ziele["kurse"].items():
            for eid, einheit in einheiten.items():
                ids = bezuege.get((lf, eid), [])
                w.writerow([lf, einheit["kapitel"], eid, einheit["titel"], len(einheit["aufgaben"]),
                            "ja" if einheit["aktivitaet"] else "nein", " ".join(ids),
                            "verknüpft" if ids else "offen", einheit["lernziel"], einheit["uebung"], einheit["transfer"]])
    # Ausschließlich feste Feldnamen und Zahlen, keine Pfade, Titel oder individuellen Stände.
    schreibe(ziel / "Ergebnis.json", zahlen)
    print("MP4 ·", zahlen["mp4"], "· verschiedene Inhalte ·", zahlen["inhalte"],
          "· zusätzliche Kopien ·", zahlen["kopien"])
    print("Einheiten mit Verweis ·", zahlen["einheitenMitVerweis"], "von", zahlen["einheitenGesamt"])
    print("Geprüfte Wiedergabestände ·", zahlen["gepruefteStaende"] if zahlen["gepruefteStaende"] is not None
          else "offen, persönliche Lernstand-ZIP mit --lernstand auswählen")
    print("Fehler ·", zahlen["fehler"], "· Hinweise ·", zahlen["hinweise"])
    print("Nur Ergebnis.json enthält die Zusammenfassung ohne persönliche Dateipfade.")


def originalabgleich(liste, src, info):
    # Die fünf ZIP-Prüfsummen sind keine Liste der einzelnen MP4-Inhalte.
    werte = set()
    with liste.open(encoding="utf-8-sig") as f:
        for zeile in f:
            if not zeile.strip() or zeile.lstrip().startswith("#"):
                continue
            digest = zeile.split()[0].lower()
            verlange(re.fullmatch("[a-f0-9]{64}", digest), "Erwarte eine SHA-256 pro Zeile.")
            werte.add(digest)
    verlange(len(werte) == 864, "Für --originale sind 864 verschiedene MP4-Prüfsummen nötig.")
    vorhanden = set(src.filme.values())
    aktiv = {v["sha256"] for v in info["filme"].values() if "sha256" in v and v["datei"] not in info["inaktiveMP4"]}
    info["zahlen"].update(originaleInQuelle=len(werte & vorhanden), originaleAktiv=len(werte & aktiv))
    if werte - vorhanden:
        info["fehler"].append("Die gewählte Quelle enthält nicht alle vorgelegten Originalprüfsummen.")
        info["fehlendePruefsummen"] = sorted(werte - vorhanden)


def durchlauf(ort, ausgabe, ziele, aktion="pruefen", vergleich=None, stand=None, tief=False, originale=None):
    ort = ort.expanduser()
    ausgabe = ausgabe.expanduser().resolve(strict=True)
    verlange(ausgabe.is_dir() and not any((p / ".git/HEAD").is_file() or (p / ".git").is_file()
                                         for p in (ausgabe, *ausgabe.parents)),
             "Bitte einen vorhandenen privaten Ordner außerhalb von Git wählen.")
    for p in (ort, vergleich, MAC):
        if p:
            verlange(not ausgabe.is_relative_to(p.expanduser().resolve()), "Ziel darf nicht in der Quelle liegen.")
    ziel = Path(tempfile.mkdtemp(prefix="Academy-Privat-", dir=ausgabe))
    print("Neuer privater Ordner ·", ziel, flush=True)
    with quelle(ort) as src:
        if aktion == "sichern":
            sichern(src, ziel)
            print("Sicherung vollständig gelesen und verglichen.")
        daten = lernstand(stand.expanduser()) if stand else None
        info, kataloge, bezuege = pruefen(src, ziele, daten, tief)
        if originale:
            originalabgleich(originale.expanduser(), src, info)
        if vergleich:
            print("Vergleiche zweite Quelle …", flush=True)
            with quelle(vergleich.expanduser()) as andere:
                a, b = Counter(src.filme.values()), Counter(andere.filme.values())
                info["zahlen"].update(nurQuelle=sum((a-b).values()), nurVergleich=sum((b-a).values()),
                                     identischerMedienbestand=src.medien == andere.medien)
                if a != b:
                    info["fehler"].append("MP4-Inhalte oder Anzahl identischer Kopien unterscheiden sich.")
                if src.medien != andere.medien:
                    info["abweichend"] = sorted(n for n in src.medien.keys() | andere.medien.keys()
                                                if src.medien.get(n) != andere.medien.get(n))
                    info["warnungen"].append("Pfade, Begleitdateien oder Kataloge unterscheiden sich.")
        bericht(ziel, info, ziele, bezuege)
        if info["fehler"]:
            print("Offene Fehler. Keine Freigabe für die App.")
            return 2
        if aktion == "importieren":
            importieren(src, ziel, kataloge, ziele)
            print("Separate Bibliothek zum Testen ·", ziel / "Lernvideos")
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("aktion", nargs="?", choices=["pruefen", "sichern", "importieren"], default="pruefen")
    parser.add_argument("--quelle", type=Path, help="Lernvideos-Ordner oder ZIP")
    parser.add_argument("--vergleich", type=Path, help="Zweite Quelle zum Dateivergleich")
    parser.add_argument("--ausgabe", type=Path, default=Path.home(), help="Vorhandener privater Zielordner")
    parser.add_argument("--lernstand", type=Path, help="Persönliche Lernstand-ZIP der App, nur lesend")
    parser.add_argument("--originale", type=Path, help="Optional 864 MP4-Prüfsummen, je eine SHA-256 am Zeilenanfang")
    parser.add_argument("--tief", action="store_true", help="Aktive Filme im Ordner vollständig mit FFmpeg dekodieren")
    a = parser.parse_args()
    ort = a.quelle or (MAC if MAC.is_dir() else ZIP)
    vergleich = a.vergleich or (ZIP if not a.quelle and ort == MAC and ZIP.is_file() else None)
    if not ort.expanduser().exists():
        parser.error("Keine lokale Bibliothek gefunden. Mit --quelle einen Ordner oder eine ZIP auswählen.")
    return durchlauf(ort, a.ausgabe, ziele_laden(), a.aktion, vergleich, a.lernstand, a.tief, a.originale)


if __name__ == "__main__":
    os.umask(0o077)
    try:
        sys.exit(main())
    except (OSError, ValueError, TypeError, KeyError, RuntimeError, zipfile.BadZipFile,
            subprocess.SubprocessError, OverflowError) as exc:
        sys.exit(f"Abgebrochen · {exc}. Originale unverändert. Unfertige Kopien nicht verwenden.")
