from pathlib import Path
import subprocess, json, re, hashlib, sys
from concurrent.futures import ThreadPoolExecutor
from serie import serien

base = Path("out")


def check(k):
    work = base if serien[k]["quelle"]["art"] == "muster" else base / "serie"
    m = work / (k + ".mp4")
    vtt = (work / (k + ".de.vtt")).read_text().strip().split("\n\n")
    assert vtt[0] == "WEBVTT"
    end = 0
    text = []

    def sec(val):
        h, m, s = val.split(":")
        return 3600 * int(h) + 60 * int(m) + float(s)

    for part in vtt[1:]:
        stamp, *lines = part.splitlines()
        a, b = map(sec, stamp.split(" --> "))
        assert end <= a < b and 1 <= len(lines) <= 2, k
        text.extend(lines)
        end = b
    if work != base:
        rec = json.loads((work / (k + ".json")).read_text())
        assert rec["sha256"] == hashlib.sha256(m.read_bytes()).hexdigest() and end < rec["dauer"]
        q = json.loads(Path("ton/serie", k + ".json").read_text())
        assert " ".join(" ".join(text).split()) == " ".join(
            " ".join(t[-1] for t in q["zeiten"]).split()
        )
        assert serien[k]["schritte"] == q["schritte"]
        assert rec["aufgabeId"] == serien[k]["ziel"]
    assert (work / (k + ".jpg")).stat().st_size > 5000
    sig = hashlib.sha256(m.read_bytes()).hexdigest()
    mark = Path("probe/ok") / sig
    if not mark.exists():
        subprocess.run(
            [
                "ffmpeg",
                "-nostdin",
                "-v",
                "error",
                "-xerror",
                "-threads",
                "1",
                "-i",
                m,
                "-map",
                "0:v",
                "-map",
                "0:a",
                "-f",
                "null",
                "-",
            ],
            check=True,
        )
        mark.write_text(k)
    return sig


if __name__ == "__main__":
    Path("probe/ok").mkdir(exist_ok=True)
    todo = [
        k
        for k in serien
        if (base / "serie" / (k + ".json")).exists() or (base / (k + ".mp4")).exists()
    ]
    print("Prüfe", len(todo), flush=True)
    with ThreadPoolExecutor(2) as pool:
        hashes = list(pool.map(check, todo))
    assert len(set(hashes)) == len(todo)
    assert len(todo) == 308 or "teil" in sys.argv
    print("Vollständig dekodiert", len(todo))
