"""Privates Delta für Version 0.21 und 0.22. Keine Videodateien im Paket."""
from hashlib import sha256
from pathlib import Path
import argparse
import json
from zipfile import ZipFile, ZIP_DEFLATED

HIER = Path(__file__).resolve().parent
REPO = HIER.parents[1]
FILME = REPO / "scripts/praxisvideos/filmpaare"
BESTAND = ["components/lernspiele/Lernspiele.tsx", "lib/lernFortsetzung.ts", "scripts/gen-sw.mjs"]
NEU = [
    "components/lernspiele/Spielpfad.tsx",
    "components/lernspiele/Spielpfad.module.css",
    "lib/spielpfad.ts",
    *["public/spielwerkstatt/" + f for f in ("modell.html", "spiel.js", "werkbank.js", "stil.css")],
]


def sha(data):
    return sha256(data).hexdigest()


def bauen(stand22, archiv, ziel):
    with ZipFile(archiv) as zip22:
        katalog = zip22.read("Academy308/paket.json")
    erlaubt = {n: [None] for n in NEU}
    for name in BESTAND:
        erlaubt[name] = [sha((stand22 / name).read_bytes())]
    for q in json.loads(katalog)["quellen"]:
        name = q["name"]
        ref = stand22 if name in ("package.json", "package-lock.json") else REPO
        if sha((ref / name).read_bytes()) != q["nachher"]:
            raise ValueError(f"Ungeprüfte Abweichung vom Filmpaket bei {name}")
        erlaubt[name] = [q["vorher"], q["nachher"]]
    eintraege = []
    start = (FILME / "Start.sh").read_bytes()
    inhalt = {
        "Start.sh": start,
        "installieren.mjs": (HIER / "installieren.mjs").read_bytes(),
        "Filme.sh": start.replace(b"node installieren.mjs", b"node filme.mjs --nach-spielen"),
        "filme.mjs": (FILME / "installieren.mjs").read_bytes(),
        "filme.sha256": sha(katalog).encode(),
    }
    for name, hashes in sorted(erlaubt.items()):
        daten = (REPO / name).read_bytes()
        inhalt["code/" + name] = daten
        eintraege.append(dict(pfad=name, vorher=hashes, nachher=sha(daten)))
    inhalt["quellen.json"] = json.dumps(eintraege, indent=2).encode()
    inhalt["setup.sha256"] = "".join(
        f"{sha(d)}  {n}\n" for n, d in inhalt.items() if not n.startswith("code/")
    ).encode()
    with ZipFile(ziel, "w", ZIP_DEFLATED, compresslevel=9) as out:
        for name, daten in inhalt.items():
            out.writestr("Spiele23/" + name, daten)
    print(ziel, ziel.stat().st_size, sha(ziel.read_bytes()))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for argument in ("stand22", "archiv", "ziel"):
        parser.add_argument(argument, type=Path)
    args = parser.parse_args()
    bauen(args.stand22, args.archiv, args.ziel)
