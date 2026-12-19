import numpy as np
import skia as s

import grafik as f

W, H, FPS = 1920, 1080, 25
buf = np.zeros((H, W, 4), dtype="uint8")
surface = s.Surface(buf, colorType=s.ColorType.kRGBA_8888_ColorType)
C = f.C = surface.getCanvas()
C.scale(1.5, 1.5)
R, L, D, P, S, T, E, mix, arr, dash, grad = (
    f.rect,
    f.line,
    f.dot,
    f.poly,
    f.stroke,
    f.txt,
    f.ease,
    f.lerp,
    f.arrow,
    f.dash,
    f.grad,
)
M, N, I, A, B, G = f.MINT, f.INK, f.ICE, f.OR, f.SKY, f.PALE
dark = "#0b2539"
steel = "#628ca2"
navy = "#102e44"
orange = "#fe8745"
white = "#f3fbff"
teal = "#087d74"


def ring(x, y, r, c, width=2):
    D(x, y, r, c, width)


def oval(x, y, rx, ry, c, sw=0):
    C.drawOval(
        s.Rect.MakeXYWH(x - rx, y - ry, 2 * rx, 2 * ry), f.ink(c, sw) if isinstance(c, str) else c
    )


def tag(x, y, t, col=M, size=20):
    w = f.font(size, 2).measureText(t) + 24
    R(x - w / 2, y - 19, w, 38, dark, 9)
    R(x - w / 2, y - 19, w, 38, col, 9, 1.5)
    T(x, y + size * 0.33, t, size, col, 2)


def rectlabel(x, y, w, h, t, col=M, sz=23):
    R(x, y, w, h, col, 9)
    T(x + w * 0.5, y + h / 2 + sz * 0.34, t, sz, N, 3, "center", w - 16)


def block(x, y, words, width=292, sz=26, c=white, b=2, maxrows=4):
    while True:
        lines = []
        row = ""
        for word in words.split():
            n = (row + " " + word).strip()
            if row and f.font(sz, b).measureText(n) > width:
                lines.append(row)
                row = word
            else:
                row = n
        if row:
            lines.append(row)
        if len(lines) <= maxrows:
            break
        sz -= 1
    for i, v in enumerate(lines):
        T(x, y + i * sz * 1.27, v, sz, c, b, "left", width)
    return len(lines)
