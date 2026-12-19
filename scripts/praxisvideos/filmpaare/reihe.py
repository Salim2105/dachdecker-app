"""Filmproduktion mit Haltezeiten zwischen den einzelnen Zeichenbewegungen."""

from pathlib import Path
from serie import serien, daten
import sys, math, wave, subprocess, textwrap, hashlib, time, json, av
from fractions import Fraction
from functools import lru_cache
import skia as s
import numpy as np
from PIL import Image
import machen as grund
from flaeche import C, buf, M, A, I, B, G, N, grad, R, D, L, P, S, T, block, arr, E, mix, dash
from machen import stamp
from math import sin, pi, cos

root = Path("../../../public/dach-medien/v2")
src = Path("ton/serie")
out = Path("out/serie")
out.mkdir(exist_ok=True)


@lru_cache(maxsize=24)
def bild(path):
    im = Image.open(path).convert("RGB")
    return s.Image.fromarray(
        np.asarray(im.convert("RGBA")), colorType=s.ColorType.kRGBA_8888_ColorType, copy=True
    )


def bildfeld(path, x, y, w, h, zoom=1):
    a = bild(str(path))
    q = min(w / a.width(), h / a.height()) * zoom
    C.save()
    C.clipRRect(s.RRect.MakeRectXY(s.Rect.MakeXYWH(x, y, w, h), 10, 10), True)
    C.drawImageRect(
        a,
        s.Rect.MakeXYWH(
            x + (w - a.width() * q) / 2, y + (h - a.height() * q) / 2, a.width() * q, a.height() * q
        ),
        s.SamplingOptions(s.FilterMode.kLinear),
    )
    C.restore()


def label(x, y, w, t, c=M):
    R(x - w / 2, y - 19, w, 38, N, 9)
    T(x, y + 7, t, 21, c, 2, "center", w - 12)


def schema(name, p, zeichen=0):
    path = Path("ton/skizzen/" + name + ".png")
    R(12, 13, 740, 373, "#eef6f7", 12)
    breite = max(1, 740 * p)
    C.save()
    if zeichen:
        C.clipRect(s.Rect.MakeXYWH(12, 13, breite, 374))
    bildfeld(path, 12, 13, 740, 373)
    C.restore()
    if zeichen and p < 1:
        x = 12 + breite
        L(x, 17, x, 380, "#e96b39", 2.4)
        D(x, 80 + 208 * p, 7, "#eb7034")


def dachsicht(d, n, j, p, b):
    z = daten["dach"][n]
    typ = z["formen"][0]
    path = root / (typ + ("-warmdach" if typ == "flachdach" else "-falzziegel")) / z["id"]

    def zeig(art, x, w, txt, f):
        bildfeld(path / (art + ".webp"), x, 9, w, 372, 1.08 + 0.085 * p)
        label(x + w / 2, 405, w - 10, txt, f)

    if b and j in [1, 4]:
        zeig("fehler", 5, 373, "Fehlerstelle", A)
        zeig("nah", 386, 373, "Nach der Korrektur", M)
        L(382, 34, 382, 34 + p * 316, G, 2)
    elif b:
        zeig(
            "fehler" if j != 2 else "aufbau",
            64,
            636,
            "Fehlerbild" if j != 2 else "Aufbau prüfen",
            A,
        )
    else:
        an = ["nah", *[w["ansicht"] for w in z["schritte"]], "schnitt", "aufbau", "nah"][j]
        zeig(
            an,
            64,
            636,
            {"nah": "Im Detail", "aufbau": "Auseinandergezogen", "schnitt": "Schnittansicht"}[an],
            M,
        )


def werk(n, j, p, b):
    z = daten["werk"][n]
    slug = z["slug"]
    bib = n >= 10
    if j == 0 or j == 2 and b:
        schema("werk" + str(n), p, True)
        label(382, 410, 378, "Schulmodell · Beispielmaße")
        return
    if slug == "wasser":
        from tafeln import wasser

        wasser(j, p, bib)
        return
    x, y = 120, 61
    for i in range(7):
        yy = y + 49 * i
        R(x, yy, 515, 14, "#daa573", 3)
        L(x, yy + 11, x + 515, yy + 11, "#805333", 2)

    def tile(u, v, ww, hh, hi):
        r = ww * 0.43 if bib else 6
        R(u + 1, v + 6, ww, hh, "#652e2a", r)
        R(u, v, ww, hh, grad(u, v, u + ww, v, "#9b442b", "#ed9061", "#b4482b"), r)
        if bib:
            R(u, v, ww, hh / 2, "#d26440", 2)
        else:
            for c in [u + 8, u + ww - 14]:
                R(c, v, 7, hh - 2, "#ffc091", 3)
                L(c + 8, v + 4, c + 8, v + hh - 5, "#86371f", 2)
        if hi:
            R(u, v, ww, hh, M, r, 3)

    if slug in ["schnitt", "bearbeiten", "ziegel"]:
        R(77, 23, 605, 369, N, 18)
        tile(275, 57, 195, 302, False)
        if slug == "ziegel":
            arr(120, 147, 270, 99, M, 3)
            T(180, 195, "Kopf", 23, I)
            arr(590, 210, 470, 235, B, 3)
            T(574, 171, "Flanke", 23, I)
            arr(236, 57, 236, 57 + 302 * p, M, 4)
            T(172, 287, "Länge", 22, M)
        else:
            xx = 415
            S([(xx, 53), (xx, 53 + p * 301)], M, 5)
            for yy in (53, 354):
                D(xx, yy, 7, I)
            L(xx + 7, 221, 564, 221, A, 3)
            T(590, 208, "Rand", 23, A)
            T(350, 211, "Teil", 25, N)
        label(382, 412, 573, "Geometrie prüfen · Funktionsbereiche erhalten")
        return
    cols = 7 if bib else 5
    if slug in ["messen", "laengen", "breiten"]:
        if slug != "laengen":
            for i in range(cols + 1):
                xx = x + i * 515 / cols
                if i / cols <= p:
                    dash(xx, y - 16, xx, y + 325, M, 3)
            arr(x, 25, x + 515 * p, 25, M, 3)
        if slug != "breiten":
            for i in range(7):
                if i / 6 <= p:
                    D(x - 22, y + 49 * i, 6, A)
            arr(x - 45, y, x - 45, y + 294 * p, A, 3)
        label(382, 411, 610, "Prinzip · Bezugslinien am Übungsfeld")
        return
    for i in range(5):
        for l in range(cols + (i % 2 if bib else 0)):
            step = (i * cols + l) / (5 * cols)
            if p < step and slug == "verlegen":
                continue
            u = x + 515 / cols * (l - (0.5 if i % 2 and bib else 0))
            v = 260 - 49 * i
            tile(
                u,
                v,
                515 / cols - 3,
                106 if bib else 79,
                slug == "kontrolle" and (i, l) == (2, j % cols),
            )
            if slug == "befestigen" and step <= p and i == 2 and l in [0, 2, 4]:
                D(u + 22, v + 59, 6, M)
    label(382, 410, 650, "Prinzipdarstellung · Verlegeplan am Produkt prüfen")


def art(k, j, p, t):
    d = serien[k]
    q = d["quelle"]
    n = q["nr"]
    typ = q["art"]
    b = k.endswith("b")
    if typ == "dach":
        dachsicht(d, n, j, p, b)
    elif typ == "werk":
        werk(n, j, p, b)
    else:
        from tafeln import fach

        fach(d, j, p, b)


def vtt(cues):
    result = "WEBVTT\n\n"
    for _, a, b, text in cues:
        lines = textwrap.wrap(text, 41, break_on_hyphens=False, break_long_words=False)
        groups = ["\n".join(lines[i : i + 2]) for i in range(0, len(lines), 2)]
        lens = [max(len(x), 30) for x in groups]
        for i, t in enumerate(groups):

            def ct(o):
                return stamp(a + (b - a) * sum(lens[:o]) / sum(lens))

            result += ct(i) + " --> " + ct(i + 1) + "\n" + t + "\n\n"
    return result


def hashfile(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def render(k, d, probe=False):
    if (out / (k + ".json")).exists() and not probe:
        return
    tic = time.monotonic()
    ton = json.loads((src / (k + ".json")).read_text())
    assert ton["schritte"] == d["schritte"]
    cues = ton["zeiten"]
    total = ton["dauer"]
    seq = d["schritte"]
    nb = len(seq)
    grund.filme[k] = (d["bereich"], d["ziel"], d["gruppe"], d["titel"], seq)
    grund.SZENEN[k.split("-")[0]] = art
    pos = [next(u[1] for u in cues if u[0] == j) for j in range(nb)] + [total]
    pos[0] = 0
    if probe:
        image = Image.new("RGB", (960, 270 * math.ceil(nb / 2)))
        for j in range(nb):
            grund.draw(k, j, 1, pos[j], total, 4)
            image.paste(Image.fromarray(buf).resize((480, 270)), (j % 2 * 480, j // 2 * 270))
        image.save("probe/" + k + ".jpg", quality=90)
        return
    fps = 25
    meta = src / (k + ".meta")
    meta.write_text(
        ";FFMETADATA1\n"
        + "".join(
            f"[CHAPTER]\nTIMEBASE=1/1000\nSTART={round(pos[j] * 1000)}\nEND={round(pos[j + 1] * 1000)}\ntitle={z[0]}\n"
            for j, z in enumerate(seq)
        )
    )
    sub = out / (k + ".de.vtt")
    sub.write_text(vtt(cues))
    raw = src / (k + ".mp4")
    dest = av.open(str(raw), "w")
    vs = dest.add_stream("libx264", rate=fps)
    vs.width = 1920
    vs.height = 1080
    vs.pix_fmt = "yuv420p"
    vs.thread_count = 1
    vs.codec_context.time_base = tb = Fraction(1, fps)
    vs.options = {
        "preset": "veryfast",
        "crf": "20",
        "tune": "animation",
        "bf": "0",
        "g": "180",
        "sc_threshold": "0",
    }
    sws = av.video.reformatter.VideoReformatter()
    frames = {0, round(total * fps) - 1}
    for j, u, v, speech in cues:
        frames.add(math.ceil(u * fps))
    for j, u in enumerate(pos[:-1]):
        frames.update(math.ceil(u * fps) + i * 2 for i in range(14))
    for i in range(4):
        frames.add(math.ceil(fps * (pos[-2] - 3.2 + i * 0.78)))
    saved = False
    for fi in sorted(frames):
        t = fi / fps
        j = max(z for z in range(nb) if pos[z] <= t + 0.000001)
        p = E(t - pos[j], 0, 0.99)
        grund.draw(k, j, p, t, total, pos[j + 1] - t)
        if j == 1 and p >= 0.99 and not saved:
            Image.fromarray(buf).resize((960, 540), Image.Resampling.LANCZOS).convert("RGB").save(
                out / (k + ".jpg"), quality=89
            )
            saved = True
        frame = sws.reformat(av.VideoFrame.from_numpy_buffer(buf, format="rgba"), format="yuv420p")
        frame.pts = fi
        frame.time_base = tb
        for pkt in vs.encode(frame):
            dest.mux(pkt)
    for pkt in vs.encode(None):
        dest.mux(pkt)
    dest.close()
    mp = out / (k + ".mp4")
    subprocess.run(
        [
            "ffmpeg",
            "-nostdin",
            "-v",
            "error",
            "-y",
            "-threads",
            "1",
            "-i",
            str(raw),
            "-i",
            str(src / (k + ".wav")),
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
            "title=" + d["titel"],
            "-metadata:s:s:0",
            "language=deu",
            "-metadata:s:a:0",
            "language=deu",
            "-c:v",
            "copy",
            "-c:a",
            "aac",
            "-b:a",
            "80k",
            "-c:s",
            "mov_text",
            "-movflags",
            "+faststart",
            str(mp),
        ],
        check=True,
    )
    info = json.loads(
        subprocess.check_output(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_format",
                "-show_chapters",
                "-show_streams",
                "-of",
                "json",
                str(mp),
            ]
        )
    )
    vid, aud, cap = info["streams"][:3]
    dur = float(vid["duration"])
    assert (
        vid["width"],
        vid["height"],
        aud["codec_name"],
        cap["codec_name"],
        len(info["chapters"]),
    ) == (1920, 1080, "aac", "mov_text", nb)
    assert abs(dur - float(aud["duration"])) < 0.085
    assert 60 <= dur <= 120 if k.endswith("-a") else 30 <= dur <= 75
    rec = dict(
        id=k,
        version=1,
        bereich=d["bereich"],
        aufgabeId=d["ziel"],
        gruppe=d["gruppe"],
        rolle="vormachen" if k.endswith("-a") else "fehleranalyse",
        titel=d["titel"],
        dauer=dur,
        bytes=mp.stat().st_size,
        sha256=hashfile(mp),
        videopfad="/film/" + k + ".mp4",
        vorschaubild="/film/" + k + ".jpg",
        untertitelpfad="/film/" + k + ".de.vtt",
        kapitel=[
            dict(titel=n["tags"]["title"], sekunde=float(n["start_time"])) for n in info["chapters"]
        ],
    )
    (out / (k + ".json")).write_text(json.dumps(rec, ensure_ascii=False))
    print(
        k,
        round(dur, 1),
        len(frames),
        round(mp.stat().st_size / 1e6, 1),
        round(time.monotonic() - tic, 2),
        flush=True,
    )


if __name__ == "__main__":
    if sys.argv[1] == "probe":
        for k in sys.argv[2:]:
            render(k, serien[k], True)
    else:
        for i, (k, d) in enumerate(
            (k, d) for k, d in serien.items() if d["quelle"]["art"] in sys.argv[3:]
        ):
            if i % int(sys.argv[2]) != int(sys.argv[1]):
                continue
            while not (src / (k + ".json")).exists():
                time.sleep(2)
            render(k, d)
