"""Einzeldatei für Python ab 3.10 mit dem aktuellen Lehrplan, ohne private Daten."""
from pathlib import Path
import argparse
import json
import zipfile

from lernvideos import ziele_laden


def bauen(ziel):
    daten = ziele_laden()
    with zipfile.ZipFile(ziel, "x", compression=zipfile.ZIP_DEFLATED) as z:
        for name in ("medieninventar.py", "academy_medien.py"):
            z.write(Path(__file__).with_name(name), name)
        z.write(Path(__file__).with_name("lernvideos.py"), "__main__.py")
        z.writestr("videoziele.json", json.dumps(daten, ensure_ascii=False))
    with zipfile.ZipFile(ziel) as z:
        if z.testzip() is not None:
            raise ValueError("Nicht lesbare Datei im Werkzeug.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("ziel", type=Path)
    bauen(parser.parse_args().ziel)
