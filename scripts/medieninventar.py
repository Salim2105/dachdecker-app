"""Erfasst Medien und prüft den Bestand ohne Netzwerkzugriff oder Entpacken."""
import argparse
import hashlib
import json
import re
import sys
from pathlib import Path


# Die Archivwerte kommen aus dem Übergabebericht zu 0.23.0.
ARCHIVE = {
    "Dachdecker-LF1-4-Blau.zip": (34, "5d2ff12b8dcb052c4e066b87cf5ba8cca8a796e23f76766659f3dbef04342ebf"),
    "Academy-A.zip": (22, "c0e8a5d57e321d34da1b49cab1e15e373177eb1963e6aad46d77f7d78a4bb5b9"),
    "Academy-B.zip": (22, "d18bb15b95b928055d7c97814c7e1ba106d48b9c95995f3e0190a6bcecfb731b"),
    "Academy478.zip": (478, "4073e01bbe932146d258f746fa68f7a3c3f2e5d5f5030be5f64591cdda43c736"),
    "Academy308.zip": (308, "d8b5eb64d962a3532f3228eeeda3dbf1160107879834162308f31b429074af1e"),
    "Spiele23.zip": (0, "6369ab210292114713bfcfe76169688c41a6c252e22be4677d631e13773e303d"),
}
ENDUNGEN = set("""
.mp4 .mov .m4v .webm .vtt .srt .jpg .jpeg .webp .png .svg .avif .gif .ico .icns
.glb .gltf .hdr .exr .woff .woff2 .otf .ttf .mp3 .wav .ogg .m4a .aac .flac
""".split())


def pruefsumme(pfad):
    h = hashlib.sha256()
    with pfad.open("rb") as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b""):
            h.update(block)
    return h.hexdigest()


def json_lesen(pfad):
    return json.loads(pfad.read_text(encoding="utf-8"))


def quellen(root):
    """Liest die redaktionellen Zuordnungen ohne JavaScript auszuführen."""
    redaktion = (root / "lib/dach3dInhalte.ts").read_text(encoding="utf-8")
    details = {
        key: json.loads(liste)
        for key, liste in re.findall(r'id:\s*"([a-z]\d\d)"[^{}]*?\blf:\s*(\[[^\]]+\])', redaktion)
    }
    werkstatt = (root / "lib/werkstattInhalte.ts").read_text(encoding="utf-8")
    zuordnung = re.findall(r'lfIds:\s*(\[[^\]]+\])', werkstatt)
    if len(zuordnung) != 1:
        raise ValueError("Lernfeldbezug der Werkstatt muss überprüft werden")
    handgriffe = json.loads(zuordnung[0])
    katalog = {}
    for status, datei in [("aktiv", "praxisvideos-inhalte"), ("archiviert", "praxisvideos-archiv")]:
        for v in json_lesen(root / "content" / (datei + ".json"))["videos"]:
            gruppe = f"public/praxisvideos/v{v['version']}/{v['id']}"
            if gruppe in katalog:
                raise ValueError(f"Doppelte Filmkennung {gruppe}")
            daten = {k: v[k] for k in ("id", "titel", "typ", "version", "dauer", "form", "deckung",
                                         "detailId", "pfadId", "slug", "lernpunkte") if k in v}
            daten["kapitel"] = [k["id"] for k in v["kapitel"]]
            daten["lernfelder"] = details[v["detailId"]] if "detailId" in v else handgriffe
            daten["status"] = status
            katalog[gruppe + ".mp4"] = daten
    return details, katalog


def medien(root):
    # Keine Abhängigkeiten, Build-Ausgaben, privaten Filmquellen oder Git-Objekte erfassen.
    for ordner in ("app", "build", "components", "content", "docs", "electron", "lib", "public"):
        yield from (p for p in (root / ordner).rglob("*") if p.suffix.lower() in ENDUNGEN)
    yield from (p for p in root.iterdir() if p.suffix.lower() in ENDUNGEN)


def inventar(root):
    details, katalog = quellen(root)
    dateien = {}
    for pfad in sorted(medien(root)):
        name = pfad.relative_to(root).as_posix()
        if pfad.is_symlink() or pfad.resolve() != pfad or not pfad.is_file():
            raise ValueError(f"Unerwarteter Medienpfad {name}")
        info = {"bytes": pfad.stat().st_size, "sha256": pruefsumme(pfad)}
        version = re.search(r"/v(\d+)/", name)
        if version:
            info["version"] = int(version[1])
        if name.startswith("public/praxisvideos/"):
            info["film"] = str(Path(name).with_suffix(".mp4").as_posix())
        elif name.startswith("public/dach-medien/") and pfad.suffix == ".glb":
            info["variante"] = pfad.parts[-2] if pfad.stem == "uebersicht" else pfad.parts[-3]
            if pfad.name == "modell.glb":
                info["detailId"] = pfad.parent.name
                info["lernfelder"] = details[pfad.parent.name]
        else:
            bereich = re.search(r"(?:^|/)(lf\d\d[ab]?|anhang\d|wiso)(?:[./-])", name)
            if bereich:
                info["lernfelder"] = [bereich[1]]
        dateien[name] = info
    return {
        "schema": 1,
        "freigabe": "Bestand im öffentlichen Repository. Fachliche Prüfung und Freigabe zur Weitergabe offen.",
        "lizenzStandard": "Rechte einzeln klären",
        "lizenzhinweise": {
            "public/buch/": "Buchausschnitte. Weitergabe nur nach Rechteprüfung.",
            "public/fonts/": "SIL OFL 1.1 laut public/fonts/GEIST-LICENSE.txt",
            "public/dach-medien/v2/gemeinsam/royal_esplanade_1k.hdr": "CC0 laut scripts/dach3d/STUDIO.md",
        },
        "externeArchive": {
            n: {"videos": z, "sha256": h, "typ": "Medien" if z else "Quellpaket"}
            for n, (z, h) in ARCHIVE.items()
        },
        # Getrennt von den vor Ort neu berechneten Prüfsummen des Projekts.
        "privateVideobibliothek": {
            "quelle": "Bestätigung des Nutzers zum lokalen SHA-256-Abgleich",
            "originale": 864, "fehlendeOriginale": 0, "zusaetzlicheIdentischeKopien": 78,
            "zusaetzlicheLF4Inhalte": 8, "mp4Dateien": 950, "unterschiedlicheInhalte": 872,
            "zipIntegritaetBestaetigt": True, "begleitdaten": "lokal zu prüfen",
            "fuenfOriginalZipsErforderlich": False,
        },
        "praxisvideos": katalog,
        "dateien": dateien,
    }


def katalog_pruefen(root, daten):
    """Auch beim Anlegen eines Registers die vorhandenen Projektmanifeste beachten."""
    for quelle in ("dach3d-medien", "dach3d-studio-medien", "praxisvideos-medien", "praxisvideos-archiv"):
        for ref in json_lesen(root / "content" / (quelle + ".json"))["assets"]:
            name = "public" + ref["url"]
            ist = daten["dateien"].get(name, {})
            if any(ist.get(k) != ref[k] for k in ("sha256", "bytes")):
                yield f"Abweichung in {quelle} bei {name}"
    for video in daten["praxisvideos"]:
        for endung in (".mp4", ".vtt", ".webp"):
            name = video[:-4] + endung
            if name not in daten["dateien"]:
                yield f"Fehlender Filmbestandteil {name}"
    for name, info in daten["dateien"].items():
        if "film" in info and info["film"] not in daten["praxisvideos"]:
            yield f"Filmzuordnung fehlt für {name}"


def vergleichen(soll, ist):
    for k in sorted(set(soll) | set(ist)):
        if k not in ("dateien", "praxisvideos"):
            if soll.get(k) != ist.get(k):
                yield f"Registerangabe abweichend bei {k}"
            continue
        a, b = soll.get(k, {}), ist[k]
        for name in sorted(a.keys() | b.keys()):
            if name not in b:
                yield f"Fehlt in {k} – {name}"
            elif name not in a:
                yield f"Neu in {k} – {name}"
            elif a[name] != b[name]:
                yield f"Geändert in {k} – {name}"


def archive_pruefen(pfade, pflicht):
    fehler = False
    bestaetigt = 0
    for name, (anzahl, digest) in ARCHIVE.items():
        funde = {p / name for p in pfade if (p / name).is_file()}
        if not funde:
            print(f"Nicht vorgelegt – {name}")
            fehler |= pflicht
            continue
        ok = True
        for pfad in sorted(funde):
            if pruefsumme(pfad) != digest:
                print(f"Falsche Prüfsumme – {pfad}", file=sys.stderr)
                fehler = True
                ok = False
        if ok:
            print(f"SHA-256 bestätigt – {name} ({pfad.stat().st_size} Bytes)")
            bestaetigt += anzahl
    print(f"Bestätigte externe Videopakete enthalten laut Übergabe {bestaetigt} von 864 Filmen.")
    return fehler


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--projekt", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--register", type=Path, help="Standard ist docs/medienregister.json im Projekt")
    parser.add_argument("--erstellen", action="store_true", help="Neues Register anlegen, bestehende Datei schützen")
    parser.add_argument("--archive", type=Path, action="append", default=[], help="Ordner mit ZIPs, mehrfach möglich")
    parser.add_argument("--vollstaendig", action="store_true", help="Alle fünf Medienarchive und Spiele23.zip verlangen")
    args = parser.parse_args()
    root = args.projekt.resolve()
    register = args.register or root / "docs/medienregister.json"
    daten = inventar(root)
    fehler = list(katalog_pruefen(root, daten))
    if args.erstellen:
        if not fehler:
            with register.open("x", encoding="utf-8") as f:
                # Eine Zeile je Medium erleichtert die Sichtung von Git-Diffs.
                def kurz(obj):
                    return json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
                f.write("{\n")
                zeilen = []
                for key, wert in daten.items():
                    if key in ("dateien", "praxisvideos"):
                        inhalt = ",\n".join(f"    {kurz(n)}:{kurz(v)}" for n, v in wert.items())
                        zeilen.append(f"  {kurz(key)}:{{\n{inhalt}\n  }}")
                    else:
                        zeilen.append(f"  {kurz(key)}:{kurz(wert)}")
                f.write(",\n".join(zeilen) + "\n}\n")
            print(f"Neues Register erstellt – {register}")
    else:
        fehler.extend(vergleichen(json_lesen(register), daten))
    for meldung in fehler:
        print(meldung, file=sys.stderr)
    print(f"{len(daten['dateien'])} Projektmedien erfasst, {len(fehler)} Abweichungen.")
    print("Private Mac-Bibliothek laut Übergabe · 864/864 Originale. Lokale Prüfung mit lernvideos.py.")
    archivfehler = archive_pruefen(args.archive, args.vollstaendig) if args.archive or args.vollstaendig else False
    return 1 if fehler or archivfehler else 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (OSError, ValueError, KeyError, TypeError) as exc:
        sys.exit(f"Medienprüfung abgebrochen – {exc}")
