from flaeche import C, R, L, T, D, P, S, M, N, I, G, B, A, E, arr, dash, grad, block
from serie import daten
from math import hypot, sin, cos, pi


def fach(d, j, p, b):
    from reihe import schema, label, bildfeld, root, werk

    q = d["quelle"]
    n = q["nr"]
    typ = q["art"]
    if typ in ["bild", "zeichnen"]:
        if not b:
            if typ == "zeichnen" and n == 20:
                versicherung(p, j)
                return
            if typ == "zeichnen" and n in (1, 2, 3, 6, 10, 13, 16):
                vorzeichnung(n, j, p)
                return
            dach = next(z for z in daten["dach"] if z["id"] == q["ref"])
            form = dach["formen"][0]
            path = (
                root / (form + ("-warmdach" if form == "flachdach" else "-falzziegel")) / q["ref"]
            )
            if typ == "bild":
                ansicht = ["nah", *[s["ansicht"] for s in dach["schritte"]], "aufbau", "nah"][j]
            else:
                ansicht = ["nah", "aufbau", "schnitt", "nah", "aufbau", "schnitt", "nah"][j]
            bildfeld(path / (ansicht + ".webp"), 62, 10, 640, 367, 1.04 + 0.095 * p)
            label(382, 408, 724, "Vorübung · " + dach["titel"])
        else:
            if typ == "bild" and n % 4 == 1:
                liste([z["text"] for z in daten["bild"][n]["aktivitaet"]["schritte"]], j, p)
                return
            schema(typ + str(n), p, j == 0 or j == 4)
            if typ == "bild" and n % 4 == 0 and j in [1, 4]:
                pos = daten["bild"][n]["bildbereiche"][0 if j == 1 else 2]
                D(382 + (pos["x"] - 320) * 1.156, 199 + (pos["y"] - 155) * 1.156, 23, "#d94c23", 4)
            label(
                382,
                409,
                640,
                "Musterzeichnung zum Vergleich"
                if typ == "zeichnen"
                else "Übungsbild · Ausschnitt prüfen",
                A,
            )
    elif typ == "projekt":
        from zusatz import projekt

        projekt(d, j, p, b)
    elif typ == "werk":
        wasser(j, p, n >= 10)
    else:
        from zusatz import rechnung

        rechnung(d, j, p, b)


def liste(texte, j, p):
    for i, txt in enumerate(texte):
        active = j in [0, 1] and i < 2 or j == 2 and i == 2 or j == 4
        c = M if active else G
        y = 15 + i * 82
        R(21, y, 720, 73, N, 11)
        R(34, y + 10, 51, 51, c, 10)
        T(60, y + 44, str(i + 1), 23, N, 3)
        if i < 2 or j == 4:
            block(104, y + 31, txt, 605, 21, I, 2, 2)
        else:
            T(108, y + 45, "Was folgt hier?", 21, G, 2, "left")
        if active:
            R(104, y + 66, 600 * p, 3, c, 1)


def versicherung(p, j):
    t = [
        "Krankenversicherung",
        "Pflegeversicherung",
        "Unfallversicherung",
        "Rentenversicherung",
        "Arbeitslosenversicherung",
    ]
    T(227, 59, "Versicherungszweig", 25, M)
    T(565, 59, "Beitrag", 25, A)
    for i, k in enumerate(t):
        y = 84 + i * 63
        R(60, y, 344, 54, N, 8)
        R(419, y, 280, 54, N, 8)
        T(232, y + 35, k, 22, I, 2, "center", 320)
        T(559, y + 35, "?", 23, A)
        R(430, y + 46, 255 * p, 3, M if j % 5 == i else "#41617a", 1)


def vorzeichnung(n, j, p):
    from reihe import label

    R(23, 16, 718, 360, N, 12)
    if n in [1, 13, 16]:
        k = E(p, 0, 0.62)
        x = 381 if n == 1 else 552
        S([(87, 317), (651, 317)], G, 5)
        L(87, 317, 87 + (x - 87) * k, 317 - 219 * k, M, 6)
        if n == 1:
            L(651, 317, 651 - (651 - x) * k, 317 - 219 * k, M, 6)
        dash(x, 317, x, 98, A, 3)
        S([(x - 24, 317), (x - 24, 293), (x, 293)], A, 3)
        if j > 1:
            T(x + 20, 253, "Höhe", 21, A, 2, "left")
            T((87 + x) / 2, 352, "Grundmaß", 21, I)
            arr(166, 112, 87 + (x - 87) * 0.55, 187, B, 2)
            T(151, 87, "Schräge", 22, B)
    elif n in [2, 10]:
        for i in range(4):
            for r in range(4 + i % 2):
                x = 122 + (r - (i % 2) / 2) * 130
                y = 278 - i * 65
                if i + 4 * r > 18 * p:
                    continue
                R(x, y, 126, 60, grad(x, y, x, y + 60, "#ee986b", "#be502f"), 5)
        dash(250, 63, 250, 350, I, 3)
        if j >= 2:
            arr(315, 44, 250, 44, M, 3)
    elif n == 3:
        for x in [98, 585]:
            R(x, 243, 79, 97, "#c9dce1", 5)
        for delta, col in [(0, I), (-25, M)]:
            S(
                [(x, 210 + delta + 45 * p * sin(pi * (x - 140) / 485)) for x in range(140, 626, 5)],
                col,
                8,
            )
        for x in [270, 383, 494]:
            arr(x, 63, x, 135 + 36 * p, A, 4)
        T(382, 331, "Verformung überhöht", 22, B)
    else:
        L(83, 318, 681, 318, M, 4)
        for i in range(13):
            x = 83 + 49.8 * i
            y = 160 + 78 * cos(i * pi / 6)
            if i / 12 <= p:
                L(x, y, x, 318, B, 2)
        S(
            [
                (83 + 4.98 * i, 160 + 78 * cos(i * pi / 60))
                for i in range(max(2, round(120 * p) + 1))
            ],
            A,
            5,
        )
        T(382, 352, "Umfang", 22, G)
    label(382, 404, 660, "Vorübung · Prinzip ohne Maßstab")


def wasser(j, p, bib):
    from reihe import label

    for i in range(4):
        x = 114 + i * 125
        y = 126 + i * 45
        L(x, y + 47, x + 129, y + 93, "#c2e2eb", 7)
        R(x + 44, y + 10, 36, 51, "#c68846", 2)
        L(x, y, x + 170, y + 61, "#793b2b", 19)
        L(x, y - 5, x + 170, y + 56, "#ec8652", 9)
    for off in [0, 1]:
        if j == 1 and off:
            continue
        x = 119 + p * 475
        y = 85 + p * 171 + off * 73
        D(x, y, 10, M if off else B)
        arr(x - 27, y - 10, x + 37, y + 13, M if off else B, 4)
    label(382, 57, 665, "Biberschwanz · Wasserwege" if bib else "Falzziegel · Wasserwege")
    label(382, 397, 674, "Deckung oben · zusätzliche wasserführende Ebene unten")
