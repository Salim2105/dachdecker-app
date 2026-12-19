from serie import daten, add, satz, erster

# Gesonderte Übungszahlen für Film A. Die konkreten Ergebnisse des Auftrags folgen erst in B.
beispiele = [
    (
        "Kleines Gerätehaus",
        "Zwei geneigte Rechtecke sind je sechs Meter lang und zweieinhalb Meter breit.",
        "2 × 6 × 2,5 = 30 m²",
        "Multipliziere Länge mal schräge Breite. Das ergibt fünfzehn Quadratmeter auf einer Seite. Beide Seiten zusammen ergeben dreißig Quadratmeter.",
        "Die waagerechte Projektion ist hier kleiner. Ein Planmaß und eine Länge auf dem Dach darfst du daher nicht verwechseln.",
        "s02",
    ),
    (
        "Anbau mit Ablauf",
        "Ein Anbau hat eine waagerechte Strecke von fünf Metern. Im Übungsplan fällt die Fläche um drei Zentimeter je Meter.",
        "5 × 3 cm = 15 cm",
        "Markiere fünf gleich lange Abschnitte. Pro Abschnitt kommen drei Zentimeter hinzu. Zwischen Hochpunkt und Tiefpunkt liegen damit fünfzehn Zentimeter.",
        "Drei Zentimeter pro Meter entsprechen drei Prozent. Die Angabe beschreibt eine Höhe im Verhältnis zur waagerechten Länge.",
        "f03",
    ),
    (
        "Neue Dämmlage",
        "Eine zwölf Zentimeter dicke Beispielschicht hat eine Wärmeleitfähigkeit von null Komma null vier Watt pro Meter und Kelvin.",
        "0,12 ÷ 0,04 = 3 m²K/W",
        "Schreibe die Dicke zuerst in Metern. Teile null Komma zwölf durch null Komma null vier. Der Wärmewiderstand beträgt drei Quadratmeter Kelvin pro Watt.",
        "Dieser Widerstand gehört nur zu einer Schicht. Wo Feuchtigkeit eintritt, kann dir der Zahlenwert allein nicht sagen.",
        "g03",
    ),
    (
        "Kleine Schieferfläche",
        "An einer Musterfläche von acht Quadratmetern sind laut Materialliste zwanzig Platten je Quadratmeter angesetzt.",
        "8 × 20 = 160 Stück",
        "Für die acht Quadratmeter brauchst du in der Übung acht mal zwanzig, also hundertsechzig Platten vor der Reserve.",
        "Mit einem anderen Decksystem kann sich der Bedarf ändern. Rechne Randstücke und die Ausbildung eines Anschlusses gesondert nach Plan.",
        "s08",
    ),
    (
        "Musterbahn aus Metall",
        "Eine vier Meter lange Bahn ändert ihre Temperatur um fünfzig Kelvin. Der Übungswert beträgt null Komma null zwei Millimeter je Meter und Kelvin.",
        "0,02 × 4 × 50 = 4 mm",
        "In einem Meter ergibt das bei fünfzig Kelvin einen Millimeter Längenänderung. Vier Meter ergeben vier Millimeter.",
        "Entscheidend ist die bewegliche Länge der einzelnen Bahn. Die gesamte bestellte Materiallänge beschreibt eine andere Größe.",
        "g05",
    ),
    (
        "Wand mit Türöffnung",
        "Eine Wand ist sechs Meter lang und drei Meter hoch. Eine Türöffnung nimmt zwei Quadratmeter ein.",
        "6 × 3 − 2 = 16 m²",
        "Multipliziere die beiden Außenmaße. Von den achtzehn Quadratmetern ziehst du zwei Quadratmeter ab. Die Nettofläche beträgt sechzehn Quadratmeter.",
        "Leibungen und Anschlussprofile werden durch den Flächenabzug nicht automatisch erfasst. Halte diese Positionen für die weitere Planung fest.",
        "s09",
    ),
]
teile = ["Auftrag", "Befund", "Rechenweg", "Maßnahme", "Ablauf und Skizze", "Übergabe"]
for n, d in enumerate(daten["projekt"]):
    ex, sit, math, sol, warn, ref = beispiele[n]
    h = d["hilfen"]
    z = next(x for x in daten["dach"] if x["id"] == ref)
    a = d["aktivitaeten"]
    for i, slug in enumerate(["auftrag", "befund", "rechnen", "massnahme", "ablauf", "erklaeren"]):
        title = (
            ["Ziegeldach", "Flachdach", "Sanierung", "Schiefer", "Metalldach", "Fassade"][n]
            + " · "
            + teile[i]
        )
        seq = z["schritte"][min(i, 3)]
        v = a.get(slug)
        target = d["id"] + "-" + slug

        def film(letter, steps):
            add(
                "projekt-%02d-%02d-" % (n + 1, i + 1) + letter,
                "projekte",
                target,
                "Baustellenprojekte",
                title + (" · Kontrolle" if letter == "b" else ""),
                steps,
                dict(art="projekt", nr=n, teil=i, ref=ref, formel=math),
            )

        if i in (0, 1, 3):
            frage = v["situation"]
            fehler = next(u["text"] for u in v["optionen"] if not u["korrekt"])
            richtig = " ".join(satz(u["text"]) for u in v["optionen"] if u["korrekt"])
            start = [
                (
                    "Auftrag eingrenzen",
                    "Ziele und Annahmen",
                    "Schreib auf, was tatsächlich bestellt ist. Trenne den zu liefernden Nachweis von einer ersten überschlägigen Rechnung. "
                    + d["lernziel"],
                ),
                (
                    "Sichtbare Spuren",
                    "Eine Beobachtung beschreiben",
                    "Schau zuerst auf das vorhandene Bauteil. Eine Vermutung zur Ursache muss sich durch eine Beobachtung oder Messung überprüfen lassen. "
                    + z["funktion"],
                ),
                None,
                (
                    "Eine Maßnahme auswählen",
                    "Was muss erhalten bleiben?",
                    "Bevor du eine Lösung auswählst, beschreibe den Zweck des betroffenen Bauteils. "
                    + z["funktion"],
                ),
            ][i]
            film(
                "a",
                [
                    start,
                    ("Ein anderes Detail", z["titel"], seq["handlung"] + " " + seq["warum"]),
                    ("Der Prüfmaßstab", seq["titel"], seq["kontrolle"] + " " + z["aufbau"][i % 3]),
                    (
                        "Auf die Baustelle übertragen",
                        ex,
                        (sit + " " + warn)
                        if i == 0
                        else (
                            z["schritte"][i - 1]["handlung"] + " " + z["schritte"][i - 1]["warum"]
                        ),
                    ),
                    (
                        "Deine Notiz",
                        teile[i],
                        h[i]
                        + " Zeichne die Stelle als kleinen Ausschnitt. Schreibe direkt daneben, welche Angabe du noch brauchst.",
                    ),
                    (
                        "Selbst entscheiden",
                        "Die Begründung zählt",
                        [
                            "Wo endet der Auftrag und wo beginnt die zusätzliche Planung?",
                            "Welche Beobachtung ist sicher und welche Ursache musst du erst prüfen?",
                            "",
                            "Was prüfst du nach der Ausführung noch einmal?",
                        ][i],
                    ),
                    (
                        "Das Beispiel prüfen",
                        z["kontrolle"]["kriterien"][i % 3],
                        z["kontrolle"]["richtig"]
                        + " Benenne nun für deinen eigenen Auftrag die entsprechende Stelle. Vergleiche deine Entscheidung mit der Aufgabenstellung.",
                    ),
                ],
            )
            film(
                "b",
                [
                    ("Im konkreten Projekt", d["titel"], erster(d["auftrag"]) + " " + frage),
                    (
                        "Den Irrtum benennen",
                        "Dieser Vorschlag ist falsch",
                        "Eine falsche Schlussfolgerung wäre hier folgende. " + satz(fehler),
                    ),
                    ("Begründung prüfen", v["titel"], v["erklaerung"] + " " + h[i]),
                    (
                        "Was passt besser?",
                        "Zeige den entscheidenden Punkt",
                        "Formuliere jetzt selbst eine bessere Antwort und begründe, warum sie zum vorgegebenen Auftrag passt.",
                    ),
                    ("Vergleiche deine Auswahl", teile[i], richtig),
                ],
            )
        elif i == 2:
            r = d["rechnungen"]
            film(
                "a",
                [
                    ("Das Vergleichsbeispiel", ex, sit),
                    (
                        "Eingaben trennen",
                        "Einheiten vor dem Rechnen",
                        "Schreibe hinter jede Zahl ihre Einheit. Markiere, was eine Länge, eine Fläche oder ein Materialkennwert ist. Übernimm ausschließlich die Daten der Vorübung.",
                    ),
                    ("Rechnung aufbauen", math, sol),
                    ("Die Größe erklären", "Ergebnis mit Einheit", warn),
                    (
                        "Am Detail kontrollieren",
                        z["titel"],
                        erster(z["funktion"]) + " " + z["schritte"][1]["warum"],
                    ),
                    (
                        "Deine Übertragung",
                        "Welche Angaben ändern sich?",
                        "Welchen ersten Zwischenschritt brauchst du bei deinem eigenen Projekt? Zeichne ihn auf und notiere daneben die gesuchte Einheit.",
                    ),
                    (
                        "Rechenweg abgleichen",
                        "Auftrag statt Beispielwerte",
                        h[i]
                        + " Rechne anschließend mit deinen eigenen Angaben weiter. Bewahre die ungerundeten Zwischenwerte für den letzten Schritt auf.",
                    ),
                ],
            )
            film(
                "b",
                [
                    ("Die Fehlerquelle", ex, h[i] + " " + warn),
                    *[
                        ("Rechenschritt " + str(m + 1), v["weg"], v["frage"] + " " + v["weg"])
                        for m, v in enumerate(r[:-1])
                    ],
                    (
                        "Letzte Rechnung",
                        r[-1]["einheit"],
                        r[-1]["frage"] + " Prüfe zuerst die nötige Einheit.",
                    ),
                    (
                        "Ergebnis prüfen",
                        r[-1]["weg"],
                        r[-1]["weg"] + " " + r[-1]["tipp"] + " " + h[-1],
                    ),
                ],
            )
        elif i == 4:
            ab = [s["text"] for s in v["schritte"]]
            sk = d["zeichnung"]
            film(
                "a",
                [
                    (
                        "Ein Detail vorbereiten",
                        z["titel"],
                        "Am Beispiel üben wir, wie du von einer Arbeitsfolge zur Skizze kommst. "
                        + z["funktion"],
                    ),
                    *[
                        (u["titel"], u["kontrolle"], u["handlung"] + " " + u["warum"])
                        for u in z["schritte"]
                    ],
                    (
                        "Deine Skizze",
                        "Eine Bezugslinie wählen",
                        "Was wäre nach dem Schließen des Aufbaus verdeckt? Zeichne diese Stelle in einem eigenen Schnitt.",
                    ),
                    (
                        "Am Plan prüfen",
                        teile[i],
                        h[i]
                        + " Zeige auf deiner Skizze, welche Arbeit vor der nächsten erledigt sein muss. Prüfe deinen Ablauf am vorgegebenen Modell.",
                    ),
                ],
            )
            film(
                "b",
                [
                    (
                        "Die Abhängigkeit",
                        d["titel"],
                        "Eine fertige Oberfläche kann einen fehlenden Anschluss verdecken. Prüfe deinen Ablauf an der Skizze. "
                        + sk["aufgabentext"],
                    ),
                    ("Zuerst vorbereiten", ab[0], satz(ab[0]) + " " + satz(ab[1])),
                    ("Danach ausführen", ab[2], satz(ab[2]) + " " + satz(ab[3])),
                    (
                        "Die Schlusskontrolle",
                        "Was ist nachher sichtbar?",
                        "Welcher Prüfschritt fehlt jetzt noch? Schau auf die beschrifteten Kanten deiner Zeichnung.",
                    ),
                    (
                        "Am Muster abgleichen",
                        ab[4],
                        satz(ab[4])
                        + " Achte auf diese Merkmale. "
                        + " ".join(map(satz, sk["schritte"])),
                    ),
                ],
            )
        else:
            film(
                "a",
                [
                    (
                        "Übergabe im Team",
                        ex,
                        "Erkläre einen Auftrag so, dass die nächste Person deine Annahmen prüfen kann. Wir verwenden dafür ein anderes Zahlenbeispiel. "
                        + sit,
                    ),
                    ("Rechnung mitteilen", math, sol),
                    ("Grenzen nennen", "Das bleibt zu klären", warn),
                    (
                        "Am Bauteil zeigen",
                        z["titel"],
                        erster(z["funktion"]) + " " + z["schritte"][0]["handlung"],
                    ),
                    (
                        "Eine klare Rückfrage",
                        "Satz für die Übergabe",
                        "Bitte die andere Person, den entscheidenden Bezug selbst zu zeigen. So fällt auf, wenn ihr für dieselbe Bezeichnung unterschiedliche Stellen meint.",
                    ),
                    (
                        "Dein Kurzbericht",
                        "Ausgangslage · Weg · Ergebnis",
                        "Wie würdest du die Rechnung und die offene Frage in zwei Sätzen zusammenfassen?",
                    ),
                    (
                        "Antwort prüfen",
                        teile[i],
                        h[i]
                        + " Übertrage das Vorgehen auf deine eigenen Werte. Kennzeichne den Teil, für den noch eine Entscheidung der Planung erforderlich ist.",
                    ),
                ],
            )
            film(
                "b",
                [
                    ("Dein Bericht", d["titel"], d["erklaerFrage"]),
                    ("Der blinde Fleck", "Eine Zahl allein genügt nicht", warn + " " + h[i]),
                    (
                        "Drei Kriterien",
                        "Einzeln abhaken",
                        "Prüfe deine Antwort anhand dieser Punkte. "
                        + " ".join(map(satz, d["kriterien"])),
                    ),
                    (
                        "Einmal laut erklären",
                        "Was fehlt in deiner Antwort?",
                        "Sprich deine Begründung noch einmal aus. Welche Annahme müsste dein Gegenüber kennen, um deine Aussage zu prüfen?",
                    ),
                    ("Mögliche Übergabe", d["kriterien"][0], d["muster"]),
                ],
            )
