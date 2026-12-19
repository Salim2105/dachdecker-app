"""Prüft die privaten Muster und schreibt den Katalog erst nach vollständiger Prüfung."""

import hashlib
import json
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from inhalte import filme

out = Path("out")


def probe(p):
    return json.loads(
        subprocess.check_output(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_streams",
                "-show_format",
                "-show_chapters",
                "-of",
                "json",
                str(p),
            ]
        )
    )


def sek(t):
    h, m, s = t.split(":")
    return 3600 * int(h) + 60 * int(m) + float(s)


def check(k):
    area, target, group, title, seq = filme[k]
    version = 1
    mp = out / (k + ".mp4")
    meta = probe(mp)
    vid, aud, subs = meta["streams"][:3]
    jpg = probe(out / (k + ".jpg"))["streams"][0]
    a = k.endswith("-a")
    assert (jpg["width"], jpg["height"]) == (960, 540)
    assert (vid["width"], vid["height"], vid["r_frame_rate"], vid["codec_name"]) == (
        1920,
        1080,
        "25/1",
        "h264",
    )
    assert aud["codec_name"] == "aac" and subs["codec_name"] == "mov_text"
    assert aud["tags"]["language"] == subs["tags"]["language"] == "deu"
    dur = float(vid["duration"])
    assert abs(dur - float(aud["duration"])) < 0.055
    assert 60 <= dur <= 120 if a else 30 <= dur <= 75
    assert abs(int(vid["nb_frames"]) - dur * 25) < 0.01
    assert meta["format"]["tags"]["title"] == title
    assert [z["tags"]["title"] for z in meta["chapters"]] == [t[0] for t in seq]
    vtt = (out / (k + ".de.vtt")).read_text().strip().split("\n\n")
    assert vtt[0] == "WEBVTT"
    end = 0
    words = []
    for part in vtt[1:]:
        ts, *lines = part.splitlines()
        start, stop = map(sek, ts.split(" --> "))
        assert end <= start < stop <= dur and 1 <= len(lines) <= 2
        end = stop
        words.extend(lines)
    assert " ".join(" ".join(words).split()) == " ".join(z[2] for z in seq)
    subprocess.run(
        [
            "ffmpeg",
            "-nostdin",
            "-v",
            "error",
            "-xerror",
            "-threads",
            "2",
            "-i",
            str(mp),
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
    print(k, dur, "s", len(seq), "Kapitel", len(vtt) - 1, "Untertitel", flush=True)
    return dict(
        id=k,
        version=version,
        bereich=area,
        aufgabeId=target,
        gruppe=group,
        rolle="vormachen" if a else "fehleranalyse",
        titel=title,
        dauer=dur,
        bytes=mp.stat().st_size,
        sha256=hashlib.sha256(mp.read_bytes()).hexdigest(),
        videopfad="/film/" + k + ".mp4",
        vorschaubild="/film/" + k + ".jpg",
        untertitelpfad="/film/" + k + ".de.vtt",
        kapitel=[
            dict(titel=n["tags"]["title"], sekunde=float(n["start_time"])) for n in meta["chapters"]
        ],
    )


if __name__ == "__main__":
    assert set(filme) == {f"{i}-{j}" for i in ("blick", "zirkel", "regen") for j in ("a", "b")}
    with ThreadPoolExecutor(2) as pool:
        videos = list(pool.map(check, filme))
    assert len({v["sha256"] for v in videos}) == 6
    assert len({(v["bereich"], v["aufgabeId"]) for v in videos}) == 3
    subprocess.run(
        [
            "ffmpeg",
            "-nostdin",
            "-v",
            "error",
            "-y",
            "-ss",
            "2",
            "-i",
            "out/blick-b.mp4",
            "-frames:v",
            "1",
            "-filter:v",
            "crop=662:346:318:362",
            "-q:v",
            "2",
            "out/befund.jpg",
        ],
        check=True,
    )
    (out / "katalog.tmp").write_text(
        json.dumps(dict(version=1, videos=videos), indent=2, ensure_ascii=False) + "\n"
    )
    (out / "katalog.tmp").replace(out / "katalog.json")
    print(sum(v["dauer"] for v in videos), "s", sum(v["bytes"] for v in videos), "Bytes")
