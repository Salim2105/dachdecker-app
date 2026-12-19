from flaeche import R, D, L, S, T, block, M, N, A, B, I, G, E, arr, dash, grad, P
from serie import daten
from math import sin, pi, cos


def karte(head, lines, p, active=0):
    from reihe import label

    label(382, 40, 663, head)
    h = min(107, 340 / len(lines))
    for i, x in enumerate(lines):
        y = 80 + i * h
        c = M if i == active else G
        R(31, y, 702, h - 8, N, 12)
        D(69, y + h / 2 - 5, 20, c)
        T(69, y + h / 2 + 2, str(i + 1), 21, N, 3)
        block(111, y + min(h * 0.49, 35), x, 588, 24, c, 2, 2)
        if i == active:
            R(110, y + h - 14, p * 564, 3, c, 1)


def modell(ref, view, p):
    from reihe import label, bildfeld, root

    z = next(d for d in daten["dach"] if d["id"] == ref)
    typ = z["formen"][0]
    path = root / (typ + ("-warmdach" if typ == "flachdach" else "-falzziegel")) / ref
    bildfeld(path / (view + ".webp"), 62, 10, 640, 367, 1.04 + 0.095 * p)
    label(382, 408, 724, "Vergleich am Modell · " + z["titel"])


def rechenbild(n, v, p):
    R(17, 12, 730, 305, N, 13)
    if n == 0:
        S([(133, 200), (374, 52), (619, 200)], A, 12)
        S([(133, 200), (133, 273), (619, 273), (619, 200)], I, 4)
        dash(374, 52, 374, 198, B, 3)
        L(133, 200, 619, 200, G, 2)
        L(374, 52, 374 + 245 * p, 52 + 148 * p, M, 7)
        T(560, 78, "Dachschräge", 22, I)
    elif n == 1:
        L(105, 65, 652, 222, B, 9)
        L(105, 222, 652, 222, G, 3)
        arr(110, 260, 650, 260, M, 3)
        arr(75, 222, 75, 222 - 157 * p, A, 4)
        T(477, 81, "Höhenunterschied", 21, A)
    elif n == 2:
        for i, t in enumerate(["Bauteil", "Dämmlage", "Bekleidung"]):
            y = 50 + 74 * i
            R(130, y, 333, 51, [G, "#f1bc72", B][i], 8)
            T(570, y + 32, t, 20, I)
        arr(300, 24, 300, 32 + 256 * p, "#d8522f", 5)
    elif n == 3:
        for i in range(8):
            x = 81 + i * 76
            y = 47
            R(x, y, 71, 216, "#6794ac" if i > p * 8 else B, 9)
            L(x + 6, y + 22, x + 6, y + 201, G, 3)
        T(382, 297, "Fläche und Bedarf je Quadratmeter", 20, M)
    elif n == 4:
        R(106, 126, 470 + 80 * p, 64, grad(0, 126, 0, 190, "#aecbd7", "#587385"), 8)
        for i in range(6):
            L(120 + 89 * i, 129, 120 + 89 * i, 186, I, 2)
        dash(576, 72, 576, 237, A, 2)
        arr(576, 94, 581 + 80 * p, 94, A, 4)
        T(300, 85, "Bewegung überhöht", 23, I)
    else:
        R(120, 49, 524, 223, "#648ca6", 5)
        for i in range(7):
            L(132 + i * 83, 49, 132 + i * 83, 272, N, 2)
        R(321, 117, 129, 159, N)
        S([(321, 271), (321, 117), (450, 117), (450, 271)], A, 4)
        T(383, 201, "Öffnung", 21, A)
        R(120, 36, 524 * p, 4, M)
    R(39, 338, 686, 75, N, 10)
    T(382, 385, v, 31, M, 3, "center", 645)


def projekt(d, j, p, b):
    from reihe import schema, label
    from tafeln import liste

    q = d["quelle"]
    n = q["nr"]
    teil = q["teil"]
    z = daten["projekt"][n]
    ref = q["ref"]
    if b:
        if teil == 2:
            v = z["rechnungen"]
            karte(
                "Rechnungen am Projekt",
                [
                    r["weg"] if i < j or j == len(d["schritte"]) - 1 else r["frage"]
                    for i, r in enumerate(v)
                ],
                p,
                max(0, min(j - 1, len(v) - 1)),
            )
        elif teil == 4 and j in [1, 2, 4]:
            liste([r["text"] for r in z["aktivitaeten"]["ablauf"]["schritte"]], j, p)
        elif teil == 5 and j >= 2:
            karte("Übergabe prüfen", z["kriterien"], p, j - 2)
        elif j in (0, 2, 4):
            schema("projekt" + str(n), p, j != 2)
            label(382, 408, 648, "Projektskizze · " + z["titel"], A)
        else:
            v = d["schritte"][j]
            karte(v[0], [v[1], v[2]] if len(v[2]) < 110 else [v[1], z["kriterien"][j % 3]], p, 1)
    elif teil in (2, 5) and j in [1, 2, 3]:
        rechenbild(n, q["formel"] if j >= 2 or teil == 5 else "Welche Größe ist gesucht?", p)
    elif teil == 0 and j == 3:
        rechenbild(n, "Vergleichsbeispiel · Skizze ohne Maßstab", p)
    elif j in (0, 5) and teil in (0, 2, 5):
        karte(z["titel"], [z["kurz"], z["lernziel"], d["schritte"][j][1]], p, 0 if j == 0 else 2)
    else:
        modell(ref, ["nah", "schnitt", "aufbau", "nah", "schnitt", "aufbau", "nah"][j], p)


def rechnung(d, j, p, b):
    from reihe import label

    q = d["quelle"]
    id = d["ziel"]
    nr = q["nr"]
    if q["art"] == "praxis" and b:
        z = daten["praxis"][nr]
        if j == 0 or j >= len(z["rechnungen"]) + 1:
            karte(
                "Fallakte",
                [
                    z["titel"],
                    z["rechnungen"][0]["frage"],
                    z["entscheidung"][:102]
                    if len(z["entscheidung"]) <= 102
                    else "Was muss noch geprüft werden?",
                ],
                p,
                0 if j == 0 else 2,
            )
        else:
            r = z["rechnungen"][j - 1]
            karte(
                "Rechenkontrolle",
                [
                    r["frage"],
                    r["loesungsweg"].split(". ")[0],
                    str(r["ergebnis"]).replace(".", ",") + " " + r["einheit"],
                ],
                p,
                2,
            )
        return
    t = q["formel"] if (j >= 2 and not b or j == len(d["schritte"]) - 1) else q["daten"]
    if id in [
        "satteldach",
        "dachschraege",
        "dach",
        "schleppgaube",
        "material",
        "metall",
        "uwert",
        "platten",
    ]:
        rechenbild(q["abb"], t, p)
        return
    R(14, 14, 736, 300, N, 14)
    if id in ["gefaelle", "neigung"]:
        L(101, 229, 626, 229, I, 4)
        L(101, 229, 101 + 525 * p, 229 - 142 * p, B, 7)
        arr(626, 229, 626, 87, A, 4)
        T(501, 65, "Höhe", 23, A)
        T(369, 265, "Waagerechte Strecke", 23, I)
    elif id in ["grat", "kehle"]:
        S([(133, 208), (429, 208), (632, 126), (336, 126), (133, 208)], G, 4)
        dash(133, 208, 486, 166, M, 3)
        L(486, 166, 486, 46, B, 4)
        L(133, 208, 133 + 353 * p, 208 - 162 * p, A, 6)
        T(291, 265, "Projektion", 22, M)
        T(562, 73, "Höhe", 22, B)
    elif id == "regen":
        for i in range(10):
            x = 100 + 57 * i
            L(x, 71, x, 137, B, 3)
            D(x, 100 + 37 * p, 6, B)
        R(84, 206 - 58 * p, 567, 58 * p, B)
        S([(82, 136), (82, 210), (652, 210), (652, 136)], I, 6)
        T(368, 266, "Niederschlag über der Fläche", 22, G)
    elif id == "sattelgaube":
        for r in (1, -1):
            P(
                [(145, 162), (615, 162), (556, 162 + r * 105), (204, 162 + r * 105)],
                "#29788a" if r == 1 else "#547b99",
            )
        L(145, 162, 145 + 470 * p, 162, M, 5)
        T(380, 153, "First", 23, I)
        T(380, 252, "Traufe", 23, I)
    else:
        anzahl = {"ziegel": 4, "bahnen": 2, "scharen": 10, "hafte": 2}[id]
        w = 538 / anzahl
        for i in range(anzahl):
            x = 114 + i * w
            for r in range(2 if id == "ziegel" else 1):
                y = 46 + 106 * r
                R(
                    x,
                    y,
                    w - 4,
                    102 if id == "ziegel" else 212,
                    grad(
                        x,
                        0,
                        x + w,
                        0,
                        "#c55639" if id == "ziegel" else "#468aaa",
                        "#ebad81" if id == "ziegel" else "#95c5d6",
                    ),
                    7,
                )
            if id == "hafte":
                for k in range(4):
                    D(x + 14, 63 + k * 57, 7, A)
        if id == "bahnen":
            R(360, 46, 36, 212, A)
        if id == "scharen":
            for pos in [91, 654]:
                R(pos, 46, 20, 212, A, 2)
        arr(114, 279, 114 + p * 538, 279, M, 4)
    label(382, 373, 719, t)
