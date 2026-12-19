import json
import math
import subprocess
import sys
import textwrap
import time
import wave
from fractions import Fraction
from pathlib import Path

import av
import skia as s
from PIL import Image

import blick
import grafik as f
import regen
import zirkel
from flaeche import (
    FPS,
    A,
    C,
    D,
    G,
    H,
    I,
    L,
    M,
    N,
    R,
    T,
    W,
    block,
    buf,
    grad,
    mix,
)
from inhalte import filme

SZENEN = {"blick": blick.art, "zirkel": zirkel.art, "regen": regen.art}


def drawgrid():
    f.bg()
    R(56, 147, 768, 439, grad(0, 147, 0, 586, "#1f4a65", "#19374f"), 20)
    R(56, 147, 768, 439, "#52778d", 20, 1.6)
    for x in range(77, 810, 20):
        for y in range(166, 579, 20):
            D(x, y, 1, "#335970")
    R(844, 147, 379, 439, N, 20)
    R(844, 147, 379, 439, "#41647b", 20, 1.6)


drawgrid()
base = buf.copy()


def draw(k, j, p, t, total, dt):
    buf[:] = base
    lf, task, area, title, seq = filme[k]
    name, info, _ = seq[j]
    b = k.endswith("b")
    accent = A if b else M
    T(
        1222,
        51,
        area.upper() + "     /     " + ("B     FEHLERANALYSE" if b else "A     VORMACHEN"),
        18,
        accent,
        2,
        "right",
        680,
    )
    T(57, 121, title, 41, I, 3, "left", 1040)
    n = len(seq)
    T(1222, 116, "%02d   /   %02d" % (j + 1, n), 21, G, 2, "right", 135)
    C.save()
    C.translate(58, 149)
    C.clipRect(s.Rect.MakeWH(764, 435))
    SZENEN[k.split("-")[0]](k, j, p, t)
    C.restore()
    R(871, 179, 11, 11, accent, 4)
    phase = (
        "DU BIST DRAN"
        if j == n - 2
        else ("AUFLÖSUNG" if j == n - 1 else "SCHRITT  " + str(j + 1).zfill(2))
    )
    T(894, 192, phase, 18, accent, 2, "left", 300)
    block(870, 246, name, 322, 31, I, 3, 2)
    L(870, 320, 1194, 320, "#395669", 2)
    block(871, 372, info, 316, 26, G, 1, 5)
    if j == n - 2:
        for i in range(4):
            D(884 + i * 24, 540, 6, accent if dt >= (i * 0.78 + 0.12) else "#385569")
        T(1189, 546, "Pause möglich", 18, G, 2, "right")
    else:
        for a in range(n):
            z = 321 / n
            R(871 + z * a, 537, z - 5, 6, "#35566b", 3)
            if a <= j:
                R(871 + z * a, 537, (z - 5) * (1 if a < j else p), 6, accent, 3)
    R(58, 685, 1164 * t / total, 5, accent, 2)


def stamp(t):
    x = round(t * 1000)
    return "00:%02d:%02d.%03d" % (x // 60000, x // 1000 % 60, x % 1000)


def mux(raw, k, sub, meta, mp, total):
    title = filme[k][3]
    subprocess.run(
        [
            "ffmpeg",
            "-nostdin",
            "-v",
            "error",
            "-y",
            "-i",
            str(raw),
            "-i",
            "ton/" + k + ".wav",
            "-i",
            str(sub),
            "-i",
            str(meta),
            "-map",
            "0:v",
            "-map",
            "1:a",
            "-map",
            "2:s",
            "-map_chapters",
            "3",
            "-metadata",
            "title=" + title,
            "-metadata:s:s:0",
            "language=deu",
            "-metadata:s:a:0",
            "language=deu",
            "-c:v",
            "copy",
            "-af",
            f"loudnorm=I=-17:TP=-2:LRA=8,aresample=44100,apad,atrim=end_sample={round(total * FPS) * 1764},asetpts=N/SR/TB",
            "-ar",
            "44100",
            "-c:a",
            "aac",
            "-b:a",
            "112k",
            "-c:s",
            "mov_text",
            "-movflags",
            "+faststart",
            str(mp),
        ],
        check=True,
    )


def run(k, probe):
    t0 = time.monotonic()
    lf, task, area, title, seq = filme[k]

    cues = json.loads(Path("ton", k + ".json").read_text())
    with wave.open("ton/" + k + ".wav") as wav:
        total = wav.getnframes() / wav.getframerate()
    pos = [next(a for n, a, b, s in cues if n == j) for j in range(len(seq))] + [total]
    pos[0] = 0
    if probe:
        image = Image.new("RGB", (1280, 360 * math.ceil(len(seq) / 2)))
        for j in range(len(seq)):
            p = 0.81 if j != 2 else 0.53
            draw(k, j, p, mix(pos[j], pos[j + 1], p), total, 2)
            image.paste(Image.fromarray(buf).resize((640, 360)), ((j % 2) * 640, (j // 2) * 360))
        image.save("probe/" + k + ".jpg", quality=90)
        return
    out = Path("out")
    vtt = "WEBVTT\n\n"
    for j, a, b, text in cues:
        lines = textwrap.wrap(text, 40, break_on_hyphens=False, break_long_words=False)
        groups = ["\n".join(lines[i : i + 2]) for i in range(0, len(lines), 2)]
        lens = [max(len(x), 30) for x in groups]
        for i, words in enumerate(groups):

            def ct(o):
                return stamp(a + (b - a) * sum(lens[:o]) / sum(lens))

            vtt += ct(i) + " --> " + ct(i + 1) + "\n" + words + "\n\n"
    sub = out / (k + ".de.vtt")
    sub.write_text(vtt)
    meta = Path("ton", k + ".meta")
    meta.write_text(
        ";FFMETADATA1\n"
        + "".join(
            f"[CHAPTER]\nTIMEBASE=1/1000\nSTART={round(pos[j] * 1000)}\nEND={round(pos[j + 1] * 1000)}\ntitle={z[0]}\n"
            for j, z in enumerate(seq)
        )
    )
    raw = Path("ton", k + ".mp4")
    dest = av.open(str(raw), "w")
    vs = dest.add_stream("libx264", rate=FPS)
    vs.width = W
    vs.height = H
    vs.pix_fmt = "yuv420p"
    vs.thread_count = 2
    vs.codec_context.time_base = tb = Fraction(1, FPS)
    vs.options = {
        "preset": "veryfast",
        "crf": "18",
        "tune": "animation",
        "g": str(FPS * 2),
        "sc_threshold": "0",
    }
    sws = av.video.reformatter.VideoReformatter()
    j = 0
    for n in range(round(total * FPS)):
        t = n / FPS
        if t >= pos[j + 1]:
            j += 1
        p = (t - pos[j]) / (pos[j + 1] - pos[j])
        draw(k, j, p, t, total, pos[j + 1] - t)
        if n == round((pos[poster[k]] + 0.77 * (pos[poster[k] + 1] - pos[poster[k]])) * FPS):
            Image.fromarray(buf).resize((960, 540), Image.Resampling.LANCZOS).convert("RGB").save(
                out / (k + ".jpg"), quality=92
            )
        frame = sws.reformat(av.VideoFrame.from_numpy_buffer(buf, format="rgba"), format="yuv420p")
        frame.pts = n
        frame.time_base = tb
        for pkt in vs.encode(frame):
            dest.mux(pkt)
    for pkt in vs.encode(None):
        dest.mux(pkt)
    dest.close()
    mp = out / (k + ".mp4")
    mux(raw, k, sub, meta, mp, total)
    print(
        k,
        round(total, 1),
        round(mp.stat().st_size / 1e6, 1),
        "MB",
        round(time.monotonic() - t0, 2),
        "s",
        flush=True,
    )


poster = {"zirkel-a": 3, "zirkel-b": 2, "blick-a": 3, "blick-b": 1, "regen-a": 5, "regen-b": 2}
if __name__ == "__main__":
    for ordner in ["probe", "ton", "out"]:
        Path(ordner).mkdir(exist_ok=True)
    auswahl = [k for k in sys.argv[1:] if k != "probe"]
    for k in auswahl or filme:
        if k not in filme:
            raise SystemExit("Unbekannter Film " + k)
        run(k, "probe" in sys.argv)
