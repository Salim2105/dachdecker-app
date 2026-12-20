"""Originalpakete der Academy in einen neuen privaten Ordner kopieren und nochmals lesen."""
import argparse
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

from medieninventar import ARCHIVE, pruefsumme


def neuer_ordner(ziel, platz):
    ziel = ziel.expanduser().resolve(strict=True)
    if not ziel.is_dir():
        raise ValueError("Bitte einen vorhandenen Zielordner wählen.")
    if any((p / ".git").is_file() or (p / ".git/HEAD").is_file() for p in (ziel, *ziel.parents)):
        raise ValueError("Private Archive außerhalb von Git sichern. Bitte einen privaten Ordner wählen.")
    frei = shutil.disk_usage(ziel).free
    if frei < platz:
        raise ValueError(f"Zu wenig Platz. Benötigt werden mindestens {platz} Bytes, verfügbar sind {frei}.")
    return Path(tempfile.mkdtemp(prefix="Academy-Archive-", dir=ziel))


def sichern(quellen, ziel, fundorte=None):
    """Erst die Quellen prüfen. Auch ein Teilbestand kann unersetzlich sein."""
    gefunden = {}
    offen = []
    for name, (_, soll) in ARCHIVE.items():
        kandidaten = [ordner.expanduser() / name for ordner in quellen]
        if fundorte and name in fundorte:
            kandidaten.append(fundorte[name])
        for pfad in kandidaten:
            if not pfad.is_file():
                continue
            print(f"Prüfe Original – {name}", flush=True)
            if pruefsumme(pfad) == soll:
                gefunden[name] = pfad
                break
            print(f"Abweichung, überspringe diese Datei – {pfad}", file=sys.stderr)
        if name not in gefunden:
            offen.append(name)
            print(f"Kein bestätigtes Original – {name}")
    if not gefunden:
        raise ValueError("Keine passenden Originale gefunden. Es wurde kein Sicherungsordner angelegt.")

    kopie = neuer_ordner(ziel, sum(p.stat().st_size for p in gefunden.values()))
    print(f"Neuer Ordner – {kopie}", flush=True)
    gleiches_geraet = any(p.stat().st_dev == kopie.stat().st_dev for p in gefunden.values())
    if gleiches_geraet:
        print("Mindestens eine Quelle liegt auf demselben Volume. Für Ausfallschutz separat sichern.")
    summen = []
    filme = 0
    for name, pfad in gefunden.items():
        print(f"Kopiere und prüfe – {name}", flush=True)
        neu = kopie / name
        with pfad.open("rb") as quelle, neu.open("xb") as ausgabe:
            shutil.copyfileobj(quelle, ausgabe, length=1024 * 1024)
            ausgabe.flush()
            os.fsync(ausgabe.fileno())
        anzahl, soll = ARCHIVE[name]
        if pruefsumme(neu) != soll:
            raise ValueError(f"Kopie von {name} weicht ab. Diesen Ordner nicht zur Wiederherstellung verwenden.")
        summen.append(f"{soll}  {name}\n")
        filme += anzahl
    with (kopie / "SHA256SUMS").open("x", encoding="utf-8") as ausgabe:
        ausgabe.writelines(summen)
    stand = "Teilbestand" if offen else "Alle Originalpakete bestätigt"
    bericht = [stand, f"{len(gefunden)} von {len(ARCHIVE)} ZIP-Dateien geprüft.",
               f"Laut Übergabe enthalten die bestätigten Pakete {filme} von 864 Filmen.",
               "Die Prüfung vergleicht Archivbytes. Sie prüft keine Wiedergabe oder Zugriffsrechte."]
    if gleiches_geraet:
        bericht.append("Mindestens eine Quelle und Kopie teilen sich ein Volume.")
    if offen:
        bericht.extend(["Fehlende oder abweichende Pakete", *offen])
    with (kopie / "Pruefbericht.txt").open("x", encoding="utf-8") as ausgabe:
        ausgabe.write("\n".join(bericht) + "\n")
    print("\n".join(bericht))
    return kopie, offen


def mac_ordner(frage):
    if sys.platform != "darwin":
        raise ValueError("Bitte --quelle und --ziel angeben.")
    auswahl = subprocess.run(
        ["osascript", "-e", f'POSIX path of (choose folder with prompt "{frage}")'],
        text=True, capture_output=True, check=False,
    )
    pfad = auswahl.stdout.rstrip("\n")
    if auswahl.returncode or not pfad:
        raise ValueError("Ordnerauswahl abgebrochen. Es wurde nichts kopiert.")
    return Path(pfad)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--quelle", type=Path, action="append", help="Ordner mit den Original-ZIPs, mehrfach möglich")
    parser.add_argument("--ziel", type=Path, help="Privater Zielordner auf einem zweiten Datenträger")
    args = parser.parse_args()
    try:
        quellen = args.quelle or [mac_ordner("Ordner mit den Original-ZIPs der Academy auswählen")]
        ziel = args.ziel or mac_ordner("Privaten Zielordner auf einem zweiten Datenträger wählen")
        _, offen = sichern(quellen, ziel)
        return 2 if offen else 0
    except (OSError, ValueError) as exc:
        print(f"Keine abgeschlossene Sicherung – {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
