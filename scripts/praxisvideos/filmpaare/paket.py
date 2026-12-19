"""Privates Mac-Paket aus vorbereiteten Filmen und gesichertem App-Ausgangsstand."""

from pathlib import Path
import hashlib, json, zipfile, sys, re

here = Path(__file__).resolve().parent
repo = here.parents[2]
original = Path(sys.argv[1]).resolve()
ziel = Path(sys.argv[2]).resolve()
ziel.mkdir(exist_ok=True, parents=True)


def sha(b):
    return hashlib.sha256(b).hexdigest()


def lese(f):
    return json.loads(f.read_text())


def schreibe(z, name, data):
    z.writestr("Academy308/" + name, data)


def paket():
    neu = [Path("components/video/FilmPaar" + s) for s in [".tsx", ".module.css"]]
    quellen = [p.relative_to(original) for p in original.rglob("*") if p.is_file()]
    assert len(quellen) == 12
    videos = lese(here / "out/katalog.json")["videos"]
    muster = {v["id"] for v in videos}
    videos.extend(lese(f) for f in sorted((here / "out/serie").glob("*.json")))
    assert len(videos) == len({v["id"] for v in videos}) == 308
    ids = {(v["bereich"], v["aufgabeId"], v["rolle"]) for v in videos}
    daten = lese(here / "ton/quellen.json")
    ziele = {
        (b, z["id"])
        for b, key in [
            ("zeichnen", "zeichnen"),
            ("dach", "dach"),
            ("werkstatt", "werk"),
            ("bildtraining", "bild"),
            ("praxis", "praxis"),
        ]
        for z in daten[key]
    }
    ziele.update(
        ("projekte", z["id"] + "-" + s)
        for z in daten["projekt"]
        for s in ["auftrag", "befund", "rechnen", "massnahme", "ablauf", "erklaeren"]
    )
    ziele.update(
        ("rechner", i)
        for i in [
            "uwert",
            *re.findall(r'block\("([^"]+)"', (repo / "components/rechner/Rechner.tsx").read_text()),
        ]
    )
    soll = {(b, k, r) for b, k in ziele for r in ["vormachen", "fehleranalyse"]}
    assert ids == soll and len(ids) == 308, (len(ids), len(soll), ids - soll, soll - ids)
    name = "Academy308.zip"
    tmp = ziel / (name + ".tmp")
    with zipfile.ZipFile(tmp, "w") as z:
        dateien = []
        for q in sorted(quellen + neu):
            assert q.parts[0] in [
                "components",
                "lib",
                "electron",
                "package-lock.json",
                "package.json",
            ]
            b = (repo / q).read_bytes()
            dateien.append(
                dict(
                    name=str(q),
                    vorher=None if q in neu else sha((original / q).read_bytes()),
                    nachher=sha(b),
                )
            )
            schreibe(z, "code/" + str(q), b)
        for v in videos:
            k = v["id"]
            assert v["rolle"] == {"a": "vormachen", "b": "fehleranalyse"}[k[-1]]
            verzeichnis = here / "out" if k in muster else here / "out/serie"
            v["hashes"] = {}
            for suffix in ["mp4", "jpg", "de.vtt"]:
                b = (verzeichnis / (k + "." + suffix)).read_bytes()
                ext = suffix.split(".")[-1]
                v["hashes"][ext] = sha(b)
                schreibe(z, "medien/" + k + "." + ext, b)
            assert v["hashes"]["mp4"] == v["sha256"]
        setup = {n: (here / n).read_bytes() for n in ("Start.sh", "installieren.mjs")}
        setup["paket.json"] = json.dumps(
            dict(quellen=dateien, videos=videos), ensure_ascii=False
        ).encode()
        for n, b in setup.items():
            schreibe(z, n, b)
        schreibe(z, "setup.sha256", "".join(sha(b) + "  " + n + "\n" for n, b in setup.items()))
    with zipfile.ZipFile(tmp) as z:
        assert z.testzip() is None
    h = hashlib.sha256()
    hashes = []
    chunk = 4 * 1024 * 1024
    with tmp.open("rb") as f:
        while b := f.read(chunk):
            hashes.append(sha(b))
            h.update(b)
    m = dict(
        name=name, bytes=tmp.stat().st_size, sha256=h.hexdigest(), chunkSize=chunk, hashes=hashes
    )
    tmp.replace(ziel / name)
    (ziel / "manifest.json").write_text(json.dumps(m))
    print(len(videos), len(ziele), m["bytes"], len(hashes), m["sha256"])


if __name__ == "__main__":
    paket()
