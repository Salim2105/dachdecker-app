"""Redaktion und stabile Aufgabenzuordnung. Kein Medienpfad kommt aus Nutzereingaben."""

from pathlib import Path
import json, re
from inhalte import filme

daten = json.loads(Path("ton/quellen.json").read_text())
serien = {}


def satz(t):
    t = re.sub(
        " +",
        " ",
        t.replace("; ", ". ")
        .replace("z. B.", "zum Beispiel")
        .replace("z.B.", "zum Beispiel")
        .replace("→", " dann ")
        .replace("\n", " "),
    ).strip()
    return t[0].upper() + t[1:] + ("" if t.endswith((".", "?", "!")) else ".")


def add(id, bereich, target, name, title, seq, quelle):
    assert id not in serien
    assert len(seq) >= 5
    serien[id] = dict(
        id=id,
        bereich=bereich,
        ziel=target,
        gruppe=name,
        titel=title,
        schritte=[[h, t, satz(w)] for h, t, w in seq],
        quelle=quelle,
    )


def erster(t):
    return re.split(r"(?<=[.!?]) +(?=[A-ZÄÖÜ])", t)[0]


for k, (b, t, g, h, seq) in filme.items():
    add(k, b, t, g, h, seq, {"art": "muster"})
for n, d in enumerate(daten["dach"]):
    t = d["titel"]
    a = d["schritte"]
    c = d["kontrolle"]
    b = d["bauteile"]
    q = dict(art="dach", nr=n)

    def dach(letter, name, seq):
        add("dach-" + d["id"] + "-" + letter, "dach", d["id"], "Dach erkunden", name, seq, q)

    dach(
        "a",
        t,
        [
            ("Einbauort lesen", b[0]["name"], d["funktion"]),
            *[
                (z["titel"], b[j]["name"], z["handlung"] + " " + z["warum"])
                for j, z in enumerate(a)
            ],
            ("Die Ansicht wechseln", b[2]["name"], d["aufbau"][-1]),
            (
                "Dein Prüfpunkt",
                b[-1]["name"],
                "Stell dir vor, du erklärst das Detail zu zweit. Welche Funktion hat der markierte Begriff im Aufbau? "
                + b[-1]["name"]
                + "?",
            ),
            ("Im Modell prüfen", c["kriterien"][1], b[-1]["funktion"] + " " + a[-1]["kontrolle"]),
        ],
    )
    dach(
        "b",
        t + " – Fehler erkennen",
        [
            (
                "Den Befund lesen",
                c["kriterien"][0],
                "Schau genau an den Übergang im Modell. " + c["fehler"],
            ),
            ("Zum Vergleich", b[0]["name"], "So wäre es richtig. " + c["richtig"]),
            ("Warum das zählt", b[1]["name"], a[1]["warum"] + " " + a[2]["warum"]),
            (
                "Korrektur überlegen",
                c["kriterien"][1],
                "Wo würdest du mit der Korrektur beginnen? Erkläre an der Fehlerstelle, welcher Anschluss oder welche Funktion wiederhergestellt werden muss.",
            ),
            ("Erneut kontrollieren", c["kriterien"][2], c["korrektur"] + " " + a[-1]["kontrolle"]),
        ],
    )
for n, d in enumerate(daten["werk"]):
    a = d["bildschritte"]
    b = d["aufgaben"]
    q = dict(art="werk", nr=n)
    typ = "Falzziegel" if n < 10 else "Biberschwanz in Doppeldeckung"

    def werk(letter, name, seq):
        add(
            "werk-" + str(n + 1).zfill(2) + "-" + letter,
            "werkstatt",
            d["id"],
            "Werkstatt",
            typ + " · " + name,
            seq,
            q,
        )

    werk(
        "a",
        d["titel"],
        [
            (
                "Am Übungsmodell",
                typ,
                "Für dieses Beispiel verwenden wir "
                + typ
                + ". "
                + d["lernziel"]
                + " Wir bleiben am bodennahen Modell und verwenden die zugehörige Systemkarte.",
            ),
            *[(z["titel"], z["warum"], z["handlung"] + " " + z["warum"]) for z in a],
            ("Selbst übertragen", "Eigenen Bezug nennen", d["praxis"]["auftrag"]),
            ("Kontrolle", a[-1]["titel"], a[0]["kontrolle"] + " " + a[-1]["kontrolle"]),
        ],
    )
    werk(
        "b",
        "Fehlercheck · " + d["titel"],
        [
            (
                "Prüffall",
                b[0]["titel"],
                "Kontrolliere die Übung für "
                + typ
                + ". Beim ersten Versuch kann schon ein kleiner Fehler die nächste Entscheidung verändern. "
                + a[0]["warum"],
            ),
            ("Erster Prüfpunkt", a[1]["titel"], b[0]["erklaerung"]),
            ("Am zweiten Detail", b[1]["titel"], a[2]["warum"] + " " + a[2]["kontrolle"]),
            (
                "Deine Entscheidung",
                a[-1]["titel"],
                "Wie kannst du das Ergebnis hier unabhängig überprüfen? Zeige am Werkstück, wo du beginnen würdest.",
            ),
            ("Soll und Ist vergleichen", a[-1]["kontrolle"], b[1]["erklaerung"]),
        ],
    )
import bildtexte
import projekttexte
import rechenwege
