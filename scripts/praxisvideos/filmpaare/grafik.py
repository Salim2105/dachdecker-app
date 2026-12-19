"""Grafikprimitive für die Filmwerkstatt. Koordinaten in 1280 × 720."""

import math
import os
from functools import lru_cache
from math import cos, sin

import skia as s

C = None
N = "#112e42"
T = "#007e78"
M = "#38d0ad"
O = "#f36b36"
R = "#c44324"
W = "#ffffff"
B = "#1384b8"
G = "#557283"
Y = "#ffbf4a"
SKY = "#82d7fa"
PALE = "#d5e7ee"
ICE = "#eff9ff"
PANEL = "#204861"
OR = "#ffad79"
MINT = "#7ad8c4"
INK = "#0b2132"
BG = "#132d42"


def clamp(q):
    return min(1, max(0, q))


def ease(t, a=0, b=1):
    q = clamp((t - a) / (b - a))
    return q * q * (3 - 2 * q)


def lerp(a, b, q):
    return a + (b - a) * q


@lru_cache(None)
def col(c):
    return int(c[1:], 16) | 0xFF000000


@lru_cache(1200)
def ink(c, width=0):
    p = s.Paint(Color=col(c), AntiAlias=True)
    if width:
        p.setStyle(s.Paint.kStroke_Style)
        p.setStrokeWidth(width)
        p.setStrokeCap(s.Paint.kRound_Cap)
        p.setStrokeJoin(s.Paint.kRound_Join)
    return p


def grad(x, y, x1, y1, *colors):
    p = s.Paint(AntiAlias=True)
    p.setShader(s.GradientShader.MakeLinear([(x, y), (x1, y1)], [col(a) for a in colors]))
    return p


def rect(x, y, w, h, c, r=0, sw=0):
    if w <= 0 or h <= 0:
        return
    a = s.Rect.MakeXYWH(x, y, w, h)
    p = ink(c, sw) if isinstance(c, str) else c
    if r:
        C.drawRoundRect(a, r, r, p)
    else:
        C.drawRect(a, p)


def dot(x, y, r, c, sw=0):
    if r > 0:
        C.drawCircle(x, y, r, ink(c, sw) if isinstance(c, str) else c)


def line(x, y, x1, y1, c, sw=3):
    C.drawLine(x, y, x1, y1, ink(c, sw))


def poly(points, c, sw=0, close=True):
    p = s.Path()
    p.moveTo(*points[0])
    for a in points[1:]:
        p.lineTo(*a)
    if close:
        p.close()
    C.drawPath(p, ink(c, sw) if isinstance(c, str) else c)


def stroke(points, c, sw=3):
    poly(points, c, sw, False)


def arrow(x, y, X, Z, c=MINT, w=5, sz=13):
    a = math.atan2(Z - y, X - x)
    u = cos(a)
    v = sin(a)
    line(x, y, X - u * sz * 0.65, Z - v * sz * 0.65, c, w)
    poly(
        [
            (X, Z),
            (X - sz * u + sz * 0.6 * v, Z - sz * v - sz * 0.6 * u),
            (X - sz * u - sz * 0.6 * v, Z - sz * v + sz * 0.6 * u),
        ],
        c,
    )


def dash(x, y, X, Y, c=G, w=2):
    n = max(1, int(math.hypot(X - x, Y - y) / 13))
    for i in range(n):
        line(
            lerp(x, X, i / n),
            lerp(y, Y, i / n),
            lerp(x, X, (i + 0.54) / n),
            lerp(y, Y, (i + 0.54) / n),
            c,
            w,
        )


@lru_cache(None)
def tf(b):
    return s.Typeface.MakeFromFile(
        os.path.join(
            os.environ.get("OPEN_SANS_DIR", "/usr/share/fonts/truetype/open-sans"), "OpenSans-"
        )
        + ["Regular", "Semibold", "Bold", "ExtraBold"][b]
        + ".ttf"
    )


@lru_cache(250)
def font(z, b):
    return s.Font(tf(b), z)


def txt(x, y, text, z=23, c=N, b=2, align="center", limit=1140):
    c = {N: ICE, T: MINT, G: PALE, B: SKY, R: OR}.get(c, c)
    f = font(z, b)
    wid = f.measureText(text)
    if wid > limit:
        f = font(round(z * limit / wid, 1), b)
        wid = f.measureText(text)
    C.drawString(text, x - wid * {"left": 0, "center": 0.5, "right": 1}[align], y, f, ink(c))


def drop(x, y, r, c=SKY):
    dot(x, y, r, c)
    poly([(x - r * 0.88, y - r * 0.47), (x, y - r * 1.95), (x + r * 0.88, y - r * 0.47)], c)
    dot(x - r * 0.28, y - r * 0.16, r * 0.22, W)


def symbol(x, y, k=1):
    C.save()
    C.translate(x, y)
    C.scale(k, k)
    stroke([(0, 23), (24, 2), (48, 23)], MINT, 7)
    stroke([(13, 29), (24, 19), (35, 29)], O, 6)
    C.restore()


def bg():
    rect(0, 0, 1280, 720, grad(0, 0, 1280, 720, "#102639", "#1b405b", "#133148"))
    for x in range(20, 1280, 26):
        for y in range(152, 586, 26):
            dot(x, y, 1.2, "#31546a")
    symbol(57, 29, 0.92)
    txt(116, 51, "DACHDECKER", 19, N, 3, "left")
    txt(257, 51, "ACADEMY", 19, T, 2, "left")
    rect(58, 685, 1164, 5, "#426379", 2)
    line(58, 70, 1221, 70, "#426379", 1)
