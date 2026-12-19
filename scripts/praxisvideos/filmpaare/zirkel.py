import math
from math import cos, pi, sin, sqrt

from flaeche import C, D, E, L, P, R, S, T, arr, dash, mix, ring, tag, white


def compass(x, y, X, Y):
    length = math.hypot(X - x, Y - y)
    angle = math.degrees(math.atan2(Y - y, X - x))
    C.save()
    C.translate(x, y)
    C.rotate(angle)
    a = length * 0.5
    for tip, dr in [(0, 1), (length, -1)]:
        l = tip + dr * 18
        L(tip + 3, 4, a + 3, -31, "#8ba8ae", 12)
        L(l, -5, a, -36, "#133c52", 15)
        L(l, -5, a, -36, "#8eaab7", 10)
        L(l, -8, a, -39, "#ddebef", 2)
        P([(tip, 0), (l, -14), (l, -1)], "#152d3c")
        R(l - 8, -15, 17, 18, "#2c5868" if dr == 1 else "#e76930", 4)
        D(l, -6, 3, "#ecf6f7")
    L(a - 38, -19, a + 38, -19, "#274457", 4)
    R(a - 5, -26, 10, 14, "#566d7a", 2)
    for e in range(-4, 5, 4):
        L(a + e, -24, a + e, -14, "#ced4d8", 1)
    R(a - 7, -69, 14, 34, "#0e4554", 5)
    for r, c in [(17, "#14344b"), (13, "#6bd4c8"), (8, "#315768"), (3, "#e1f3eb")]:
        D(a, -36, r, c)
    C.restore()


def art(k, j, p, t):
    b = k == "zirkel-b"
    guide = "#496777"
    pen = "#0c716c"
    copper = "#b83f1a"
    a = "#15334a"
    R(13, 11, 738, 410, "#132f3f", 14)
    R(11, 7, 738, 410, "#eaf3f3", 14)
    for x in range(22, 745, 20):
        L(x, 12, x, 413, "#d7e5e9", 0.85)
    for y in range(17, 407, 20):
        L(15, y, 744, y, "#d7e5e9", 0.85)
    C.save()
    C.translate(382, 211)
    if not b and j == 7:
        C.rotate(-17 * E(p, 0.62, 0.96))
    d = 160 if not b or j < 4 else 200
    left = -d
    right = d

    def pt(x, y, name, clr, pos=1):
        D(x, y, 7, white)
        D(x, y, 5, clr)
        T(
            x + pos * (34 if name in ("A", "B") else 20),
            y + (-11 if name == "M" else 8),
            name,
            23,
            clr,
            3,
        )

    def dimension(x, X, y, label, clr):
        L(x, y - 8, x, y + 8, clr, 2)
        L(X, y - 8, X, y + 8, clr, 2)
        arr((x + X) / 2 - 12, y, x, y, clr, 2, 9)
        arr((x + X) / 2 + 12, y, X, y, clr, 2, 9)
        R((x + X) / 2 - 43, y - 17, 86, 34, "#eaf3f3", 6)
        T((x + X) / 2, y + 7, label, 20, clr, 2)

    def arc(cx, r, sign, q, clr, tool=False):
        if q <= 0:
            return
        half = math.asin(min(0.86, 169 / r))
        ang = half * (2 * q - 1)

        def xy(v):
            return (cx + sign * cos(v) * r, sin(v) * r)

        S([xy(mix(-half, ang, i / 85)) for i in range(86)], clr, 3)
        if tool:
            compass(cx, 0, *xy(ang))

    L(left, 0, right, 0, a, 3)
    pt(left, 0, "A", a, -1)
    pt(right, 0, "B", a)
    if not b and j == 0:
        for x in (left, right):
            ring(x, 0, 14, pen, 3)
            ring(x, 0, 20, pen, 1.3)
        x = 65 * sin(4 * pi * p) * (1 - p)
        dash(x, -140, x, 140, copper, 2)
        T(x, -153, "?", 27, copper, 3)
        dimension(left, right, 160, "8 cm", a)
    elif not b and j == 1:
        dimension(left, right, 128, "8 cm", a)
        dash(0, 22, 0, 113, guide, 2)
        t1 = E(p, 0.36, 0.91)
        radius = 108 + 92 * t1
        L(left, -1, left + radius, -1, copper, 4)
        compass(left, 0, left + radius, 0)
        if t1 > 0.95:
            dimension(left, left + radius, -111, "5 cm", pen)
    elif not b and j == 2:
        q = E(p, 0.17, 0.81)
        arc(left, 200, 1, max(q, 0.0001), pen, True)
        T(-281, -137, "r = 5 cm", 22, pen)
    elif not b and j == 3:
        arc(left, 200, 1, 1, pen)
        q = E(p, 0.47, 0.95)
        if p < 0.47:
            u = E(p, 0.03, 0.43)
            theta = math.asin(169 / 200) + u * pi
            cx = mix(left, right, u)
            cy = -52 * sin(pi * u)
            compass(cx, cy, cx + 200 * cos(theta), cy + 200 * sin(theta))
        else:
            arc(right, 200, -1, max(q, 0.0001), copper, True)
        T(287, 151, "r = 5 cm", 22, copper)
    elif not b:
        arc(left, 200, 1, 1, pen)
        arc(right, 200, -1, 1, copper)
        if j == 4:
            for idx, Y in enumerate([-120, 120]):
                for cx in [left, right]:
                    u = E(p, 0.35 + idx * 0.22, 0.54 + idx * 0.22)
                    if u:
                        dash(cx, 0, cx * (1 - u), Y * u, guide, 2)
            if p > 0.8:
                T(-265, -126, "AP = BP", 21, a)
                T(262, 129, "AQ = BQ", 21, a)
        if j >= 5:
            if j == 5 and p < 0.91:
                x = 100 * (1 - E(p, 0, 0.32)) + 115 * E(p, 0.71, 0.91)
                R(x, -168, 60, 350, "#b3d5d9", 5)
                R(x, -168, 60, 350, guide, 5, 1.3)
                for h in range(33):
                    L(x, -160 + 10 * h, x + (19 if h % 4 == 0 else 10), -160 + 10 * h, guide, 1.5)
            end = -171 + 342 * (E(p, 0.35, 0.68) if j == 5 else 1)
            if end > -171:
                L(0, -171, 0, end, a, 4)
            if j == 5 and 0.33 < p < 0.71:
                P([(0, end), (-31, end - 6), (-16, end - 27)], "#c9955a")
                P([(0, end), (-11, end - 2), (-5, end - 10)], a)
                P([(-31, end - 6), (-16, end - 27), (-111, end - 87), (-125, end - 66)], "#dc6b20")
                L(-26, end - 15, -114, end - 72, "#fecd75", 6)
            if j > 5 or p > 0.7:
                pt(0, 0, "M", a, -1)
            if j == 7:
                for x, X in [(left, 0), (0, right)]:
                    dimension(x, X, 64, "4 cm", pen)
                if p > 0.27:
                    S([(0, -24), (24, -24), (24, 0)], copper, 3)
                    T(71, -32, "90°", 22, copper)
        if j > 4 or p > 0.04:
            pt(0, -120, "P", a, -1)
        if j > 4 or p > 0.21:
            pt(0, 120, "Q", a, 1)
    else:
        r1, r2 = [(140, 140), (160, 160), (200, 168), (200, 200), (200, 200), (240, 240)][j]
        if j == 3:
            r2 = mix(168, 200, E(p, 0.12, 0.65))
        if j == 5:
            r1 = r2 = mix(200, 240, E(p, 0, 0.54))
        if j == 4:
            dimension(-d, d, 142, "10 cm", a)
            for xx, v in [(-115, "5 cm"), (115, "6 cm")]:
                tag(xx, -103, v, white, 25)
            T(0, -95, "oder", 22, a)
            C.restore()
            return
        arc(-d, r1, 1, E(p, 0, 0.43) if j not in (3, 5) else 1, pen)
        arc(d, r2, -1, E(p, 0.28, 0.7) if j not in (3, 5) else 1, copper)
        if j != 4:
            for x, r, clr in [(-d - 79, r1, pen), (d + 79, r2, copper)]:
                T(x, -114, ("%.1f" % (r / 40)).replace(".0", "").replace(".", ",") + " cm", 23, clr)
        else:
            T(0, -141, "5 cm  oder  6 cm?", 24, guide)
        if j in (0, 1, 4):
            dimension(-d, d, 169, "8 cm" if j < 4 else "10 cm", a)
        if j == 0 and p > 0.63:
            for x in (-20, 20):
                L(x, -12, x, 12, copper, 3)
            T(0, -151, "Lücke von 1 cm", 20, copper)
        if j == 1 and p > 0.66:
            ring(0, 0, 12, copper, 3)
            for rad in [0.6, 1.2, 1.8, 2.4]:
                dash(-117 * cos(rad), -117 * sin(rad), 117 * cos(rad), 117 * sin(rad), guide, 1.4)
        if j in (2, 3, 5) and (j != 2 or p > 0.68):
            dx = (r1 * r1 - r2 * r2) / (4 * d)
            h = sqrt(max(0, r1 * r1 - (dx + d) ** 2))
            dash(0, -154, 0, 152, guide, 2)
            L(dx, -170, dx, 170, copper if abs(dx) > 1 else pen, 3.8)
            for Y in (-h, h):
                D(dx, Y, 6, a)
            for x, X in [(-d, dx), (dx, d)]:
                length = round((X - x) / 40, 2)
                dimension(x, X, 64, ("%g" % length).replace(".", ",") + " cm", a)
            if j in (2, 3):
                T(
                    235,
                    143,
                    "Verschoben" if abs(dx) > 1 else "Mittig",
                    22,
                    copper if abs(dx) > 1 else pen,
                )
    C.restore()
