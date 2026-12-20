"""Findet die fünf Academy-Filmpakete auch in Unterordnern und unter anderen Namen.

Liest lokal und entpackt nichts. Nur mit --sichern-in entstehen neue Dateien.
"""
import argparse
import os
from pathlib import Path
import sys

from medien_sichern import sichern
from medieninventar import ARCHIVE, pruefsumme


def suchen(quellen, alle_zips=False):
    werte = {sha: name for name, (anzahl, sha) in ARCHIVE.items() if anzahl}
    treffer = {}
    kataloge = []
    fehler = []
    gelesen = set()

    def warnen(exc):
        fehler.append(str(exc))

    for quelle in quellen:
        quelle = quelle.expanduser().resolve(strict=True)
        if not quelle.is_dir():
            raise ValueError(f"Kein Ordner – {quelle}")
        for ordner, unterordner, dateien in os.walk(quelle, onerror=warnen, followlinks=False):
            unterordner[:] = sorted(n for n in unterordner if n not in {'.git', 'node_modules', '.next', '__MACOSX'})
            for datei in sorted(dateien):
                name = datei.casefold()
                if not name.endswith('.zip') and name not in {'lernvideo-kapitel.json', 'paket.json'}:
                    continue
                pfad = Path(ordner) / datei
                try:
                    if pfad.is_symlink() or not pfad.is_file():
                        continue
                    if not name.endswith('.zip'):
                        kataloge.append(pfad)
                        continue
                    if not alle_zips and not any(w in name for w in ('academy', 'dachdecker', 'lf1-4')):
                        continue
                    info = pfad.stat()
                    kennung = info.st_dev, info.st_ino
                    if kennung in gelesen:
                        continue
                    print(f"Prüfe ZIP {len(gelesen)+1} · {info.st_size/1048576:.1f} MiB", flush=True)
                    original = werte.get(pruefsumme(pfad))
                    gelesen.add(kennung)
                    if original:
                        treffer.setdefault(original, pfad)
                except OSError as exc:
                    warnen(exc)
    return treffer, kataloge, fehler


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('ordner', nargs='+', type=Path, help='Zu prüfende lokale Ordner')
    parser.add_argument('--alle-zips', action='store_true', help='Auch vollständig umbenannte ZIP-Dateien lesen')
    parser.add_argument('--sichern-in', type=Path, help='Optionaler privater Zielordner für verifizierte Kopien')
    args = parser.parse_args()
    try:
        treffer, kataloge, fehler = suchen(args.ordner, args.alle_zips)
        for name, (anzahl, _) in ARCHIVE.items():
            if anzahl:
                print(name, '·', treffer.get(name, 'nicht bestätigt'))
        print(f"Bestätigte Archive für {sum(ARCHIVE[n][0] for n in treffer)} von 864 Filmen laut Übergabe.")
        for katalog in kataloge:
            print("Möglicher Katalog, Inhalt ungeprüft ·", katalog)
        for problem in fehler:
            print("Lesefehler ·", problem, file=sys.stderr)
        if args.sichern_in and treffer:
            sichern([], args.sichern_in, treffer)
        else:
            print("Keine Dateien geschrieben.")
        return 2 if fehler else 0
    except (OSError, ValueError) as exc:
        print(exc, file=sys.stderr)
        return 1


if __name__ == '__main__':
    sys.exit(main())
