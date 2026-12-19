from math import sin

import grafik as f
from flaeche import (
    A,
    B,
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
    T,
    arr,
    dash,
    grad,
    mix,
    navy,
    orange,
    oval,
    rectlabel,
    tag,
    white,
)


def roof(t, p, dim=False, error=False):
    # Orthogonale Grundfläche in Parallelprojektion
    a, b, c, d = (80, 204), (460, 271), (650, 170), (270, 103)
    for l, r in [(a, b), (b, c)]:
        P([l, r, (r[0], r[1] + 87), (l[0], l[1] + 87)], "#91b3c2" if l == a else "#567b8d")
        for i in range(1, 23):
            x = mix(l[0], r[0], i / 23)
            y = mix(l[1], r[1], i / 23)
            L(x, y + 5, x, y + 85, "#416578", 1.8)
        S([(l[0], l[1] + 85), (r[0], r[1] + 85)], "#103044", 7)
    for i in range(5):
        x = 102 + i * 54
        y = 232 + i * 54 * 67 / 380
        for color, w in [(N, 11), (B, 0)]:
            P([(x, y), (x + 34, y + 6), (x + 34, y + 32), (x, y + 26)], color, w)
        L(x + 17, y + 3, x + 17, y + 29, "#275e77", 3)
    for i in range(5):
        x = 479 + 31 * i
        y = 291 - i * 16.48
        P([(x, y), (x + 21, y - 11), (x + 21, y + 25), (x, y + 36)], N, 6)
        P([(x, y), (x + 21, y - 11), (x + 21, y + 25), (x, y + 36)], "#669eb7")
    for i in [0, -9]:
        P([(x, y + i) for x, y in [a, b, c, d]], "#102c3c" if i == 0 else "#88b6c8", 11)
    P([a, b, c, d], grad(80, 100, 560, 270, "#487e94", "#2d576b"))
    for u in range(1, 16, 2 if error else 1):
        x = 80 + 380 * u / 16
        y = 204 + 67 * u / 16
        L(x, y, x + 190, y - 101, "#77a4b9", 1.7)
    for u in range(1, 10):
        x = 80 + 19 * u
        y = 204 - 10.1 * u
        L(x, y, x + 380, y + 67, "#719bb2", 1.3)
    S([a, b, c], "#c6f3fd", 7)
    if dim:
        arr(80, 176, 452, 242, M, 3)
        arr(452, 242, 80, 176, M, 3)
        tag(248, 203, "16 m", M)
        arr(487, 244, 684, 137, M, 3)
        arr(684, 137, 487, 244, M, 3)
        tag(602, 181, "10 m", M)
        if p > 0.48:
            rectlabel(244, 35, 275, 55, "16 × 10 = 160 m²")
    else:
        S([(431, 268), (431, 287), (421, 300), (421, 369)], N, 25)
        S([(431, 268), (431, 287), (421, 300), (421, 369)], "#bdd1d8", 18)
        L(417, 305, 417, 363, white, 3)
        for i in range(5):
            f.drop(421, 381 + ((t * 1.35 + i * 0.2) % 1) * 51, 4, B)
        for i in range(68):
            u = ((i * 7) % 27 + 0.5) / 27
            v = ((i * 13) % 31 + 0.5) / 31
            x = 80 + 380 * u + 190 * v
            y = 204 + 67 * u - 101 * v
            q = (i * 0.373 + t * 1.17) % 1
            if q < 0.86:
                L(x + 4, y - 133 + q * 141, x, y - 122 + q * 141, B, 2.4)
            else:
                oval(x, y, 6 * (q - 0.86) / 0.14, 2.5, B, 1.3)
        tag(358, 163, "80 m²" if error else "160 m²", I, 25)
        if p > 0.25:
            tag(582, 375, "24 000 l/s ?" if error else "Q = ?  l/s", A if error else B, 24)


def hectare(t, p, part):
    x, y = 54, 61
    for i in range(10):
        for j in range(10):
            R(x + i * 31, y + j * 31, 30, 30, "#496e82" if (i + j) % 2 else "#3d6579", 2)
    R(x, y, 310, 310, G, 2, 2)
    L(x, 41, x + 310, 41, B, 2)
    L(x, 36, x, 46, B, 3)
    L(x + 310, 36, x + 310, 46, B, 3)
    T(209, 31, "100 m", 21, B)
    T(209, 404, "100 × 100 = 10 000 m²", 21, G)
    # eingefärbt 16 m × 10 m, exakt 1,6 %
    q = 1 if part else E(p, 0.49, 0.79)
    R(x + 124, y + 93, 49.6 * q, 31, M)
    if q > 0.95:
        S([(x + 173.6, y + 108.5), (324, 169.5), (399, 124), (450, 124)], M, 2.5)
        D(x + 173.6, y + 108.5, 4, M)
        tag(540, 125, "160 m²", M, 25)
    tag(552, 54, "1 ha", I)
    if part:
        T(556, 221, "160 m²", 30, I)
        L(421, 237, 691, 237, G, 2.5)
        T(556, 281, "10 000 m²/ha", 29, G)
        if p > 0.36:
            rectlabel(438, 335, 236, 58, "0,016 ha", M, 30)
    else:
        T(558, 237, "Regenspende", 24, G)
        T(558, 303, "250 l/(s · ha)", 34, B, 3)
        T(558, 362, "für einen Hektar", 23, G)


def litres(t, p, c):
    q = E(p, 0.13, 0.61) if not c else 1
    v = 4 - 0.4 * E(p, 0.21, 0.65) if c else q * 4
    tag(382, 45, "4 l/s  ×  0,9" if c else "250 l/(s · ha)  ×  0,016 ha", I, 26)
    for i in range(4):
        x = 80 + i * 160
        R(x, 121, 120, 195, N, 9)
        h = 170 * f.clamp(v - i)
        y = 311 - h
        if h > 0:
            R(x + 4, y, 112, h, grad(0, y, 0, 320, "#55ccf6", "#1179b4"), 3)
            S(
                [(u, y + 1.4 * sin(u * 0.13 + t * 3.6)) for u in range(x + 4, x + 117, 3)],
                "#d3f4ff",
                2.4,
            )
        if c and i == 3:
            dash(x, 141, x + 120, 141, A, 2)
        S(
            [(x, 121), (x, 305), (x + 6, 314), (x + 114, 314), (x + 120, 305), (x + 120, 121)],
            "#d5e6e9",
            5,
        )
        for n in range(11):
            L(x + 3, 141 + n * 17, x + (24 if n % 5 == 0 else 13), 141 + n * 17, I, 2)
        T(x + 60, 108, "1 l", 20, G)
    if p > 0.54:
        rectlabel(
            154, 352, 456, 58, "Abfluss    3,6 l/s" if c else "In einer Sekunde    4 l", M, 27
        )
    else:
        T(382, 388, "Menge in einer Sekunde", 23, G)


def calc(p, j, b):
    bad = b and j in [1, 3]
    triple = ["300", "0,008" if j == 3 else "80", "1"] if b else ["250", "160", "0,9"]
    for i, desc in enumerate(["r  [l/(s · ha)]", "A  [m²]", "C"]):
        x = 48 + 229 * i
        c = A if i == 1 and bad else M if i == 1 else I
        T(x + 104, 57, desc, 22, c)
        R(x, 77, 208, 65, navy, 8)
        R(x, 77, 208, 65, c, 8, 2)
        if p > i * 0.069:
            T(x + 104, 122, triple[i], 33, c, 3)
    if p < 0.18:
        return
    u = "  ×  ".join(triple)
    T(382, 221, u, 32, G)
    if b and j == 1:
        if p > 0.41:
            T(382, 289, "24 000 l/s", 38, I, 3)
            L(256, 284, 508, 260, orange, 5)
            rectlabel(154, 336, 456, 60, "Fehler  ·  ha und m² vermischt", A)
    else:
        L(165, 239, 599, 239, B, 3)
        T(382, 284, "10 000", 32, B, 3)
        if p > 0.36:
            rectlabel(
                145,
                332,
                474,
                67,
                "Fehleingabe    0,00024 l/s" if bad else "Q  =  2,4 l/s" if b else "Q  =  3,6 l/s",
                A if bad else M,
                30,
            )


def capacity(p, b, answer):
    v = 2.4 if b else 3.6
    single = 2 if b else 2.5
    unit = 438 / (single * 2)
    first = 202
    tag(
        385,
        54,
        "2,4 l/s   ÷   2 l/s   =   1,2"
        if b
        else "3,6 l/s   ÷   2,5 l/s" + ("   =   1,44" if answer else "   =   ?"),
        I,
        25,
    )
    for n, (name, col, x) in enumerate(
        [("Abfluss", B, v), ("1 Ablauf", A, single), ("2 Abläufe", M, single * 2)]
    ):
        if n == 2 and (not answer or p < 0.28):
            continue
        y = 110 + n * 74
        T(177, y + 32, name, 23, G, 2, "right")
        R(first, y, 438, 48, N, 9)
        w = x * unit * E(p, 0.28 if n == 2 else 0, 0.52 if n == 2 else 0.2)
        R(first, y, w, 48, col, 8)
        if w > 133:
            T(first + 15, y + 33, ("%g" % x).replace(".", ",") + " l/s", 25, N, 3, "left")
        if n == 2 and w > 219:
            L(first + 219, y, first + 219, y + 48, N, 3)
    if p > 0.21:
        target = first + unit * v
        dash(target, 104, target, 315, I, 2)
        if answer:
            if p > 0.46:
                rectlabel(133, 349, 497, 58, "Rechnerisch  2 Abläufe", M, 27)
            else:
                tag(382, 373, "Es fehlen " + ("0,4" if b else "1,1") + " l/s.", A, 25)
        else:
            tag(382, 371, "Abrunden oder aufrunden?" if b else "Reicht die Leistung aus?", A, 23)


def art(k, j, p, t):
    b = k == "regen-b"
    if j == 0 or (not b and j == 1):
        roof(t, p, j == 1, b)
    elif not b and j in (2, 3):
        hectare(t, p, j == 3)
    elif not b and j in (4, 5):
        litres(t, p, j == 5)
    elif (not b and j == 6) or (b and j <= 3):
        calc(p, j, b)
    else:
        capacity(p, b, j == (5 if b else 8))
