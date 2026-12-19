from math import cos, pi, sin

import grafik as f
from flaeche import (
    A,
    B,
    C,
    D,
    E,
    G,
    I,
    L,
    M,
    N,
    P,
    R,
    S,
    arr,
    grad,
    mix,
    oval,
    ring,
    tag,
    white,
)


def leaf(x, y, ang, r=1, shade=0):
    C.save()
    C.translate(x, y)
    C.rotate(ang)
    C.scale(r, r)
    P(
        [(-26, 0), (-13, -12), (0, -14), (13, -7), (24, 0), (12, 10), (-1, 13), (-17, 9)],
        ["#ffb145", "#b95b24", "#dd7527"][shade % 3],
    )
    L(-30, 1, 18, 0, "#823812", 2)
    for i in [-13, -3, 8]:
        for side in [1, -1]:
            L(i, 0, i + 6, side * 7, "#994b1b", 1.3)
    C.restore()


def ripple(x, y, t, k=1):
    for a in range(2):
        u = (a / 2 + t * 0.65) % 1
        oval(x, y, (16 + 41 * u) * k, (5 + 16 * u) * k, "#70d6f1" if u < 0.77 else "#43b2d8", 1.6)


def drain(x, y, q):
    C.save()
    C.translate(x, y)
    C.scale(q, q)
    for r, c in [(61, "#304655"), (56, "#acc4ca"), (52, "#172839"), (45, "#0c2531")]:
        D(0, 0, r, c)
    for j in range(12):
        u = j * pi / 6
        L(14 * cos(u), 14 * sin(u), 49 * cos(u), 49 * sin(u), "#e0e9ec", 6)
        L(14 * cos(u), 14 * sin(u) + 1, 49 * cos(u), 49 * sin(u) + 1, "#7896a0", 2.4)
    ring(0, 0, 45, "#c7dce0", 6)
    D(0, 0, 21, "#869ba4")
    D(-1, -1, 15, "#c9d4db")
    D(0, 0, 6, "#465b6c")
    C.restore()


def pond(x, y, w, h, t):
    if w < 1:
        return
    ps = []
    for i in range(83):
        a = i * 2 * pi / 83
        r = (
            1
            + 0.071 * sin(5 * a + 0.6 * t)
            + 0.06 * cos(3 * a + 1.6)
            + 0.025 * sin(9 * a - 0.3 * t)
        )
        ps.append((x + w * cos(a) * r, y + h * sin(a) * r))
    P(ps, grad(0, y - h, 0, y + h, "#0279af", "#30bce6"))
    P(ps, "#63dcfc", 2)
    for i in range(7):
        xx = x + (0.4 * sin(i * 3.1 + t * 0.6) + 0.18 * cos(i + t * 0.45)) * w
        yy = y + 0.62 * h * cos(i * 4.74 + t * 0.3)
        L(xx - w * 0.12, yy, xx + w * 0.11, yy, "#7cdff7", 2)


def top(x, y, scale, t, wet, mode):
    C.save()
    C.translate(x, y)
    C.scale(scale, scale)
    R(-174, -151, 364, 333, "#0e293e", 10)
    R(-180, -163, 360, 330, "#8fa2aa", 10)
    R(-180, -163, 360, 311, "#e1e9e9", 9)
    R(-168, -150, 336, 285, grad(-168, -150, 166, 135, "#546b78", "#94a7ae"), 5)
    for i in [-111, -56, 0, 55, 110]:
        L(i, -149, i, 134, "#506777", 1.6)
        L(i + 2, -149, i + 2, 134, "#9dacb4", 1.7)
    for a in [0, 1, 2, 3]:
        xx = -168 if a % 2 else 168
        yy = -149 if a < 2 else 134
        L(xx, yy, 36, -9, "#667d87", 1)
    pond(-60 if mode == "senke" else 36, 28 if mode == "senke" else -9, wet * 110, wet * 86, t)
    drain(36, -9, 0.45)
    if mode == "fluss":
        for i in range(8):
            w = pi * i / 4
            for k in range(2):
                u = 1 - ((t * 0.33 + k * 0.5 + i * 0.14) % 1)
                r = 34 + u * 94
                xx = 36 + cos(w) * r
                yy = -9 + sin(w) * r
                arr(xx, yy, xx - 16 * cos(w), yy - 16 * sin(w), "#98edff", 2.8, 7.5)
    C.restore()


def cap(t, y=41):
    tag(382, y, t, G, 19)


def rain(t):
    for i in range(38):
        x = 106 + (i * 239 % 475)
        yy = 75 + ((i * 37 + t * 188) % 105)
        L(x, yy, x - 2, yy + 11, "#64bde4", 2)


def slope(x):
    return 266 - max(0, (abs(351 - x) - 31)) * 0.20


def section(t, high=0, level=0, blocked=0, pipe=1, emergency=0, explain=False):
    # Model section. A low point on either side of the drain.
    cx = 351
    left = 320
    right = 382
    lower = 266
    d = lower - high
    rim = 614
    for lo, hi in [(80, left), (right, rim)]:
        P(
            [(lo, slope(lo)), (hi, slope(hi)), (hi, 339), (lo, 339)],
            grad(0, 240, 0, 340, "#ffd895", "#c98e57"),
        )
        for x in range(lo + 6, hi - 10, 15):
            L(x, slope(x) + 11, x + 7, 332, "#d59d60", 1.7)
        R(lo, 339, hi - lo, 7, "#66485b")
        R(lo, 346, hi - lo, 35, "#93a9b5")
        for x in range(lo + 9, hi - 8, 20):
            S([(x, 361), (x + 3, 354), (x + 8, 364), (x, 361)], "#516778", 1.7)
        L(lo, slope(lo), hi, slope(hi), N, 13)
        L(lo, slope(lo) - 4, hi, slope(hi) - 4, "#899fa8", 3)
    R(43, 123, 37, 258, "#9badb5")
    R(39, 118, 46, 10, I, 2)
    L(80, 125, 80, slope(80), N, 10)
    if emergency:
        R(rim, 123, 37, 44, "#97aeb6")
        R(rim, 203, 37, 178, "#97aeb6")
        L(rim, 125, rim, 166, N, 9)
        L(rim, 202, rim, slope(rim), N, 9)
        R(rim, 161, 87, 7, "#bcccd1", 2)
        R(rim, 196, 87, 9, "#b4c5cc", 2)
        L(rim, 198, rim + 86, 198, N, 3)
    else:
        R(rim, 123, 37, 258, "#9badb5")
        L(rim, 125, rim, slope(rim), N, 9)
    R(610, 118, 46, 10, I, 2)
    # Anschluss, Rohr im Schnitt
    R(left, d, 62, 407 - d, "#0b2739")
    for sgn in [-1, 1]:
        x = cx + sgn * 31
        S(
            [
                (x + sgn * 46, lower - 14),
                (x + sgn * 17, lower - 10),
                (x + sgn * 13, d - 9),
                (x, d - 9),
                (x, 405),
            ],
            "#c4d2d7",
            9,
        )
        L(x + sgn * 2, d, x + sgn * 2, 406, "#6a8593", 3)
    if level > 0:
        y = lower - 9 - level
        ps = [
            (x, y + 1.5 * sin(t * 4 + x * 0.09)) for x in range(86, 610, 4) if slope(x) - 8 > y + 1
        ]
        if len(ps) > 1:
            tail = [(x, slope(x) - 7) for x, _ in ps[::-1]]
            P(ps + tail, grad(0, y, 0, lower, "#63d6f8", "#147cb5"))
            S(ps, "#a8eeff", 2)
            for xx in [174, 238, 473, 508]:
                if slope(xx) - y > 27:
                    L(xx + sin(t * 2) * 9, y + 13, xx + sin(t * 2) * 9 + 24, y + 13, "#baf4ff", 2)
        if high:
            for sgn in [-1, 1]:
                x = cx + sgn * 31
                R(min(cx, x + sgn * 12), d - 4, 43, lower - d, "#193246")
                L(x + sgn * 13, lower - 9, x + sgn * 13, d - 9, "#dce8ed", 6)
    if pipe > 0:
        for i in range(5):
            x = 332 + i * 9
            w = (3 if i % 2 else 5) * pipe
            L(x, d - 6, x, 404, "#2ba5d6", w)
            for k in range(3):
                y = d + ((k * 0.333 + t * 1.14 + i * 0.11) % 1) * (393 - d)
                L(x, y, x, y + 11, "#a2edff", min(2.6, w))
    for sgn in [-1, 1]:
        if explain or pipe > 0.65:
            for n in range(3):
                z = (t * 0.41 + n / 3) % 1
                x = cx + sgn * (67 + 158 * (1 - z))
                y = slope(x) - 21
                if explain:
                    arr(x, y, x - sgn * 23, y + 4.6, B, 4, 10)
                else:
                    f.drop(x, y + 3, 4.7, B)
    # Gitter
    for i in range(8):
        x = cx - 37 + i * 10.55
        h = 19 + 16 * sin(i * pi / 7)
        L(x, d - 10, x, d - 10 - h, "#233c4d", 7)
        L(x - 1, d - 10, x - 1, d - 10 - h, "#cfdade", 3.3)
    S(
        [
            (cx - 39, d - 14),
            (cx - 36, d - 32),
            (cx - 17, d - 45),
            (cx + 17, d - 45),
            (cx + 36, d - 32),
            (cx + 39, d - 14),
        ],
        "#c9d9df",
        6,
    )
    for i in range(6):
        if blocked <= 0:
            break
        x = cx - 41 + i * 15
        y = d - 29 - sin(i * 0.62) * 15
        leaf(
            x - (1 - blocked) * 55,
            y - (1 - blocked) * 160,
            sin(i * 3.6) * 55,
            blocked * (0.85 if i % 2 else 0.7),
            i,
        )
    if emergency:
        if level > 60:
            L(597, 192, 699, 192, B, 7)
            S([(699, 192), (712, 196), (718, 209), (720, 258)], B, 7)
            for k in range(4):
                f.drop(720, 263 + ((k / 4 + t * 1.3) % 1) * 130, 5, B)
        tag(617, 74, "Notüberlauf", A)
        arr(636, 98, 667, 178, A, 2, 9)


def art(k, j, p, t):
    if k == "blick-a":
        if j == 0:
            top(204, 208, 0.88, t, 1 - 0.94 * E(p, 0.12, 0.87), "fluss")
            top(554, 208, 0.88, t, 0.72, "senke")
            tag(205, 395, "Dach 1", M)
            tag(554, 395, "Dach 2", A)
        elif j == 1:
            top(276, 224, 1.12, t, 0.32, "fluss")
            ring(316, 214, 44 + 5 * sin(t * 3), M, 3)
            L(356, 202, 511, 164, M, 2.4)
            drain(594, 164, 1.33)
            tag(594, 291, "Laubfangkorb", M)
        elif j in (2, 3):
            rain(t)
            section(t, pipe=E(p, 0.42, 0.71) if j == 2 else 1, explain=j == 2)
            if j == 2:
                cap("Schnitt  /  Gefälle überhöht")
                tag(348, 149, "Tiefpunkt", M, 18)
                arr(348, 170, 350, 207, M, 3)
            else:
                cap("Abdichtung   ›   Einlauf   ›   Rohr")
            if j == 3:
                q = (t * 0.30) % 1
                if q < 0.62:
                    x = mix(104, 350, q / 0.62)
                    y = slope(x) - 17
                else:
                    x = 350
                    y = mix(249, 398, (q - 0.62) / 0.38)
                D(x, y, 9, white)
                D(x, y, 6, "#047eba")
        elif j == 4:
            e = E(p, 0.08, 0.54)
            section(t, high=42 * e, level=31 * E(p, 0.33, 0.92), pipe=1 - e)
            cap("Freier Korb, erhöhte Kante")
            if p > 0.44:
                arr(467, 139, 407, 219, A, 3)
                tag(483, 114, "Kante", A, 17)
        else:
            top(270, 218, 1.10, t, 0.68, "senke")
            tag(603, 141, "Einlauf", M)
            arr(547, 148, 348, 203, M, 2.5)
            tag(603, 297, "Pfütze", B)
            arr(546, 296, 300, 261, B, 2.5)
            if j == 5:
                tag(265, 387, "Liegt hier eine Senke?", A)
            if j == 6:
                tag(264, 384, "Ort oder Geschwindigkeit?", A)
            if j == 7:
                tag(264, 384, "Der Ort ist erkennbar.", M)
    else:
        if j in (0, 1):
            u = 0 if j == 0 else E(p, 0, 0.42)
            top(370, 213, 1.04, t, 0.98, "wasser")
            cx = 407
            cy = 203
            for i in range(6):
                leaf(cx - 30 + i * 12, cy - 15 + sin(i * 4) * 10, 60 * sin(i * 3), 0.75, i)
            ring(cx, cy, 67 + 4 * sin(3 * t), A, 3)
            if u:
                r = 130 * u
                L(376, 188, 216, 185, A, 3)
                D(213, 184, r + 5, N)
                D(213, 184, r, "#52bfea")
                drain(213, 184, 1.4 * u)
                for i in range(6):
                    leaf(
                        213 + (-67 + i * 25) * u,
                        184 + u * (-30 + sin(i * 4) * 37),
                        75 * sin(i * 4),
                        1.68 * u,
                        i,
                    )
            tag(
                372,
                390,
                "Was fällt am Einlauf auf?" if j == 0 else "Die Öffnungen sind verdeckt.",
                A,
            )
        elif j == 2:
            l = E(p, 0.1, 0.4)
            section(t, level=58 * (1 - E(p, 0.26, 0.92)), blocked=1 - l, pipe=l)
            cap("Der Rohrquerschnitt bleibt gleich.")
        elif j == 3:
            level = 48 + 29 * E(p, 0.1, 0.67)
            section(t, level=level, blocked=1, pipe=0, emergency=1)
            tag(231, 66, "Aufstau im Modell", B)
        else:
            section(t, level=53, blocked=1, pipe=0)
            cap("Rohrdurchmesser aus dem Foto?" if j == 4 else "Sichtbarer Befund zuerst")
            if j == 4:
                tag(501, 383, "?", A, 28)
            else:
                arr(350, 119, 350, 190, A, 3)
                tag(350, 94, "Einlauf prüfen", A)
