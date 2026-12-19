from serie import daten, add, satz, erster

# Je Zeichenübung eine verwandte Vorübung und ein eigener Prüfpunkt.
skizzen = [
    (
        "Satteldach im Profil",
        "w01",
        "Ein Zeltdach hat eine mittige Spitze. Im Schnitt verbinden zwei schräge Linien die Spitze mit den Rändern.",
        "An welcher Stelle misst du die Höhe?",
        "Eine schräge Kante als Höhe zu bemaßen verändert das ganze Dreieck.",
        "Zeichne das Lot vom höchsten Punkt zur waagerechten Basis. Der Fußpunkt liegt bei dieser symmetrischen Form genau in der Mitte.",
    ),
    (
        "Läuferverband",
        "s01",
        "Betrachte zwei übereinanderliegende Reihen mit versetzten Fugen. Lege eine senkrechte Hilfslinie durch eine Stoßfuge.",
        "Wo trifft die Linie auf die nächste Reihe?",
        "Eine durchgehende Stoßfuge wird beim flüchtigen Blick auf die Gesamtbreite leicht übersehen.",
        "Markiere die nächste Stoßfuge in der Nachbarreihe. Miss den seitlichen Abstand der Fugen und prüfe das Überbindemaß anhand der Vorgaben der Aufgabe.",
    ),
    (
        "Zug und Druck in der Platte",
        "g02",
        "Stell dir ein Lineal vor, das an beiden Enden aufliegt und sich in der Mitte nach unten durchbiegt.",
        "Welche Seite wird im Feld länger?",
        "Die Zugbewehrung wurde im Feld des einfachen Modells oben eingezeichnet.",
        "Zeige zunächst die verformte Biegelinie. Unten entsteht im Feld Zug, oben Druck. Die genaue Bewehrung und Betondeckung kommen aus dem Tragwerksplan.",
    ),
    (
        "Gauben im Schrägbild",
        "s10",
        "Ein kleiner Vorbau tritt aus der Fläche hervor. Zeichne zuerst die Vorderfläche und trage erst danach die Tiefe an.",
        "Wie unterscheidest du zwei Dachformen im Schrägbild?",
        "Gleich aussehende Stirnseiten verdecken die Unterschiede der Dachflächen.",
        "Vergleiche die oberen Umrisse und die seitlichen Rücksprünge. Ordne jeder Skizze den Namen ihrer Dachform zu.",
    ),
    (
        "Außenputz im Schnitt",
        "f05",
        "Stell dir eine gedämmte Wand vor. Beim Blick auf die fertige Oberfläche siehst du die Grenzflächen darunter nicht.",
        "Wie wird eine dünne Lage im Schnitt lesbar?",
        "Zwei gleich schraffierte Lagen ohne sichtbare Grenze sehen wie eine einzige Schicht aus.",
        "Trenne den Untergrund von den Putzlagen. Lege eindeutige Bezugslinien an und beschreibe den im Unterricht behandelten Aufbau. Prüfe Abweichungen am konkreten Putzsystem.",
    ),
    (
        "Rohrmantel abwickeln",
        "s03",
        "Ein Papierstreifen liegt einmal um einen Becher mit geraden Seiten. Beim Aufrollen bleibt seine Länge erhalten.",
        "Welche Strecke ergibt die Breite der Abwicklung?",
        "Wer nur den Durchmesser auf die Grundlinie überträgt, erhält einen zu schmalen Mantel.",
        "Teile den Umfang in gleiche Abschnitte. Trage auf den zugehörigen Mantellinien die einzelnen Schnitthöhen ab und verbinde die Punkte zu einer weichen Kurve.",
    ),
    (
        "Steildach im Schnitt",
        "s02",
        "Betrachte die Traufe eines Nebendachs. Trenne die Ebene der Deckung von der Ebene darunter.",
        "Gehören beide Wasserwege zur selben Schicht?",
        "Im Schnitt wurde die Konterlattung mit der Traglattung vertauscht.",
        "Verfolge die Richtung beider Latten im räumlichen Modell. Lege anschließend die Schnittebene fest. Prüfe, welche Latte längs und welche quer geschnitten ist.",
    ),
    (
        "Gebindesteigung konstruieren",
        "s01",
        "Lege eine geneigte Bezugslinie in einer kleinen Hilfsskizze an und kennzeichne ihre Waagerechte.",
        "Wovon aus wird der Winkel gemessen?",
        "Die Dachneigung wurde direkt als Gebindesteigung übertragen.",
        "Halte Dachneigung und Richtung der Gebinde getrennt. Prüfe in der Konstruktion jeden Hilfspunkt und vergleiche die fertige Linie mit der eigenen waagerechten Bezugslinie.",
    ),
    (
        "Umkehrdach und Gefälle",
        "f02",
        "Prüfe zuerst den Weg des Wassers bei einem Warmdach mit einem tiefer liegenden Ablauf.",
        "Welche Ebene führt das Wasser?",
        "Die Schichten eines herkömmlichen Warmdachs wurden unverändert übernommen.",
        "Beim Umkehrdach liegt die geeignete Wärmedämmung über der Abdichtung. Kennzeichne den Wasserweg und ordne Schutzschichten und Auflast dem vorgesehenen System zu.",
    ),
    (
        "Rechteckdoppeldeckung",
        "s01",
        "Nimm drei Reihen gleich großer Karten. Verschiebe die mittlere Reihe seitlich. Prüfe jetzt die Fugen im Gegenlicht.",
        "Welche Reihe deckt die Fuge ab?",
        "Die Höhenüberdeckung wurde zwischen unmittelbar aufeinanderfolgenden Reihen gemessen.",
        "Verfolge drei Reihen. Vergleiche die Kopfkante einer Platte mit der Fußkante der übernächsten Reihe. Markiere den Fugenversatz davon getrennt.",
    ),
    (
        "Doppelstehfalz",
        "g05",
        "Zeichne zwei gefaltete Papierstreifen im Querschnitt. Verfolge erst die eine, dann die andere Kante.",
        "Welche Verbindung hält das Bauteil am Untergrund?",
        "Der Falz ist dargestellt, die Verbindung zur Unterlage fehlt.",
        "Kennzeichne den Haft im Schnitt und seine Befestigung an der Unterlage. Kontrolliere die beiden verschieden hohen Aufkantungen vor dem Schließen am vorgegebenen Übungsprofil.",
    ),
    (
        "Dachausmittlung im Grundriss",
        "s06",
        "Ein rechteckiger Anbau bildet an der Fassade eine einspringende Ecke. Zeichne die beiden anschließenden Trauflinien.",
        "Wie verhält sich dort das Wasser?",
        "Alle Diagonalen sind als Grate bezeichnet, auch an der einspringenden Ecke.",
        "An der einspringenden Ecke treffen die Wasserwege in einer Kehle zusammen. Unterscheide außen liegende Grate und innen liegende Kehlen. Prüfe den Verlauf bis zum First.",
    ),
    (
        "Wahre Gratlänge",
        "w03",
        "Im Grundriss siehst du nur die Projektion eines schrägen Stabs. Hebst du ein Ende an, wächst die wahre Strecke gegenüber der Projektion.",
        "Welche Angabe fehlt im Grundriss?",
        "Als wahre Gratlänge wurde nur die Diagonale in der Draufsicht gemessen.",
        "Konstruiere über der Grundrisslänge ein rechtwinkliges Dreieck mit der Firsthöhe. Die Verbindung vom Gratfuß zum umgeklappten Firstpunkt liefert die wahre Länge.",
    ),
    (
        "Reettraufe im Schnitt",
        "s02",
        "Betrachte bei einer anderen Dachdeckung zuerst den Übergang von der Dachfläche zum freien Rand.",
        "Wo verläuft die äußere Begrenzung?",
        "Sparrenoberkante und fertige Oberfläche fallen in der Skizze aufeinander.",
        "Trenne Tragwerk, Lattung und Reetlage im Schnitt. Markiere die Ausbildung am Fuß und miss die Schichtstärke in der vorgegebenen Richtung.",
    ),
    (
        "Wandanschluss am Flachdach",
        "f05",
        "Betrachte eine Attika mit Schutzauflage. Unterscheide Oberkante der Tragschale und fertige Nutzfläche.",
        "Welchen Höhenbezug verwendet der Plan?",
        "Der Maßpfeil beginnt am Rohbau, obwohl die fertige Oberkante maßgebend ist.",
        "Zeichne den Bezug der Anschlusshöhe ein. Verfolge die Abdichtung an der Wand bis zum gesicherten oberen Ende. Prüfe die Höhe am projektspezifischen Detail.",
    ),
    (
        "Schleppgaube bemaßen",
        "s10",
        "Vergleiche am Seitenteil eines Dachaufbaus die waagerechte Tiefe mit der geneigten Kante.",
        "Wo enden die beiden Maßpfeile?",
        "Die Gaubentiefe ist entlang der geneigten Dachfläche eingetragen.",
        "Lege getrennte Maßketten für waagerechte, senkrechte und geneigte Strecken an. Verfolge die Endpunkte von der Vorderkante bis zum Anschluss an das Hauptdach.",
    ),
    (
        "Außenecke der Bekleidung",
        "f05",
        "Betrachte eine gefaltete Abdeckung von oben. Markiere, in welche Richtung jede Fläche weiterläuft.",
        "Woran erkennst du einen waagerechten Schnitt?",
        "Statt der seitlichen Überdeckung zeigt die Skizze nur die Ansicht von vorn.",
        "Lies den Schnitt von oben. Unterscheide beide Wandflächen und führe die Bekleidung bis zur Ecke. Zeige den Überstand an der vorgesehenen Seite.",
    ),
    (
        "Blitzschutz im Dachplan",
        "a04",
        "Verfolge eine einzelne Leitung im Modell. Kennzeichne den Übergang vom Dach zur Gebäudeseite.",
        "Was lässt sich allein aus der Draufsicht nicht prüfen?",
        "Eine gezeichnete Fangleitung wird bereits als vollständiger Blitzschutz angesehen.",
        "Unterscheide Fangeinrichtung, Ableitungen und Erdungsanlage. Zeige die geplante Verbindung in der Zeichnung. Auslegung und Prüfung gehören in die Hände der zuständigen Fachkräfte.",
    ),
    (
        "Flachdachbestand aufnehmen",
        "g03",
        "Öffne gedanklich ein Dach aus einer anderen Sanierung. In der Bestandsaufnahme sind nur zwei der vorhandenen Dicken bekannt.",
        "Wie kennzeichnest du eine fehlende Angabe?",
        "Im Bestandsplan ist eine gewünschte neue Schicht schon als vorhanden beschriftet.",
        "Trenne Bestand und Planung. Übernimm ausschließlich belegte Dicken und markiere fehlende Werte zur Prüfung. Kontrolliere die Lesereihenfolge vom Raum nach außen.",
    ),
    (
        "Sozialversicherung ordnen",
        "g05",
        "Vergleiche zwei Arten von Angaben in einer Tabelle. Eine Spalte nennt die Leistung, die zweite nennt die Finanzierung.",
        "Bedeutet gleicher Schutz auch gleiche Beitragsverteilung?",
        "In der Übersicht werden alle Beiträge gleichmäßig auf beide Seiten aufgeteilt.",
        "Unterscheide die einzelnen Versicherungszweige. In der gesetzlichen Unfallversicherung trägt im üblichen Beschäftigungsverhältnis der Arbeitgeber den Beitrag. Prüfe bei anderen Zweigen die aktuellen Besonderheiten.",
    ),
]
for n, (title, ref, ex, ask, err, fix) in enumerate(skizzen, 1):
    d = daten["zeichnen"][n]
    s = d["schritte"]
    q = dict(art="zeichnen", nr=n, ref=ref)

    def z(ab, name, seq):
        add("zeichnen-%02d-" % (n + 1) + ab, "zeichnen", d["id"], "Zeichnen", name, seq, q)

    z(
        "a",
        title + " · Die Skizze vorbereiten",
        [
            (
                "Dein Blatt vorbereiten",
                title,
                "Nimm einen Bleistift und ein leeres Blatt. Heute übst du, wie du die Zeichnung aufbaust. Die genauen Angaben für deine eigene Zeichnung findest du im Auftrag.",
            ),
            ("Eine Vorübung", "Beispiel zum Mitzeichnen", ex),
            (
                "Die Basis festlegen",
                "Eine Hilfslinie vorzeichnen",
                erster(s[0])
                if n != 20
                else "Lege eine Zeile pro Versicherungszweig an. Reserviere Platz für Arbeitgeber und Arbeitnehmer.",
            ),
            (
                "Den Bezug prüfen",
                "Erst zuordnen, dann beschriften",
                erster(s[1])
                if n != 20
                else "Nutze für jeden Zweig dieselbe Reihenfolge. Arbeite zunächst mit den Namen und lasse die Felder für die Beiträge frei.",
            ),
            (
                "Zwischenkontrolle",
                "Stimmen Lage und Richtung?",
                "Decke die Beschreibung kurz ab. Zeige auf deiner Skizze die beiden Stellen, die du miteinander vergleichen musst. Benenne sie aus dem Gedächtnis.",
            ),
            ("Dein nächster Strich", "Erst selbst erklären", ask),
            (
                "Mit dem Auftrag abgleichen",
                "Hilfen von Ergebnissen trennen",
                erster(fix)
                + " Vergleiche diesen Punkt mit deiner eigenen Lösung. Zeichne auf deinem Blatt weiter und beschrifte den Zusammenhang in eigenen Worten.",
            ),
        ],
    )
    z(
        "b",
        title + " · Was stimmt hier nicht?",
        [
            ("Ein typischer Fehler", title, err),
            ("Die Stelle eingrenzen", "Vergleiche mit der Musterzeichnung", erster(s[2])),
            (
                "Prüffrage",
                "Den Bezug noch einmal prüfen",
                ask + " Überlege, an welcher Stelle der Zeichnung du das überprüfen kannst.",
            ),
            (
                "Deine Korrektur",
                "Eine Änderung begründen",
                "Halte an und entscheide, was du an deiner Zeichnung korrigieren würdest. Zeige die Änderung direkt auf dem Papier.",
            ),
            ("Den Fehler beheben", "Muster zum Selbstvergleich", fix),
        ],
    )
# Andere Details aus derselben Dachfamilie als Vorübung, im zweiten Film das konkrete Übungsbild.
bezug = [
    ("s02", "s04", "s05", "s10"),
    ("f05", "f01", "f07", "f02"),
    ("g03", "g04", "g02", "g06"),
    ("s07", "s08", "s09", "s11"),
    ("g05", "w04", "a01", "s04"),
    ("s09", "f07", "s07", "a03"),
]
schwer = [
    "Von außen nach innen",
    "Abhängigkeiten finden",
    "Lücken verfolgen",
    "Befund vor Vermutung",
]
for n, d in enumerate(daten["bild"]):
    if d["id"] == "bild-flachdach-massnahme":
        continue
    i = n % 4
    ref = bezug[n // 4][i]
    z = next(v for v in daten["dach"] if v["id"] == ref)
    a = d["aktivitaet"]
    s = z["schritte"]
    q = dict(art="bild", nr=n, ref=ref)

    def bild(ab, name, seq):
        add("bild-%02d-" % (n + 1) + ab, "bildtraining", d["id"], "Bildtraining", name, seq, q)

    bild(
        "a",
        d["titel"].split(":")[0] + " · " + schwer[i],
        [
            (
                "Ein anderes Beispiel",
                z["titel"],
                "Bevor du die eigentliche Bildaufgabe löst, üben wir den Blick an einem anderen Ausschnitt. "
                + z["funktion"],
            ),
            ("Orientieren", s[0]["titel"], s[0]["handlung"] + " " + s[0]["warum"]),
            ("Das Detail lesen", s[1]["titel"], s[1]["handlung"] + " " + s[1]["warum"]),
            ("Zum Vergleich", s[2]["titel"], s[2]["handlung"] + " " + s[2]["warum"]),
            ("Bildkontrolle", s[3]["titel"], s[3]["handlung"] + " " + s[3]["warum"]),
            (
                "Jetzt du",
                schwer[i],
                [
                    "Welches Bauteil grenzt an die nächste Schicht? Nenne die Aufgabe beider Teile.",
                    "Welcher der Schritte setzt einen anderen Schritt voraus? Begründe die Reihenfolge.",
                    "Wo könnte sich ein Fehler verstecken, wenn du nur die äußere Oberfläche siehst?",
                    "Was kannst du im Ausschnitt wirklich sehen? Welche Aussage müsste man erst vor Ort prüfen?",
                ][i],
            ),
            (
                "Am Beispiel prüfen",
                z["kontrolle"]["kriterien"][-1],
                s[3]["kontrolle"] + " Übertrage den Blick auf deine Aufgabe. " + d["lernziel"],
            ),
        ],
    )
    if i == 0:
        part = [p["rechts"] for p in a["paare"]]
        quest = "Welche beiden Ebenen würdest du leicht vertauschen? Fahre die Bezugslinien bis zum Ende nach."
        mid = "In dieser Skizze bezeichnet die Eins " + part[0] + " und die Zwei " + part[1] + "."
        result = "Drei steht für " + part[2] + ". Die Vier markiert " + part[3] + "."
    elif i == 1:
        part = [p["text"] for p in a["schritte"]]
        quest = "Was muss feststehen, bevor du den nächsten Schritt planen kannst?"
        mid = "Beginne so. " + satz(part[0]) + " Danach folgt dieser Schritt. " + satz(part[1])
        result = "Weiter geht es so. " + " ".join(map(satz, part[2:]))
    else:
        part = a["optionen"]
        quest = "Welche der Vermutungen lässt sich allein aus dem Bild nicht belegen?"
        mid = "Vorsicht, diese Schlussfolgerung wäre hier falsch. " + satz(
            next(p["text"] for p in part if not p["korrekt"])
        )
        result = "Diese Aussagen passen zum Beispiel. " + " ".join(
            satz(p["text"]) for p in part if p["korrekt"]
        )
    bild(
        "b",
        d["titel"].replace(":", " ·") + " prüfen",
        [
            ("Ausschnitt einordnen", schwer[i], a.get("situation", d["bildbeschreibung"])),
            ("Fehler vermeiden", a["titel"], mid),
            ("Die Begründung", "Am Bild überprüfen", a["erklaerung"]),
            ("Bevor du vergleichst", "Entscheide am eigenen Bild", quest),
            (
                "Die Lösung prüfen",
                "Bezug und Funktion erklären",
                result + " Prüfe deine Begründung noch einmal direkt an der Skizze.",
            ),
        ],
    )
