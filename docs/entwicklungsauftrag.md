# Entwicklungsauftrag ab 0.24.0-dev.1

Diese redaktionell gegliederte Fassung enthält die Anforderungen aus allen 39 Abschnitten des Projektauftrags. Persönliche Angaben und die Gesprächshistorie wurden auf den nötigen Ausbildungskontext reduziert. Die Ausgangswerte und Speicherorte stammen aus der Übergabe. Für aktuelle Ergebnisse gelten [Projektstatus](../PROJEKTSTATUS.md) und [Änderungsprotokoll](../CHANGELOG.md). Vorschläge und Ziele sind keine Abnahme.

| Abschnitt | Inhalt |
|---|---|
| 0–3 | Auftrag, Ausgangsdaten, Bestandsaufnahme und Quellen |
| 4–10 | 3D, Kamera, Animation, Werkstück und acht Missionen in LF7 |
| 11–14 | Weitere Lernfelder, Projekte, Modi und Motivation |
| 15–17 | Abdeckung, private Archive und Übungen am Film |
| 18–24 | Lernbegleitung, Gesellenprüfung, Rechner, Sprachen und Begriffe |
| 25–31 | Handwerk, Gestaltung, Suche, Qualität, Erprobung und Vorstellung |
| 32–38 | Sicherung, Projektdokumentation, Abnahme, Arbeitsweise und Reihenfolge |

## 0. GRUNDSÄTZLICHER ENTWICKLUNGSAUFTRAG

Du arbeitest an meiner bereits bestehenden Dachdecker Academy.

Die Produktperspektive kommt aus der Dachdeckerausbildung.
Zielgruppen sind Auszubildende, Berufsschulen, Ausbildungsbetriebe
und Fachbuchverlage. Schwerpunkt ist die Vorbereitung auf die
Gesellenprüfung in Dachdeckungstechnik. Die HWK Dortmund ist die
regionale Referenz. Schulbezug ist der Unterricht in Eslohe.

Die App muss wesentlich professioneller, interaktiver,
verständlicher und praxisorientierter werden.

Ich möchte eine Plattform, die Auszubildende tatsächlich gerne
öffnen und mit der sie ihr handwerkliches Verständnis verbessern.

Die Lernenden sollen Zusammenhänge verstehen, Fehler erkennen,
Arbeitsschritte durchführen und ihr Wissen anschließend auf
neue Situationen übertragen können.

**Meine langfristige Vorstellung**

Eine Kombination aus digitaler Berufsschule, persönlichem
Ausbilder, interaktiver 3D-Werkstatt, Lernplattform,
Fachrechner und Prüfungssimulator.

Die App soll eine eigene visuelle Identität besitzen.

Nimm dir ausreichend Zeit für die Qualität der Umsetzung.

Arbeite selbstständig und systematisch.

Vermeide unnötige Rückfragen, Wiederholungen und unnötigen
Verbrauch meiner verfügbaren Credits.

Erfinde keinen Entwicklungsfortschritt.

Wenn etwas nur teilweise umgesetzt wurde, kennzeichne es
ausdrücklich als teilweise umgesetzt.

Wenn etwas nicht überprüft werden konnte, kennzeichne es
ausdrücklich als ungeprüft.

## 1. BESTEHENDER PROJEKTSTAND

**Repository**

dachdecker-app (Git-Remote origin)

**Bevorzugter Entwicklungszweig**

codex/lernverbesserungen

**Zuletzt bestätigter Entwicklungsstand**

0.24.0-dev.1

**Zuletzt bestätigter Commit**

`7ee30264cda5fd304761a43abe1de87139817617`

**Vorherige vollständig wiederhergestellte Version**

0.23.0

**Commit**

`6e4e4f4e21f7e06235e936da0e86eecbf49135c3`

Prüfe vor Arbeitsbeginn, ob inzwischen ein neuerer
Entwicklungsstand vorhanden ist.

Lies alle relevanten Projektdokumentationen.

**Insbesondere**

- AGENTS.md
- PROJEKTSTATUS.md
- ENTWICKLUNGSPLAN.md
- CHANGELOG.md
- WIEDERHERSTELLUNG.md
- MEDIENREGISTER.md
- docs/lernfelder-ausbau.md
- docs/abdeckung-0.24.md

Prüfe den tatsächlichen Quellcode, die vorhandenen
Komponenten und die Speicherstruktur.

**Der zuletzt dokumentierte Projektstand umfasst ungefähr**

- 4.101 Projektdateien
- 22 Lernbereiche
- 18 berufliche Lernfelder einschließlich LF13a und LF13b
- Drei Anhänge und WiSo
- 99 Kapitel
- 402 Lerneinheiten
- 347 direkte Spielpfadaktivitäten
- 23 Lernspiele
- 74 Spielaufträge
- 156 Spielvarianten
- Acht LF7-Missionen mit 24 Varianten
- 18 animierte Werkplätze
- 112 aktive Praxisfilme
- 148 Lerneinheiten mit direktem Praxisfilm
- 147 Lerneinheiten mit direktem 3D-Dachdetail
- Sechs Baustellenprojekte
- 34 Themen der 3D-Dacherkundung
- Acht Rechnerbereiche
- 218 GLB-Dateien in mehreren Modellgenerationen
- 864 zusätzliche externe Academy-Videos
- Zuletzt gemeldete 1.915 bestandene Tests

Diese Zahlen sind Ausgangswerte.

Überprüfe sie selbst und verwende bei Abweichungen die
tatsächlich festgestellten Werte.

Keine bestehende Funktion, kein Lerninhalt, kein Video,
keine Zeichnung und kein Lernfortschritt darf durch die
Weiterentwicklung verloren gehen.

## 2. KRITISCHE BESTANDSAUFNAHME UND QUALITÄTSPRÜFUNG

Bevor du die nächsten größeren Funktionen entwickelst,
erstelle eine nachvollziehbare Bestandsaufnahme.

Untersuche jeden der 16 Hauptbereiche der App.

### MEIN LERNEN

- Übersicht
- Tagesrunde
- Gezielt weiterüben
- Lernstand und Sicherungen

### WISSEN UND FÄCHER

- Lernfelder
- Fachmathe
- Deutsch fürs Handwerk
- Baustellenenglisch
- Fachbegriffe

### ÜBEN UND PRAXIS

- Quiz und Aufgaben
- Bildtraining
- Zeichnen
- Handwerk und Projekte
- Praxisfälle

### PRÜFUNG UND WERKZEUGE

- Prüfungen
- Rechner

**Beurteile jeden Bereich anhand folgender Kriterien**

1. Benutzerfreundlichkeit
2. Verständlichkeit
3. Fachliche Nachvollziehbarkeit
4. Pädagogische Qualität
5. Visuelle Qualität
6. Animationsqualität
7. Interaktivität
8. Abwechslungsreichtum
9. Praktischer Nutzen
10. Zusammenhang mit anderen Bereichen
11. Bedienbarkeit auf kleinen Bildschirmen
12. Tastaturbedienung und Barrierefreiheit
13. Geschwindigkeit
14. Zuverlässigkeit
15. Speicherung und Wiederherstellung
16. Eignung zur Vorbereitung auf die Gesellenprüfung

Erstelle für jeden Bereich einen nachvollziehbaren Status.

**Unterscheide**

- Vollständig umgesetzt und geprüft
- Funktioniert, benötigt aber Verbesserungen
- Teilweise umgesetzt
- Nur als technische Grundlage vorhanden
- Noch nicht vorhanden
- Fachlich ungeprüft
- Technisch ungeprüft

Dokumentiere die wichtigsten Schwachstellen dauerhaft.

Die Bestandsaufnahme soll anschließend unmittelbar in die
Umsetzung übergehen.

Ich möchte keine endlose Planungsphase.

## 3. RECHERCHE PROFESSIONELLER LERNPLATTFORMEN

Untersuche vor den größeren Design- und Spieländerungen
aktuelle, öffentlich zugängliche Lernplattformen,
Berufssimulationen und interaktive Trainingssysteme.

**Orientiere dich unter anderem an den Lernprinzipien von**

- Duolingo
- ANTON
- simpleclub
- StudySmarter
- Quizlet
- Khan Academy
- Brilliant
- Babbel
- Moodle
- Technischen Trainingssimulationen
- Digitalen Handwerkslernplattformen
- Interaktiven Montageanleitungen
- Fahrschul-Lernplattformen
- Professionellen Baustellen- und Berufssimulationen
- Digitalen technischen Produktkonfiguratoren

**Untersuche unter anderem**

- Wie werden neue Inhalte eingeführt?
- Wie wird Neugier erzeugt?
- Wie wird der nächste sinnvolle Schritt angezeigt?
- Wie erkennen Lernende ihren Fortschritt?
- Wie werden Fehler verständlich erklärt?
- Wie werden Lernende zum Wiederholen motiviert?
- Welche visuellen Elemente unterstützen das Verständnis?
- Wie funktionieren kurze Lektionen?
- Wie werden schwierige Inhalte aufgeteilt?
- Wie werden praktische Handlungen vermittelt?
- Wie werden unterschiedliche Vorkenntnisse berücksichtigt?
- Wie funktioniert eine professionelle 3D-Kamera?
- Wie werden Werkzeuge und Bauteile ausgewählt?
- Wie reagieren Simulationen auf echte Fehler?

Entwickle daraus eigene geeignete Lösungen für die
Dachdecker Academy.

Keine fremden geschützten Modelle, Designs, Videos,
Markenfiguren oder Spiele kopieren.

Nutze allgemeine Lernprinzipien und eigene Gestaltungen.

Dokumentiere die tatsächlich verwendeten Quellen mit
Datum und konkreter Erkenntnis.

Wenn eine Internetrecherche technisch nicht möglich ist,
behaupte keine durchgeführte Recherche.

## 4. PROFESSIONELLE 3D-SPIELE – HÖCHSTE ENTWICKLUNGSPRIORITÄT

Die bisherigen Lernspiele müssen wesentlich verbessert werden.

Die aktuelle Anzahl der Lernspiele ist kein ausreichender
Qualitätsnachweis.

Ein Lernfeld mit einem direkten Zugang zu einem
3D-Modell ist noch keine vollständige Lernsimulation.

Ein Spiel mit verschiedenen Zahlen, ausgetauschten Texten
oder wenigen Auswahlmöglichkeiten erfüllt meine Anforderungen
noch nicht.

Die Auszubildenden sollen tatsächlich etwas selber machen.

Ich möchte hochwertige, interaktive Handwerksmissionen.

**Die Spiele sollen folgende Mechaniken unterstützen**

- Gegenstände greifen
- Bauteile bewegen
- Bauteile drehen
- Bauteile ausrichten
- Bauteile verschieben
- Bauteile einsetzen
- Bauteile entfernen
- Bauteile austauschen
- Bauteile anzeichnen
- Bauteile am Modell zuschneiden
- Bauteile verbinden
- Bauteile befestigen
- Verbindungen kontrollieren
- Maße ablesen
- Maße selbst eingeben
- Bezugskanten auswählen
- Höhen bestimmen
- Gefälle einstellen
- Abstände bestimmen
- Material auswählen
- Werkzeuge auswählen
- Arbeitsreihenfolgen durchführen
- Maßnahmen begründen
- Fehler entdecken
- Fehler korrigieren
- Ergebnisse selbst überprüfen

Nicht jede Mechanik muss in jeder Aufgabe vorkommen.

Jede Aufgabe soll die Mechaniken erhalten, die zu ihrem
tatsächlichen handwerklichen Lernziel passen.

Die Spiele sollen sich wie eine digitale Werkstatt anfühlen.

## 5. VISUELLE QUALITÄT UND GESTALTUNG DER 3D-WERKSTATT

Mein gewählter Stil ist eine hochwertige, stilisierte
3D-Werkstatt mit lebendigen Farben und detaillierten
technischen Bauteilen.

Die Darstellung darf modern und attraktiv sein, muss aber
auch für erwachsene Auszubildende geeignet bleiben.

### VISUELLE ANFORDERUNGEN

- Hochwertige Geometrien
- Sauber ausgeformte Bauteile
- Realistische Proportionen
- Erkennbare Materialunterschiede
- Saubere Kanten und Rundungen
- Sichtbare Verbindungen
- Erkennbare Befestigungen
- Realistische Auflageflächen
- Hochwertige Lichtstimmung
- Natürliche Kontaktschatten
- Verständliche Tiefenwirkung
- Dezente Umgebungsdetails
- Professionelle Farbpalette
- Ruhiger blauer Hintergrund
- Gute Kontraste
- Klare Werkzeugdarstellung
- Einheitlicher visueller Stil

### MATERIALIEN

**Entwickle nachvollziehbare Materialien unter anderem für**

- Holz
- Tonziegel
- Beton
- Schiefer
- Zink
- Kupfer
- Aluminium
- Stahl
- Edelstahl
- Kunststoff
- Dämmstoffe
- Mineralwolle
- Bitumen
- Flüssigkunststoff
- Vlies
- Reet
- Glas
- Solarmodule
- Wasser

Die Materialien sollen sich visuell eindeutig unterscheiden.

Eine Metallrinne benötigt eine andere Oberfläche und
Lichtreaktion als eine Holzlatte oder ein Tonziegel.

**Verwende geeignete technische Verfahren wie**

- PBR-Materialien
- Rauheits- und Normaleninformationen
- Umgebungsbeleuchtung
- Ambient Occlusion
- Kontaktschatten
- Instancing
- Geometriewiederverwendung
- Detailstufen
- Bedarfsgerechtes Laden

Bevorzuge hochwertige eigens erstellte Modelle aus Blender
oder vergleichbaren geeigneten Werkzeugen.

Verwende bei Bedarf prozedural erzeugte Geometrien,
wenn diese fachlich präzise und visuell hochwertig sind.

Die vorhandene technische Infrastruktur mit React,
Three.js, React Three Fiber und Drei soll soweit sinnvoll
weiterverwendet werden.

Keine ungeprüften externen CDNs oder kostenpflichtigen
Modellbibliotheken verwenden.

## 6. PROFESSIONELLE KAMERAFÜHRUNG

Die Kamera ist für das Verständnis der Arbeiten besonders
wichtig.

**Gewünschte Funktionen**

- Frei drehen
- Frei zoomen
- Kontrolliert verschieben
- Ansicht zurücksetzen
- Draufsicht
- Vorderansicht
- Seitenansicht
- Perspektivansicht
- Schnittansicht
- Detailansicht
- Explosionsdarstellung
- Automatische Fokussierung eines ausgewählten Bauteils
- Rückkehr zur vorherigen Ansicht

Beim Auswählen eines Bauteils soll die Kamera auf Wunsch
sanft an die relevante Stelle heranfahren.

Die Kamera darf wichtige Arbeitsschritte nicht verdecken.

Bei der Arbeit am Modell darf es keine unbeabsichtigten
Kamerasprünge geben.

**Unterscheide sauber zwischen**

- Kamera drehen
- Bauteil verschieben
- Bauteil auswählen
- Werkzeug benutzen
- Maß verändern

**Optimiere die Steuerung für**

- MacBook-Trackpad
- Computermaus
- Tastatur
- Touchscreen
- Spätere Stiftbedienung

Die Kamera soll nach einer Pause oder einer unterbrochenen
Mission ihren letzten sinnvollen Zustand wiederherstellen.

Berücksichtige reduzierte Bewegung.

## 7. BESCHRIFTUNGEN UND SICHTBARKEIT

Ein bisheriges Problem besteht darin, dass Beschriftungen
direkt auf wichtigen Bauteilen liegen.

Dadurch werden Rohrenden, Anschlussmarken, Schnittlinien
und andere wichtige Details teilweise verdeckt.

Dieses Problem muss systematisch gelöst werden.

**Anforderungen**

- Beschriftungen beim Drehen reduzieren oder ausblenden.
- Beschriftungen beim Zoomen reduzieren oder ausblenden.
- Beschriftungen beim aktiven Bearbeiten ausblenden.
- Nach dem Loslassen sinnvoll wieder einblenden.
- Wichtige Bauteilflächen freihalten.
- Bezugslinien zu Beschriftungen verwenden.
- Überschneidungen zwischen Beschriftungen verhindern.
- Beschriftungen außerhalb des sichtbaren Bereichs vermeiden.
- Einen Schalter für dauerhaftes Ausblenden bereitstellen.
- Möglichkeit zum Einblenden einzelner Bauteilnamen.
- Maße und Fachbegriffe getrennt ein- und ausblendbar machen.
- Eine zusätzliche beschriftete Teileliste anbieten.

Im selbstständigen Prüfungsmodus dürfen Beschriftungen
keine Lösungen verraten.

## 8. ANIMATION UND REALISTISCHE BEWEGUNG

Ein wesentlicher Kritikpunkt meiner bisherigen App ist,
dass bei einigen Spielen zu wenig passiert.

Das Material soll sichtbar verarbeitet und montiert werden.

Jede Animation muss eine erkennbare Handlung zeigen.

**Beispiele**

- Ein Ziegel wird vom Materialplatz aufgenommen.
- Er wird zur richtigen Dachstelle bewegt.
- Er wird an der vorgesehenen Stelle ausgerichtet.
- Er wird mit bereits vorhandenen Ziegeln verbunden.
- Der Falzschluss wird sichtbar überprüft.
- Eine fehlerhafte Ausrichtung bleibt erkennbar.

**Oder**

- Eine Dachrinne wird angehoben.
- Sie wird in die vorbereiteten Halter eingesetzt.
- Das Modell zeigt die Lage an den Haltern.
- Der Anschluss wird hergestellt.
- Eine Regenprobe zeigt die tatsächlichen Auswirkungen.

### ANIMATIONSREGELN

- Keine plötzlich verschwindenden Gegenstände.
- Keine unbeabsichtigten schwebenden Bauteile.
- Keine unkontrollierten Durchdringungen.
- Keine auseinanderfallenden Modelle.
- Keine unmotivierten Bewegungen.
- Keine sofortige Beendigung nach dem Start.
- Keine eingefrorene Darstellung bei erneutem Abspielen.
- Keine Animation, die unabhängig von der Eingabe
  immer das gleiche Ergebnis zeigt.

Die Animation soll kontrolliert gestartet werden können.

**Bedienelemente**

- Start
- Pause
- Fortsetzen
- Schritt zurück
- Schritt vor
- Wiederholen
- Neustarten
- Zeitlupe
- Geschwindigkeit ändern
- Animation ohne Kamerafahrt

Prüfe bei jeder Simulation mindestens mehrere
aufeinanderfolgende Durchläufe.

Teste besonders den zweiten, dritten und fünften Versuch.

Auch nach einem fehlerhaften Aufbau muss eine vollständige
Animation ablaufen können.

Die Wassersimulation, die Materialbewegung und der Ablauf
müssen die tatsächliche Entscheidung des Lernenden abbilden.

Animationszeiten dürfen nicht durch einen wiederverwendeten
abgelaufenen Timer übersprungen werden.

Verwende ein robustes Zustands- und Zeitsystem.

## 9. EIGENE WERKSTÜCKE ÜBER MEHRERE MISSIONEN

Dies ist eine der wichtigsten noch fehlenden Funktionen.

Der Lernende soll ein eigenes Werkstück aufbauen und dieses
über mehrere Missionen hinweg weiterverwenden.

**Beispiel LF7**

**Mission 1**

Ich vermesse die Dachfläche.

**Mission 2**

Ich berechne den Regenwasserzufluss.

**Mission 3**

Ich positioniere meine Rinnenhalter.

**Mission 4**

Ich stelle meinen Höhenunterschied ein.

**Mission 5**

Ich montiere meine Dachrinne.

**Mission 6**

Ich setze meinen Ablaufstutzen.

**Mission 7**

Ich montiere mein Fallrohr.

**Mission 8**

Ich prüfe mein eigenes aufgebautes System.

Am Ende muss tatsächlich mein eigenes Modell vor mir stehen.

Die Veränderungen aus Mission 1 bis 7 müssen im Modell
wiedererkennbar sein.

Wenn ich einen Fehler gemacht habe, darf dieser nicht
ungekennzeichnet verschwinden.

**Gib mir bei abhängigen Folgeaufgaben zwei Möglichkeiten**

- Mit meinem eigenen bisherigen Aufbau weiterarbeiten.
- Einen gekennzeichneten korrekten Referenzaufbau übernehmen.

Die Übernahme des Referenzaufbaus gilt als Hilfe.

Meine ursprünglichen Eingaben bleiben nachvollziehbar.

Ein Folgefehler darf nicht mehrfach als unabhängiger
Fehler bestraft werden.

**Speichere unter anderem**

- Werkstück-ID
- Lernfeld
- Mission
- Variante
- Inhaltsversion
- Eingabemaße
- Geometrische Positionen
- Drehungen
- Materialauswahl
- Montierte Bauteile
- Verbindungen
- Eingesetzte Werkzeuge
- Bearbeitungsfortschritt
- Hilfen
- Erste Lösung
- Verbesserte Lösung
- Fehlerursachen
- Rückgängig-Verlauf
- Letzte Kameraeinstellung

Nutze versionierte Speicherstrukturen und sichere
Migrationen bestehender Lernstände.

## 10. LF7 – VOLLSTÄNDIGES QUALITÄTSMUSTER

Die vorhandenen acht Missionen und 24 Varianten müssen
vollständig überprüft und gegebenenfalls überarbeitet werden.

### MISSION 1 – AUFMASS

Der Lernende sieht ein tatsächliches Übungsdach.

**Er muss**

- Bezugskanten erkennen
- Dachmaße ablesen
- Ein Maßband oder einen Messpunkt verwenden
- Grundriss und geneigte Fläche unterscheiden
- Maße selbst eingeben
- Die relevante Fläche bestimmen
- Das Ergebnis begründen

Eine fehlerhafte Messung soll durch eine sichtbare
falsch angesetzte Maßlinie nachvollziehbar werden.

### MISSION 2 – REGENWASSERZUFluss UND BEMESSUNG

Der Lernende erhält nachvollziehbare Übungsdaten.

**Er muss**

- Die relevante Fläche bestimmen
- Die Regenspende berücksichtigen
- Passende Einheiten verwenden
- Einen Abflussbeiwert richtig einordnen
- Den Rechenweg selbst durchführen
- Eine geeignete Entwässerungsleistung auswählen

Der Regen soll sichtbar auf die Dachfläche treffen.

Bei unzureichender Entwässerungsleistung soll die
Simulation nachvollziehbar Rückstau oder Überlauf zeigen.

Alle vereinfachten Modellannahmen ausdrücklich kennzeichnen.

Keine erfundenen normativen Leistungswerte verwenden.

### MISSION 3 – RINNENHALTER

Auf dem Materialplatz stehen verschiedene Teile bereit.

**Der Lernende muss**

- Einen Rinnenhalter erkennen
- Halter und Ablaufstutzen unterscheiden
- Die vorgesehene Befestigungsebene bestimmen
- Positionen aus einem Übungsplan ableiten
- Bezugspunkte setzen
- Die Halter ausrichten
- Die geplante Lage kontrollieren

Die Halter müssen tatsächlich unter der Rinne verlaufen
und eine mechanisch nachvollziehbare Form besitzen.

### MISSION 4 – GEFÄLLE UND HÖHENUNTERSCHIED

Der Lernende soll aus vorgegebenen Bezugshöhen
einen Höhenunterschied und gegebenenfalls eine
angegebene Neigung ermitteln.

**Die Aufgaben sollen enthalten**

- Maßangaben
- Bezugshöhen
- Einheitenumrechnung
- Schnurschläge
- Richtungsentscheidung
- Kontrolle am eingebauten Modell

Bei falscher Richtung muss das Wasser sichtbar zum
falschen Ende laufen.

Bei fehlender Neigung ist das Verhalten fachlich
differenziert darzustellen.

Kein universelles Mindestgefälle behaupten, sofern
dies fachlich nicht für das dargestellte System gilt.

### MISSION 5 – DACHRINNE MONTIEREN

Der Lernende nimmt die vorbereitete Rinne selbst auf.

**Er muss**

- Die passende Rinne auswählen
- Länge prüfen
- Einbaurichtung kontrollieren
- Auflage kontrollieren
- Die Rinne richtig einsetzen
- Verbindungen überprüfen
- Vorgesehene Bewegungsmöglichkeiten beachten

Die Rinne soll sich bei falscher Position nicht einfach
immer automatisch richtig einsetzen.

Zeige geometrisch nachvollziehbare Fehler.

### MISSION 6 – ABLAUFSTUTZEN

**Der Lernende muss**

- Eine Bezugskante bestimmen
- Ein Maß aus dem Plan übertragen
- Eine Stutzenposition berechnen
- Ablaufrichtung auswählen
- Öffnung und Stutzen zueinander ausrichten
- Die Verbindung überprüfen

Gib keine fertige Zielkoordinate als direkte Lösung vor.

Die Ausgangsdaten müssen den Lösungsweg ermöglichen.

### MISSION 7 – FALLROHR

**Der Lernende muss**

- Den tatsächlichen Rohrbeginn feststellen
- Die Anschlusshöhe bestimmen
- Eine benötigte Rohrlänge berechnen
- Formstücke im Schulmodell berücksichtigen
- Die Ausrichtung kontrollieren
- Das Rohr mit der vorgesehenen Anschlussmarke verbinden
- Die Befestigung nachvollziehen

Bei einem zu kurzen Rohr muss die Lücke sichtbar bleiben.

Bei einer falschen Position muss das Rohr tatsächlich
neben der Anschlussmarke stehen.

Bei einer zu großen Länge muss die Kollision verständlich
dargestellt werden.

Ein Rohr darf nicht unsichtbar durch den Boden verschwinden.

### MISSION 8 – REGENPROBE UND FEHLERDIAGNOSE

Der Lernende kontrolliert sein eigenes System.

**Mögliche Fehler**

- Fehlender Rinnenhalter
- Falsche Höhenlage
- Falsche Fließrichtung
- Fehlende Verbindung
- Verschobener Ablaufstutzen
- Zu kurzes Fallrohr
- Falsche Anschlussposition
- Zu geringe Entwässerungsleistung
- Hindernis an einer tatsächlich ausgewählten Stelle
- Fehlerhafter Übergang

Die Simulation muss jede Fehlerstelle räumlich richtig
abbilden.

Ein Hindernis an Position 4 darf nicht zu einem
pauschalen Rückstau an Position 2 führen.

Der Lernende soll zuerst selbst diagnostizieren,
welches Bauteil oder welche Entscheidung falsch ist.

Anschließend kann er korrigieren und die Regenprobe
beliebig oft wiederholen.

Zum Abschluss folgt eine Transferaufgabe mit verändertem
Dach und anderen Ausgangsdaten.

## 11. AUSBAU ALLER WEITEREN LERNFELDER

Sobald LF7 die Qualitätsanforderungen erfüllt, entwickelst
du individuelle Lernsimulationen für alle weiteren
beruflichen Lernbereiche.

Analysiere dazu jedes vorhandene Kapitel und jede
Lerneinheit.

Die folgenden Ideen sind Ausgangspunkte.

Ergänze weitere Aufgaben auf Grundlage des tatsächlichen
vorhandenen Unterrichtsstoffs.

### LF1 – BAUSTELLE EINRICHTEN

Entwickle eine begehbare beziehungsweise frei betrachtbare
Baustellensimulation.

**Mögliche Missionen**

- Baustellenplan lesen
- Baustelleneinrichtung planen
- Verkehrswege freihalten
- Materiallager anordnen
- Baustellenfahrzeuge einweisen
- Lieferwege planen
- Kranbestandteile erkennen
- Gefahrenbereiche identifizieren
- Werkzeuge auswählen
- Absturzgefahren erkennen
- Schutzmaßnahmen beurteilen
- Fremdgewerke koordinieren
- Messpunkte übertragen
- Maßstab verstehen
- Baustellenablauf organisieren

Fahrzeuge müssen tatsächlich fahren.

Personen müssen nachvollziehbar reagieren.

Falsch abgestellte Materialien müssen eine sichtbare
Auswirkung auf die geplanten Wege haben.

### LF2 – DACHDECKUNG UND EINTEILUNG

- Dachmodell vermessen
- Dachbestandteile zuordnen
- Dachlatten einteilen
- Sparren erkennen
- Decklänge und Deckbreite unterscheiden
- Ziegel aus einer Palette auswählen
- Ziegel auf dem Modell verlegen
- Verbände herstellen
- Kopf- und Seitenfalz kontrollieren
- Randteile auswählen
- Schnittlinien anzeichnen
- Passstücke im digitalen Modell herstellen
- Überdeckungen überprüfen
- Fehlerhafte Deckungen erkennen
- Wasserführung kontrollieren

Die einzelnen Ziegel sollen tatsächlich räumlich
übereinanderliegen und miteinander verbunden werden.

### LF3 – MAUERWERK

- Steine und Materialien unterscheiden
- Mauerwerksverbände herstellen
- Stoßfugen versetzen
- Mörtelbett auftragen
- Höhen kontrollieren
- Mit einer digitalen Wasserwaage überprüfen
- Wand mit dem Lot kontrollieren
- Eckverbände herstellen
- Fehlerhafte Fugen erkennen
- Materialbedarf berechnen

Das Mauerwerk soll sich sichtbar aufbauen lassen.

### LF4 – BETON UND BEWEHRUNG

- Schalung erkennen
- Schalung am Übungsmodell zusammenstellen
- Bewehrungsbestandteile zuordnen
- Abstandhalter auswählen
- Betondeckung prüfen
- Bauteilquerschnitt untersuchen
- Mengen und Volumen berechnen
- Betonierfolge verstehen
- Verdichtung im Modell nachvollziehen
- Auswirkungen fehlerhafter Verarbeitung erkennen
- Nachbehandlung beurteilen

Nutze verständliche Querschnitte und
auseinandergezogene Bauteilansichten.

### LF5 – HOLZBEARBEITUNG

- Holzarten erkennen
- Holzfeuchte einordnen
- Holzfehler identifizieren
- Längen übertragen
- Winkel anzeichnen
- Schnittlinien bestimmen
- Nutzstück und Reststück unterscheiden
- Holzverbindungen zusammenfügen
- Digitale Werkstücke bearbeiten
- Materialverschnitt reduzieren
- Lagerung und Holzschutz beurteilen

Bei simulierten Maschinen- und Werkzeugaufgaben
Arbeitsschutz und fachliche Freigabe berücksichtigen.

### LF6 – UNTERGRÜNDE UND PUTZ

- Untergrund untersuchen
- Schäden identifizieren
- Geeignete Vorbehandlung auswählen
- Bearbeitungsfolge festlegen
- Schichtdicken visuell einstellen
- Materialmengen berechnen
- Schichten im Schnitt vergleichen
- Fehlerhafte Haftung diagnostizieren
- Oberflächen kontrollieren

### LF8 – DÄMMUNG UND LUFTDICHTHEIT

- Sparrenfelder ausmessen
- Dämmstoff auswählen
- Dämmstücke zuschneiden
- Dämmung einsetzen
- Fugen erkennen
- Wärmebrücken identifizieren
- Luftdichtheitsschicht herstellen
- Anschlüsse überprüfen
- Durchdringungen untersuchen
- Wärmewiderstände berechnen
- U-Wert bestimmen
- Wärmeverluste sichtbar vergleichen
- Feuchteprobleme qualitativ nachvollziehen

Entwickle eine verständliche Wärmebildansicht.

Kennzeichne schematische Wärmebilder als Schulmodell.

Vermeide ungeprüfte bauphysikalische Simulationen,
die einen exakten Nachweis vortäuschen.

### LF9 – SCHIEFERDECKUNG

- Schieferformen erkennen
- Deckarten unterscheiden
- Deckrichtung bestimmen
- Gebindesteigung festlegen
- Überdeckungen kontrollieren
- Schiefersteine auswählen
- Schiefer am Modell ausrichten
- Befestigungsbereiche erkennen
- Randanschlüsse untersuchen
- Fehlerhafte Deckungen korrigieren
- Materialbedarf ermitteln

Die Steinformen müssen zur gewählten Deckart passen.

### LF10 – ABDICHTUNG UND FLÜSSIGKUNSTSTOFF

Dieses Lernfeld ist besonders wichtig und soll
ausführlich behandelt werden.

- Untergrund prüfen
- Verschmutzungen erkennen
- Verträglichkeit beurteilen
- Geeignete Vorbehandlung bestimmen
- Grundierung einordnen
- Arbeitsbereiche abgrenzen
- Vlies zuschneiden
- Innen- und Außenecken vorbereiten
- Flüssigkunststoffaufbau nachvollziehen
- Vlies einlegen
- Ausreichende Durchtränkung beurteilen
- Falten erkennen
- Lufteinschlüsse erkennen
- Anschlusshöhen aus einem Plan ableiten
- Rohrdurchführungen bearbeiten
- Türanschlüsse untersuchen
- Materialbedarf berechnen
- Fertige Abdichtung kontrollieren
- Fehlerstellen diagnostizieren

Herstellerspezifische Produkte wie Enke dürfen
berücksichtigt werden, wenn aktuelle, zulässige
Produktinformationen tatsächlich vorliegen.

Keine erfundenen Verarbeitungszeiten,
Verbrauchsmengen oder Temperaturgrenzen.

Herstellerneutrale Übungsmodelle und reale
Produktsysteme klar auseinanderhalten.

### LF11 – HINTERLÜFTETE FASSADE

- Tragenden Untergrund feststellen
- Befestigungssystem beurteilen
- Unterkonstruktion ausrichten
- Dämmstoff einsetzen
- Hinterlüftungsraum kontrollieren
- Zuluft und Abluft überprüfen
- Fassadenelemente montieren
- Fugen ausrichten
- Fensteranschlüsse herstellen
- Außenecken kontrollieren
- Luftströmungen sichtbar verfolgen
- Feuchteschäden untersuchen

### LF12 – METALLDECKUNGEN

- Werkstoffe unterscheiden
- Materialverträglichkeit prüfen
- Kontaktkorrosion verstehen
- Bleche ausmessen
- Abwicklungen erstellen
- Biegerichtungen festlegen
- Falze erkennen und zusammenfügen
- Scharen einteilen
- Haftpläne lesen
- Fest- und Schiebebereiche zuordnen
- Temperaturausdehnung berechnen
- Bewegung bei Erwärmung sichtbar machen
- Fehlerhafte Befestigungen diagnostizieren

### LF13A – ANSCHLÜSSE UND DURCHDRINGUNGEN

- Schornsteinanschlüsse untersuchen
- Wasserwege planen
- Traufseitigen Anschluss herstellen
- Seitliche Anschlüsse aufbauen
- Rückseitigen Anschluss kontrollieren
- Überdeckungen beurteilen
- Kehlen untersuchen
- Wandanschlüsse herstellen
- Rohrdurchführungen kontrollieren
- Regenprobe am Anschluss durchführen

### LF13B – REETDECKUNG

- Materialqualität beurteilen
- Reetbunde auswählen
- Schichtaufbau nachvollziehen
- Decklagen herstellen
- Ausrichtung kontrollieren
- Befestigungen erkennen
- Traufe und First untersuchen
- Fehlerhafte Deckungen erkennen
- Brandschutzaspekte fachlich einordnen

### LF14 – ENTWÄSSERUNG UND FLACHDACH

- Gefälleplan lesen
- Gefälleflächen entwickeln
- Tiefpunkte bestimmen
- Dachabläufe setzen
- Entwässerungswege überprüfen
- Manschetten einordnen
- Notentwässerung planen
- Wasseransammlungen erkennen
- Verstopfte Hauptentwässerung simulieren
- Auswirkungen fehlerhafter Gefälle nachvollziehen
- Bemessungsaufgaben lösen

### LF15 – FASSADENDETAILS

- Fensteranschlüsse untersuchen
- Fensterbank ausrichten
- Wasserführung überprüfen
- Seitliche Abschlüsse einsetzen
- Tropfkanten beurteilen
- Außen- und Innenecken bearbeiten
- Materialbedarf ermitteln
- Fehlerhafte Anschlüsse korrigieren
- Schlagregenbelastung im Modell nachvollziehen

### LF16 – SOLARTECHNIK

- Dachfläche für eine Belegung untersuchen
- Verschattung beurteilen
- Modulanordnung planen
- Dachhakenpositionen aus dem Plan ableiten
- Befestigungspunkte erkennen
- Montageschienen ausrichten
- Belastung der Dachdeckung vermeiden
- Durchdringungen beurteilen
- Wasserführung kontrollieren
- Sonnenstand und Neigung vergleichen
- Sicherheitsgrenzen und Zuständigkeiten verstehen

Elektrotechnische Arbeiten fachlich korrekt abgrenzen.

Keine unzulässigen Tätigkeiten als selbstständige
Ausbildungsaufgabe darstellen.

### LF17 – SCHADENSSUCHE UND INSTANDHALTUNG

Entwickle ein abwechslungsreiches Diagnose- und
Inspektionsspiel.

- Dach systematisch untersuchen
- Beschädigte Bauteile identifizieren
- Feuchtigkeitsspuren verfolgen
- Ursachen von Folgeschäden unterscheiden
- Schadstellen markieren
- Reparaturmaßnahmen auswählen
- Materialbedarf bestimmen
- Defekte Bauteile im Modell austauschen
- Wasserprobe durchführen
- Wartungsarbeiten planen
- Prüfprotokoll erstellen
- Kunden verständlich informieren

Ein sichtbarer Wasserschaden muss nicht immer direkt
unterhalb der eigentlichen Eintrittsstelle liegen.

Die Lernenden sollen nachvollziehbar nach der Ursache
suchen müssen.

## 12. REALISTISCHE BAUSTELLENAUFTRÄGE

Ergänze größere zusammenhängende Missionen, in denen
mehrere Lernfelder miteinander verbunden werden.

**Beispiele**

1. Einfamilienhaus neu eindecken
2. Dachsanierung mit energetischer Verbesserung
3. Flachdach abdichten
4. Garage mit Entwässerung herstellen
5. Schornsteinanschluss sanieren
6. Dachflächenfenster einplanen
7. PV-Anlage vorbereiten
8. Schieferdeckung instand setzen
9. Hinterlüftete Fassade herstellen
10. Feuchtigkeitsschaden untersuchen
11. Dachrinne und Fallrohr erneuern
12. Flüssigkunststoffanschluss beurteilen

**Jeder Auftrag soll folgende Bestandteile besitzen**

- Kundenauftrag
- Ausgangssituation
- Technische Unterlagen
- Zeichnung oder 3D-Modell
- Materialauswahl
- Werkzeugauswahl
- Aufmaß
- Rechenaufgabe
- Arbeitsplanung
- Praktische digitale Umsetzung
- Fehlerkontrolle
- Fachliche Begründung
- Abschlussgespräch
- Eigene Selbsteinschätzung

Die vorhandenen sechs Baustellenprojekte sollen
weiterverwendet und gezielt erweitert werden.

Führe optional Materialkosten, Verschnitt und
Arbeitsplanung als zusätzliche Herausforderung ein.

Schnelligkeit darf niemals wichtiger als Sicherheit
und fachliche Richtigkeit sein.

## 13. SCHWIERIGKEITSGRADE UND LERNMODI

Entwickle ein gemeinsames System für verschiedene
Vorkenntnisse.

### MODUS 1 – MIT BEGLEITUNG

- Kurze Erklärungen
- Sichtbare Arbeitsschritte
- Markierte Bezugspunkte
- Zusätzliche Fachbegriffe
- Kleine Hilfestellungen
- Beispielrechnung auf Wunsch
- Direkte Rückmeldung

### MODUS 2 – SELBST PROBIEREN

- Vollständiger Arbeitsauftrag
- Notwendige Ausgangsdaten
- Weniger Markierungen
- Eigenständige Auswahl
- Eigene Berechnungen
- Freiwillige Hinweise

### MODUS 3 – PRÜFUNGSNAH

- Zusammenhängender Auftrag
- Keine sichtbaren Lösungshinweise
- Realistische Informationen
- Mehrere Arbeitsschritte
- Optionale Zeitbegrenzung
- Auswertung nach Abgabe
- Begründung eigener Entscheidungen

### MODUS 4 – FEHLERSUCHE

- Vorhandenes fehlerhaftes Werkstück
- Fehlerstellen selbst erkennen
- Ursache bestimmen
- Geeignete Korrektur auswählen
- Ergebnis überprüfen
- Zusammenhang erklären

Der Lernende darf jederzeit den Begleitungsgrad ändern.

Bereits genutzte Hilfe bleibt dokumentiert.

Keine dauerhafte Abwertung oder Einteilung von Lernenden
anhand ihres Lerntempos.

## 14. SPIELERISCHE MOTIVATION

Die App soll motivierender werden und kleine,
nachvollziehbare Erfolgserlebnisse bieten.

Entwickle ein zusammenhängendes Fortschrittssystem.

**Mögliche Funktionen**

- Persönlicher Werkstattpass
- Abgeschlossene Arbeitsaufträge
- Fortschrittsanzeige pro Lernfeld
- Fachliche Kompetenzabzeichen
- Freigeschaltete Zusatzaufträge
- Persönliche Bestleistungen
- Wochenziele
- Freiwillige Lernserien
- Wiederholungsmissionen
- Fehlerfreie Arbeitsabläufe
- Materialeffiziente Arbeitsweise
- Eigene fertige Werkstücke
- Sammlung abgeschlossener Projekte

Auszeichnungen sollen an tatsächlich nachgewiesene
Fähigkeiten gebunden sein.

**Beispiele**

- Wasserweg verstanden
- Einteilung sicher berechnet
- Fehlerursache selbst erkannt
- Fachbegriffe richtig angewendet
- Werkstück selbstständig fertiggestellt
- Montage nachvollziehbar begründet

Keine künstlichen Belohnungen für wahlloses Anklicken.

Keine unnötigen Strafmechanismen.

Keine kostenpflichtigen Spielmechaniken.

Keine öffentlichen Ranglisten mit personenbezogenen
Lerndaten.

## 15. ABDECKUNG ALLER 402 LERNEINHEITEN

**Der bisherige Bericht zeigt**

402 Lerneinheiten insgesamt.
148 mit direktem Praxisfilm.
147 mit direktem 3D-Dachdetail.

Die übrigen Inhalte müssen einzeln untersucht werden.

Erstelle eine vollständige Abdeckungsmatrix für alle
402 Lerneinheiten.

**Für jede Einheit dokumentieren**

- Lernfeld-ID
- Kapitel-ID
- Einheits-ID
- Lernziel
- Vorhandene Erklärung
- Vorhandene Aufgaben
- Vorhandene Fachbegriffe
- Vorhandene Zeichnungen
- Vorhandene Videos
- Vorhandene 3D-Modelle
- Vorhandene Lernspiele
- Passende Prüfungsaufgaben
- Fehlende Medien
- Fehlende praktische Übungen
- Fachlicher Freigabestatus

Ordne jeder Lerneinheit die didaktisch sinnvollsten
Lernformate zu.

Nicht jede theoretische Einheit benötigt ein aufwendiges
3D-Modell.

Jede Einheit benötigt aber einen nachvollziehbaren
Lernweg und eine aktive Anwendung.

**Beispiele**

- **Fachbegriffe** · Zuordnung und Baustellenbeispiel
- **Mathematik** · Rechenaufgabe mit interaktiver Skizze
- **Werkstoffkunde** · Materialvergleich und Entscheidung
- **Arbeitsschutz** · Gefahrenerkennung und Fallbeispiel
- **Montage** · Interaktive 3D-Handlung
- **Schadenskunde** · Bilddiagnose und Ursachenfindung
- **Zeichnen** · Konstruktionsaufgabe
- **Prüfung** · Transferaufgabe mit Begründung

Vermeide oberflächliche Verknüpfungen, bei denen ein
Video oder Modell nur wegen eines ähnlichen Namens
zugeordnet wird.

Erstelle zusätzlich einen automatisierten Prüfbericht,
der bei zukünftigen Änderungen fehlende oder ungültige
Verknüpfungen erkennt.

## 16. RETTUNG UND INTEGRATION DER 864 ACADEMY-VIDEOS

**Private Videos ab dev.19** · Laut bestätigtem SHA-256-Abgleich auf dem Mac sind alle 864 Originalvideos der fünf Pakete bytegenau erhalten. Die geprüfte `~/Desktop/Lernvideos.zip` umfasst 950 MP4 mit 872 verschiedenen Inhalten. Darunter sind 78 zusätzliche identische Kopien und acht weitere ursprüngliche LF4-Filme. Der aktive Ordner ist `~/Library/Application Support/Dachdecker Neu/Lernvideos/`. Keine Neuproduktion zur Wiederherstellung. Alle Fassungen privat behalten. Die Bestätigung gilt für die MP4-Inhalte und die ZIP-Integrität. Kataloge, Kapitel, Lernziele, Untertitel, Bilder und persönliche Wiedergabestände benötigen ihren eigenen lokalen Abgleich.

### Historischer Auftrag und Referenzen

Dies ist eine besonders wichtige Aufgabe.

Im vorherigen Cloud-Arbeitsverzeichnis wurden insgesamt
864 zusätzliche Academy-Videos vollständig technisch
überprüft.

Folgende Archive sind vorhanden beziehungsweise müssen
aus dem alten Arbeitsbereich übertragen werden

Dachdecker-LF1-4-Blau.zip
34 Videos

Academy-A.zip
22 Videos

Academy-B.zip
22 Videos

Academy478.zip
478 Videos

Academy308.zip
308 Videos

Gesamt 864 Videos.

Frühere Speicherorte relativ zum damaligen Arbeitsordner

shared/downloads/Dachdecker-LF1-4-Blau.zip

shared/downloads/Academy-A.zip

shared/downloads/Academy-B.zip

scratch/vertiefung/privat/Academy478.zip

scratch/vertiefung/privat/neu/Academy308.zip

Unterschiedliche Chats besitzen möglicherweise
getrennte Cloud-Arbeitsbereiche.

Wenn diese Dateien im aktuellen Arbeitsbereich fehlen,
prüfe die verfügbaren privaten Speicherorte und
vorhandenen lokalen Installationsmöglichkeiten.

Entwickle einen einfachen Importweg für meinen Mac,
falls ein direkter Zugriff nicht möglich ist.

Verwende die folgenden bestätigten SHA-256-Prüfsummen.

Dachdecker-LF1-4-Blau.zip

`5d2ff12b8dcb052c4e066b87cf5ba8cca8a796e23f76766659f3dbef04342ebf`

Academy-A.zip

`c0e8a5d57e321d34da1b49cab1e15e373177eb1963e6aad46d77f7d78a4bb5b9`

Academy-B.zip

`d18bb15b95b928055d7c97814c7e1ba106d48b9c95995f3e0190a6bcecfb731b`

Academy478.zip

`4073e01bbe932146d258f746fa68f7a3c3f2e5d5f5030be5f64591cdda43c736`

Academy308.zip

`d8b5eb64d962a3532f3228eeeda3dbf1160107879834162308f31b429074af1e`

**Die vorhandenen Videopakete enthalten**

- MP4-Videos
- Vorschaubilder
- Untertitel
- Kapitelzuordnungen
- Themen- und Aufgabenverweise
- Prüfsummen
- Titel und Beschreibungen

Bewahre alle Originaldateien auf.

Keine Videos unnötig neu erstellen.

Keine alten Videos entfernen.

Keine bereits vorhandenen Videofassungen überschreiben.

Die Filmarchive können ältere Installationsskripte und
Codeänderungen enthalten.

Importiere deshalb die Medien und Metadaten kontrolliert,
ohne die aktuelle App-Version mit einem älteren
Installationspaket zurückzusetzen.

Erstelle ein zusammenhängendes Medienregister mit
stabilen IDs und Inhaltsversionen.

**Prüfe**

- Fehlende Videos
- Unlesbare Videos
- Ungültige Zuordnungen
- Doppelte Inhalte
- Fehlende Untertitel
- Defekte Vorschaubilder
- Falsche Videolängen
- Veraltete Verknüpfungen
- Fehlende Lernaufgaben
- Unpassende fachliche Zuordnungen

Rechne erst nach erfolgreichem Abgleich aus, wie viele
unterschiedliche Videos tatsächlich verfügbar sind.

Die vorhandenen 112 Praxisfilme und die 864 Academy-Videos
dürfen nicht ungeprüft als 976 einzigartige Inhalte
ausgegeben werden.

## 17. VIDEOS MIT PRAKTISCHEN ÜBUNGEN VERBINDEN

Die vorhandenen Videos sollen zu aktiven Lerneinheiten
weiterentwickelt werden.

Ein Video allein reicht nicht immer aus.

**Ein möglicher Ablauf**

1. Kurzer Einstieg
2. Erklärung des Bauteils
3. Pause an einer entscheidenden Stelle
4. Eigene Entscheidung des Lernenden
5. Praktische Aufgabe
6. Rückmeldung
7. Fortsetzung der Erklärung
8. Anwendung auf eine neue Situation

**Ergänze bei geeigneten Videos**

- Verständnisfragen
- Kleine Zwischenaufgaben
- Interaktive Markierungen außerhalb des Videos
- Passende 3D-Modelle
- Rechenaufgaben
- Fachbegriffserklärungen
- Fehlersuche
- Baustellensituationen
- Abschlussfragen
- Direkte Wiederholung

**Bestehende Videofunktionen erhalten**

- Vollbild
- Lautstärke
- Wiedergabegeschwindigkeit
- Untertitel
- Kapitelwechsel
- Wiedergabefortschritt
- Fortsetzen
- Abgeschlossene Videos
- Gesamtfortschritt

Die Anzeige eines Videos darf keine automatische
fachliche Kompetenz oder Prüfungsleistung erzeugen.

**Unterscheide**

- Angesehen
- Nachvollzogen
- Mit Hilfe beantwortet
- Selbstständig gelöst
- Später erneut bestätigt
- Praktisch ausgeführt

Füge einen persönlichen Bereich für noch nicht
abgeschlossene Videos und passende Folgeübungen hinzu,
ohne die Navigation unnötig zu überladen.

## 18. UPDATE 0.26 – INTELLIGENTER LERNASSISTENT

Entwickle die vorhandene Lernempfehlung zu einem
persönlichen digitalen Ausbilder weiter.

**Die App soll erkennen**

- Welche Themen Schwierigkeiten verursachen
- Welche Fachbegriffe wiederholt falsch verstanden werden
- Welche Rechenfehler sich wiederholen
- Welche Einheiten verwechselt werden
- Welche Arbeitsschritte vertauscht werden
- Welche Aufgaben nur mit Hilfe gelöst werden
- Welche Inhalte nach längerer Zeit vergessen werden
- Welche praktischen Anwendungen unsicher sind
- Welche Themen bereits sicher beherrscht werden

Erstelle eine nachvollziehbare Fehlerklassifikation.

**Beispiele**

- Verständnisfehler
- Rechenfehler
- Einheitenfehler
- Ablesefehler
- Reihenfolgefehler
- Materialfehler
- Geometriefehler
- Anwendungsfehler
- Fachsprachliche Schwierigkeiten

Aus diesen Informationen entstehen persönliche
Empfehlungen.

**Beispiele**

„Du berechnest die Dachfläche richtig, verwechselst aber
häufig Quadratmeter und Hektar.“

„Du erkennst den Rinnenhalter, hast aber Schwierigkeiten
mit der Position des Ablaufstutzens.“

„Du kannst den U-Wert berechnen, benötigst aber noch
Übung beim Zusammenstellen der Wärmewiderstände.“

„Du hast diese Aufgabe mehrfach mit Hilfe gelöst.
Versuche jetzt eine neue Variante ohne Unterstützung.“

Die Lernenden sollen direkt zur passenden Übung gelangen.

Nutze zunächst nachvollziehbare lokale Regeln und
vorhandene Lerninformationen.

Keine externe kostenpflichtige KI-API ohne meine
ausdrückliche Zustimmung.

Keine unnötige Übertragung von Lern- oder Personendaten.

## 19. PERSÖNLICHER LERNFAHRPLAN

**Entwickle einen persönlichen Lernplan nach**

- Ausbildungsjahr
- Schwerpunkt
- Prüfungstermin
- Verfügbaren Lerntagen
- Verfügbarer Lernzeit
- Bisherigem Fortschritt
- Fachlichen Schwierigkeiten
- Wiederholungsbedarf

**Mögliche Tagesziele**

5 Minuten
15 Minuten
30 Minuten
45 Minuten
60 Minuten

**Beispiel einer 30-Minuten-Lernrunde**

5 Minuten Fachbegriffe
10 Minuten praktische 3D-Mission
10 Minuten Fachmathematik
5 Minuten Wiederholung eigener Fehler

Die Zusammensetzung muss sich nach dem tatsächlichen
Lernbedarf richten.

Berücksichtige Berufsschulblöcke, Betriebstage,
Wochenenden und Urlaub als freiwillige Einstellungen.

Versäumte Lerntage dürfen nicht zu unrealistisch großen
Nachholaufgaben führen.

Zeige eine verständliche Wochenübersicht.

Ergänze eine Prüfungsvorbereitung mit zunehmender
Anwendungsorientierung, wenn der Prüfungstermin näher rückt.

## 20. UPDATE 0.27 – GESELLENPRÜFUNG

Die Gesellenprüfungsvorbereitung soll einen der wichtigsten
Bereiche der App darstellen.

Regionale Referenz ist die HWK Dortmund im Schwerpunkt Dachdeckungstechnik.

Recherchiere aktuelle offizielle Vorgaben.

**Überprüfe geeignete Quellen**

- Aktuelle Ausbildungsordnung für Dachdecker
- Handwerkskammer Dortmund
- Zuständige Prüfungsstellen
- Zentralverband des Deutschen Dachdeckerhandwerks
- Zuständige Ausbildungs- und Bildungszentren
- Offizielle rechtliche Veröffentlichungen

**Prüfe insbesondere**

- Prüfungsbereiche
- Schriftliche Prüfungsbestandteile
- Praktische Prüfungsbestandteile
- Prüfungszeiten
- Gewichtungen
- Fachgespräch
- Bestehensregeln
- Sperrfachregelungen, sofern vorhanden
- Zulässige Hilfsmittel
- Schwerpunktabhängige Unterschiede

Dokumentiere Quellen, Abrufdatum und Gültigkeitsbereich.

Ungesicherte Angaben müssen als solche gekennzeichnet
werden.

**Entwickle folgende Trainingsmöglichkeiten**

A. Kurze Prüfungsübungen
B. Prüfungen nach Lernfeld
C. Gemischte Prüfungen
D. Vollständige schriftliche Probeläufe
E. Fachmathematische Prüfungen
F. Technisches Zeichnen
G. Wirtschafts- und Sozialkunde
H. Praktische Prüfungsaufträge
I. Fachgespräch
J. Persönliche Schwachstellenprüfung

Vorhandene Prüfungsversuche erhalten.

**Prüfungsfunktionen**

- Freiwillige oder prüfungsbezogene Zeitvorgaben
- Fragenübersicht
- Aufgaben markieren
- Fragen überspringen
- Zurückgehen
- Sichere Zwischenstände
- Fortsetzung nach Neustart
- Individuelle Zahlenvarianten
- Begründete Teilpunkte
- Selbstbewertung bei freien Zeichnungen
- Musterlösungen nach Abschluss
- Erklärung jedes Fehlers
- Passende Nacharbeitsaufgaben

Keine offiziellen Originalprüfungen ohne die
entsprechenden Nutzungsrechte übernehmen.

Eigene fachlich nachvollziehbare Prüfungsaufgaben erstellen.

## 21. REALISTISCHES FACHGESPRÄCH

Entwickle einen Fachgesprächsbereich, in dem der Lernende
eine praktische Entscheidung erklären muss.

**Beispiele**

- Warum haben Sie dieses Material gewählt?
- Welche Funktion hat diese Schicht?
- Wie stellen Sie die Wasserführung sicher?
- Was passiert bei einer fehlenden Überdeckung?
- Warum muss sich das Metall bewegen können?
- Wie kontrollieren Sie Ihre fertige Arbeit?
- Welche Alternative wäre ebenfalls möglich?
- Welche Schutzmaßnahme ist hier erforderlich?

Die Fragen sollen zusammenhängend sein.

Eine Antwort kann zu einer passenden Folgefrage führen.

**Ermögliche**

- Schriftliche Antworten
- Freiwillige lokale Sprachaufnahme
- Vergleich mit einer Musterantwort
- Fachbegriffscheckliste
- Bewertung anhand transparenter Kriterien
- Selbstreflexion

Sprachaufnahmen ausschließlich nach bewusster Zustimmung
und möglichst lokal speichern.

Keine automatische fachliche Bewertung vortäuschen,
wenn diese technisch oder fachlich nicht zuverlässig ist.

## 22. FACHMATHE UND RECHNER WEITERENTWICKELN

Prüfe sämtliche vorhandenen Rechenbereiche, Formeln,
Aufgabenvarianten und Ergebnisse unabhängig nach.

**Untersuche insbesondere**

- Längen
- Flächen
- Volumen
- Prozentrechnung
- Dreisatz
- Maßstab
- Pythagoras
- Sinus
- Kosinus
- Tangens
- Dachneigung
- Gefälle
- Sparrenlänge
- Grat- und Kehllängen
- Zusammengesetzte Dachflächen
- Lattweiten
- Deckmaße
- Materialbedarf
- Verschnitt
- Dichte
- Materialmasse
- Wärmewiderstände
- U-Wert
- Regenwasserzufluss
- Materialkosten
- Arbeitszeit
- Angebotsgrundlagen

Jede Rechnung soll nachvollziehbar sein.

**Gewünschter Ablauf**

1. Aufgabe verstehen
2. Gegebene Werte erkennen
3. Gesuchte Größe bestimmen
4. Passende Formel auswählen
5. Formel umstellen
6. Einheiten kontrollieren
7. Werte einsetzen
8. Zwischenergebnisse berechnen
9. Endergebnis bestimmen
10. Plausibilität überprüfen

Ergänze interaktive technische Skizzen.

Wenn ich einen Wert verändere, soll sich die zugehörige
Darstellung nachvollziehbar mitverändern.

Einheitenfehler müssen erkannt und konkret erklärt werden.

Keine leeren Eingaben als Null behandeln.

Keine ungültigen Winkel unbemerkt korrigieren.

Keine scheinbar korrekten Ergebnisse bei physikalisch
oder geometrisch unmöglichen Angaben anzeigen.

Intern ungerundet weiterrechnen.

Rundungsvorgaben und erlaubte Toleranzen offenlegen.

Ergänze nach jeder geeigneten Rechnung eine neue
Anwendungsaufgabe.

## 23. DEUTSCH UND BAUSTELLENENGLISCH

Erweitere die sprachlichen Bereiche praxisorientiert.

### DEUTSCH FÜRS HANDWERK

- Arbeitsaufträge verstehen
- Fachbegriffe erklären
- Materiallisten erstellen
- Schadensberichte verfassen
- Berichtsheft unterstützen
- Kundengespräche
- Fachgespräche
- Arbeitsabläufe beschreiben
- Sicherheitsanweisungen verstehen
- Prüfungsfragen richtig lesen
- Angebote und Rechnungen verstehen

### BAUSTELLENENGLISCH

- Werkzeuge
- Materialien
- Dachbauteile
- Maße und Einheiten
- Arbeitsanweisungen
- Sicherheitsbegriffe
- Lieferungen
- Kundengespräche
- Einfache Problemsituationen
- Zusammenarbeit auf der Baustelle

**Ergänze**

- Hörübungen
- Wortzuordnungen
- Bildaufgaben
- Kurze Dialoge
- Übersetzungsaufgaben
- Satzbausteine
- Kleine Rollenspiele
- Fachbegriffswiederholungen

Einfache und verständliche Sprache bevorzugen.

## 24. FACHAUSDRÜCKE UND VERSTÄNDLICHE ERKLÄRUNGEN

Alle wichtigen Fachbegriffe der App sollen mit dem
gemeinsamen Glossar verbunden werden.

**Bei einem Klick auf einen Fachbegriff erscheinen**

1. Einfach erklärt
2. Fachliche Definition
3. Beispiel von der Baustelle
4. Passende Abbildung
5. Passendes 3D-Modell, sofern vorhanden
6. Passendes Lernvideo, sofern vorhanden
7. Kleine Verständnisfrage

**Beispiele**

- Ortgang
- Traufe
- First
- Grat
- Kehle
- Sparren
- Pfette
- Konterlatte
- Traglatte
- Rinnenhalter
- Ablaufstutzen
- Hinterlüftung
- Dampfbremse
- Wärmebrücke
- Überdeckung
- Decklänge
- Deckbreite
- Kontaktkorrosion
- Kapillarwirkung

Begriffe sollen beim Lesen direkt erreichbar sein.

Beim Öffnen einer Erklärung dürfen keine vorherigen
Eingaben verloren gehen.

Ergänze eine persönliche Sammlung schwieriger Begriffe.

## 25. UPDATE 0.28 – PRAKTISCHES HANDWERK UND ECHTE AUFNAHMEN

**Erweitere die vorhandenen Werkstattpfade für**

- Falzziegel
- Biberschwanz
- Schiefer
- Metall
- Abdichtung
- Flüssigkunststoff
- Fassade
- Wärmedämmung
- Entwässerung
- Reparatur

**Jeder Werkstattpfad soll enthalten**

- Lernziel
- Fachliche Erklärung
- Materialliste
- Werkzeugliste
- Arbeitsschritte
- Technische Zeichnung
- Interaktive Übung
- Typische Fehler
- Kontrollkriterien
- Praxisauftrag
- Selbstbewertung
- Ausbilderrückmeldung

Echte Handwerksaufnahmen sind für die spätere Entwicklung
vorgesehen.

Wir möchten dafür zuerst bei Schule, Ausbildungsbetrieb
oder Verlag nach geeigneten Aufnahmen fragen.

Erstelle eine strukturierte Aufnahmeliste.

**Für jede benötigte Aufnahme**

- Thema
- Lernfeld
- Lernziel
- Benötigtes Material
- Benötigte Fachperson
- Kameraperspektive
- Erforderliche Nahaufnahme
- Gewünschter Arbeitsvorgang
- Kontrollpunkt
- Sicherheitsaspekt
- Benötigte Nutzungsrechte

Keine eigenständige Kontaktaufnahme.

Keine fremden Videos ohne ausreichende Rechte verwenden.

## 26. UPDATE 0.29 – PROFESSIONELLES APP-DESIGN

Überarbeite die gemeinsame Benutzeroberfläche.

Die App soll hochwertig, modern, ruhig, motivierend und
zum Dachdeckerhandwerk passend wirken.

Die bestehende Identität bleibt erhalten.

**Gewünschte gestalterische Richtung**

- Dunkelblaue und petrolfarbene Grundfarben
- Helle, warme Arbeitsflächen
- Dezente Akzentfarben
- Hochwertige Dachillustrationen
- Einheitliche Symbole
- Klare Typografie
- Verständliche Abstände
- Größere anklickbare Flächen
- Dezente Animationen
- Einheitliche Karten
- Gute Lesbarkeit
- Dark Mode
- Professionelle Mac-Oberfläche

Die App darf nicht überladen wirken.

**Jede Seite benötigt**

- Eine verständliche Überschrift
- Eine eindeutige Hauptaktion
- Eine kurze Erklärung
- Einen erkennbaren Fortschritt
- Einen sinnvollen nächsten Schritt

### ÜBERSICHT

**Zeige bevorzugt**

- Weiterlernen
- Persönliches Tagesziel
- Aktuelle Empfehlung
- Letzte Tätigkeit
- Nächste Wiederholung
- Kompakten Lernfortschritt
- Prüfungstermin
- Wochenübersicht

Weitere Informationen aufklappbar anbieten.

### NAVIGATION

Die vorhandenen 16 Bereiche bleiben grundsätzlich erhalten.

Die Menügruppen sollen übersichtlich und einklappbar sein.

**Ergänze**

- Favoriten
- Zuletzt verwendet
- Globale Suche
- Direkte Navigation zum Lernziel
- Sinnvolle Zurücknavigation
- Eine kompakte Anzeige der aktiven Aufgabe

Vermeide mehrere gleichwertige große Hauptschaltflächen,
wenn eine klare nächste Handlung genügt.

## 27. GEMEINSAME SUCHE UND THEMENVERKNÜPFUNG

Die Suchfunktion soll sämtliche geeigneten Bereiche
der App durchsuchen.

**Beispielsuche**

Flüssigkunststoff

**Passende Ergebnisse sollen gruppiert erscheinen**

- Kurze Erklärung
- Fachbegriffe
- Lernfelder
- Kapitel
- Lerneinheiten
- Praxisfilme
- Lernvideos
- 3D-Modelle
- Lernspiele
- Baustellenprojekte
- Bildtraining
- Rechenaufgaben
- Prüfungsfragen

**Berücksichtige**

- Rechtschreibfehler
- Synonyme
- Umlaute
- Fachsprachliche Abkürzungen
- Alternative Schreibweisen
- Zusammengesetzte Wörter

Der Lernende soll von einem Thema unmittelbar zu einer
passenden Anwendung gelangen.

Die Suchergebnisse dürfen keine fachlich unpassenden
Verknüpfungen erzeugen.

## 28. UPDATE 0.30 – FACHLICHE UND INHALTLICHE PRÜFUNG

Untersuche systematisch alle vorhandenen Lerninhalte.

**Prüfe insbesondere**

- Falsche Aussagen
- Widersprüchliche Erklärungen
- Unvollständige Definitionen
- Unverständliche Formulierungen
- Fehlerhafte Rechenwege
- Falsche Einheiten
- Unpassende Rundungen
- Unklare Aufgabenstellungen
- Doppelte Aufgaben
- Falsche Musterlösungen
- Fehlerhafte Zeichnungen
- Unpassende Videoinhalte
- Veraltete Regelwerke
- Fehlende Sicherheitsinformationen
- Fehlende Quellenangaben

Erstelle ein fachliches Prüfregister.

**Für jeden geprüften Inhalt**

- ID
- Lernfeld
- Inhaltstyp
- Quelle
- Quellenstand
- Prüfstatus
- Festgestelltes Problem
- Empfohlene Korrektur
- Durchgeführte Korrektur
- Offene fachliche Freigabe

**Unterscheide zwischen**

- Technisch geprüft
- Rechnerisch geprüft
- Mit einer nachvollziehbaren Quelle abgeglichen
- Fachlich durch eine qualifizierte Person freigegeben

Eine KI-Prüfung ersetzt keine tatsächliche fachliche
Freigabe.

Sicherheitsrelevante Inhalte besonders sorgfältig behandeln.

## 29. UPDATE 0.31 – TECHNISCHE STABILITÄT

Optimiere die gesamte App technisch.

**Untersuche**

- Startgeschwindigkeit
- Ladezeiten
- Größe der JavaScript-Pakete
- Arbeitsspeicher
- Speicherverbrauch der 3D-Szenen
- Unnötige Renderzyklen
- Videowiedergabe
- Große Mediendateien
- Offline-Pakete
- Service Worker
- IndexedDB
- Sicherungen
- Datenmigrationen
- Updateverfahren

**Technische Anforderungen**

- Nur benötigte Modelle laden.
- Nur benötigte Videos laden.
- Verdeckte 3D-Szenen anhalten.
- Nicht mehr verwendete Ressourcen freigeben.
- Unnötige Hintergrundanimationen beenden.
- Mehrfach gestartete Timer verhindern.
- Unterbrochene Downloads korrekt behandeln.
- Alte funktionierende Medienpakete erhalten,
  bis eine neue Fassung vollständig geprüft wurde.

**Prüfe folgende Fehlerfälle**

- App wird während einer Aufgabe geschlossen.
- App wird während eines Videos geschlossen.
- App wird während einer Prüfung geschlossen.
- Internetverbindung fällt aus.
- Speicherplatz reicht nicht aus.
- Mediendatei fehlt.
- ZIP-Sicherung ist beschädigt.
- Zwei Fenster bearbeiten dieselbe Aufgabe.
- Update wird unterbrochen.
- Alte Sicherung wird importiert.

Die App muss verständliche Fehlermeldungen anzeigen
und möglichst sichere Wiederherstellungswege anbieten.

## 30. UPDATE 0.32 – GESCHLOSSENE ERPROBUNG

**Bereite eine geschlossene Testversion für**

- Mich selbst
- Andere Dachdecker-Auszubildende
- Lehrkräfte
- Ausbilder
- Fachkundige Prüfer
- Spätere Verlagsgespräche

Erstelle einen Testleitfaden für Lernende mit
unterschiedlichen Vorkenntnissen.

**Prüfe unter anderem**

- Finden Lernende innerhalb kurzer Zeit ein Thema?
- Verstehen sie die Aufgabenstellung?
- Können sie eine Mission ohne Hilfe beginnen?
- Verstehen sie die Fachbegriffe?
- Können sie eine 3D-Szene bedienen?
- Können sie einen Fehler selbstständig erkennen?
- Wissen sie nach einer falschen Antwort warum?
- Können sie ihr Wissen auf eine andere Aufgabe übertragen?
- Bleiben sie motiviert?
- Welche Teile werden übersprungen?
- Wo entstehen Frustration und Unsicherheit?

Erstelle einen freiwilligen Rückmeldebogen.

Dokumentiere echte Rückmeldungen getrennt von
technischen Simulationen.

Keine erfundenen Nutzerbewertungen.

Keine erfundenen Testergebnisse.

## 31. VERSION 1.0 – SCHULE UND VERLAG

Erst nach ausreichender Erprobung und fachlicher
Klärung folgt die Vorbereitung der professionellen
Vorstellung.

**Bereite dann vor**

- Professionelle Produktbeschreibung
- Pädagogisches Gesamtkonzept
- Funktionsübersicht
- Übersicht der Lernfelder
- Übersicht der Spielmechaniken
- Übersicht der Lernvideos
- Demonstrationsversion
- Präsentation für Lehrkräfte
- Präsentation für einen Fachbuchverlag
- Demonstrationsablauf für ein persönliches Gespräch
- Vergleich mit bestehenden Lernangeboten
- Dokumentation der Nutzungsrechte
- Datenschutzkonzept
- Konzept einer möglichen Zusammenarbeit
- Professionelles Anschreiben an die Schule
- Professionelles Anschreiben an den Verlag

Noch keine Nachrichten versenden.

Noch keine öffentliche Website veröffentlichen.

Noch keine öffentliche App-Veröffentlichung.

Apple-Signierung, Benutzerkonten, Cloud-Synchronisierung
der Lernstände, Meisterprüfung und eine dauerhafte
öffentliche Website folgen später nach gesonderter
Entscheidung.

## 32. DATENSICHERUNG UND GITHUB – VERBINDLICHE REGELN

Wir haben bereits mehrere Tage für die Wiederherstellung
eines nicht vollständig gesicherten Entwicklungsstands
verloren.

Das soll möglichst nicht wieder passieren.

**Vor jedem größeren Entwicklungsschritt**

- Aktuellen Stand prüfen
- Unvollständige Änderungen erkennen
- Sicherungspunkt anlegen
- Bestehende Lernstände schützen

**Nach jedem abgeschlossenen Entwicklungsabschnitt**

- Neue Dateien erfassen
- Geänderte Dateien erfassen
- Automatische Prüfungen ausführen
- Nachvollziehbaren Git-Commit erstellen
- Auf den vorgesehenen Entwicklungszweig sichern
- Erfolgreiche Remote-Sicherung überprüfen
- Projektstatus aktualisieren
- Änderungsprotokoll aktualisieren
- Nächste offene Aufgabe dokumentieren

Vor einer Sicherung berücksichtigen, dass das Repository
zuletzt öffentlich sichtbar war.

Kontrolliere insbesondere vorhandene Buchausschnitte,
private Angaben und nicht freigegebene Materialien.

Keine zusätzlichen geschützten oder privaten Materialien
öffentlich hochladen.

Prüfe mit mir die Umstellung auf ein privates Repository,
bevor weitere sensible Inhalte gesichert werden.

Erstelle keine kostenpflichtigen Speicherlösungen ohne
meine ausdrückliche Zustimmung.

Speichere große private Medien separat.

Prüfe regelmäßig, ob eine vollständige Wiederherstellung
aus den gesicherten Quellen tatsächlich möglich ist.

Ein lokaler Commit allein gilt nicht als bestätigte
externe Sicherung.

## 33. DAUERHAFTES PROJEKTGEDÄCHTNIS

**Halte mindestens folgende Dateien aktuell**

- AGENTS.md
- PROJEKTSTATUS.md
- ENTWICKLUNGSPLAN.md
- CHANGELOG.md
- WIEDERHERSTELLUNG.md
- MEDIENREGISTER.md

**Ergänze zusätzlich geeignete Dokumentationen für**

- Lernfeldbezogene Entwicklungsziele
- Technische Architektur
- Testabdeckung
- Fachliche Freigaben
- Offene Fehler
- Offene Medienübertragungen
- Designentscheidungen
- Speicherformate
- Release-Checklisten
- Ergebnisse tatsächlicher Nutzertests

Speichere diesen gesamten Entwicklungsauftrag
in strukturierter Form dauerhaft im Repository.

**Zukünftige Chats sollen nachvollziehen können**

- Wer ich bin, soweit für das Projekt erforderlich
- Was die App leisten soll
- Welche Version aktuell ist
- Welche Funktionen fertig sind
- Welche Funktionen nur teilweise fertig sind
- Welche Entscheidungen bereits getroffen wurden
- Welche Dateien fehlen
- Welche Aufgaben als Nächstes anstehen
- Wo die Sicherungen liegen

Vermeide dabei unnötige personenbezogene Angaben in
öffentlich sichtbaren Dateien.

## 34. VERBINDLICHE ABNAHMEKRITERIEN

Eine Funktion gilt erst dann als vollständig umgesetzt,
wenn die dafür relevanten Prüfungen bestanden wurden.

### TECHNISCHE PRÜFUNGEN

- Bestehende Tests
- Neue Regressionstests
- TypeScript
- Lint
- Produktionsbuild
- Statischer Export
- Offline-Nutzung
- Speicherwiederherstellung
- Datenmigration
- Versionswechsel

### VISUELLE PRÜFUNGEN

- Desktop
- Schmale Smartphone-Ansicht
- Tablet-Ansicht
- 390 Pixel
- 760 Pixel
- 1280 Pixel
- Große Bildschirmauflösung
- Hellmodus
- Dunkelmodus
- 130 Prozent Schriftgröße
- Reduzierte Bewegung

### INTERAKTIONSPRÜFUNGEN

- Maus
- Trackpad
- Touch
- Tastatur
- Wiederholtes Starten
- Pause und Fortsetzen
- Richtige Eingaben
- Falsche Eingaben
- Mehrere Fehler gleichzeitig
- Wechsel der Begleitung
- Neustart der App
- Navigation zu anderen Bereichen

3D-PRÜFUNGEN

- Keine schwebenden Bauteile
- Keine verschwindenden Werkstücke
- Keine unbeabsichtigten Kollisionen
- Keine verdeckten Anschlussmarken
- Keine falschen Wasserwege
- Keine Kamerasprünge
- Keine stehen bleibenden Animationen
- Keine falschen automatischen Lösungen
- Übereinstimmung von Eingabe, Modell und Auswertung

### PÄDAGOGISCHE PRÜFUNGEN

- Eindeutiges Lernziel
- Verständliche Ausgangsdaten
- Keine vorweggenommene Lösung
- Aktive Handlung
- Nachvollziehbare Rückmeldung
- Möglichkeit zur Verbesserung
- Transferaufgabe
- Wiederholungsmöglichkeit
- Zusammenhang mit dem Lernstoff

Echte Tests auf einem MacBook und iPhone ausdrücklich
von simulierten Browserprüfungen unterscheiden.

## 35. ARBEITSWEISE UND RESSOURCEN

Ich bin Dachdecker-Auszubildender und kein professioneller
Softwareentwickler.

Kommuniziere mit mir auf einfachem, verständlichem Deutsch.

Arbeite eigenständig und zielgerichtet.

Verwende, wenn sinnvoll, spezialisierte Unteragenten
für voneinander unabhängige Aufgaben, beispielsweise

- 3D-Grafik und Animation
- Spielmechanik
- Pädagogik
- Fachmathematik
- Prüfungsvorbereitung
- Qualitätssicherung
- Datensicherheit
- Benutzeroberfläche

Vermeide unnötige Mehrfacharbeit und unnötigen
Verbrauch meines Wochenlimits.

Arbeite in überschaubaren, überprüfbaren Etappen.

Nutze vorhandene Komponenten weiter.

Kein vollständiges Neuschreiben der App ohne
nachweisbaren technischen Grund.

Erstelle keine neue separate Lern-App.

Keine kostenpflichtigen KI-Videogeneratoren.

Keine kostenpflichtigen Dienste.

Keine externen Veröffentlichungen ohne Zustimmung.

Keine Löschung bestehender Originaldateien.

Wenn ich „weiter“ schreibe, arbeite am nächsten
offenen Entwicklungsschritt weiter.

Wenn eine Aufgabe abgeschlossen ist, überprüfe sie,
sichere den Stand und beginne anschließend mit dem
nächsten sinnvollen Teil des genehmigten Auftrags.

Bei tatsächlichen Blockaden dokumentiere präzise,
was bereits erledigt wurde und was noch fehlt.

## 36. MEINE ERWARTUNG AN DEINE STATUSBERICHTE

Nach jedem größeren Entwicklungsabschnitt möchte ich
eine verständliche Übersicht mit folgenden Angaben

1. Was wurde tatsächlich programmiert?

2. Welche Funktionen wurden sichtbar verbessert?

3. Welche Funktionen wurden neu hinzugefügt?

4. Welche Fehler wurden behoben?

5. Welche Lernfelder wurden bearbeitet?

6. Wie viele zusätzliche Aufgaben oder Simulationen
   wurden vollständig fertiggestellt?

7. Welche Tests wurden tatsächlich durchgeführt?

8. Welche Tests müssen noch durchgeführt werden?

9. Was wurde auf GitHub gesichert?

10. Wie lautet die bestätigte Commit-ID?

11. Welche Medien sind dauerhaft gesichert?

12. Welche Funktionen fehlen weiterhin?

13. Was ist der nächste konkrete Entwicklungsschritt?

Zeige mir bei visuellen Veränderungen nach Möglichkeit
echte Screenshots oder kurze Aufnahmen der laufenden App.

Ich möchte sehen, wie die Funktion tatsächlich aussieht.

Eine Beschreibung allein reicht bei grafischen
Verbesserungen nicht aus.

## 37. KONKRETE REIHENFOLGE AB JETZT

Die grundsätzliche Entwicklungsrichtung ist genehmigt.

**Arbeite in folgender Reihenfolge**

### SCHRITT 1

Überprüfe die vorhandene Sicherung von 0.24.0-dev.1,
den aktuellen GitHub-Stand und die Sichtbarkeit des
Repositorys.

### SCHRITT 2

Übernimm diesen vollständigen Entwicklungsauftrag in
die dauerhafte Projektdokumentation.

### SCHRITT 3

Prüfe die dauerhafte Sicherung der 864 Academy-Videos
und bereite den vollständigen Medienabgleich vor.

Falls die externen Archive zunächst nicht zugänglich
sind, arbeite parallel an den davon unabhängigen
Verbesserungen weiter.

### SCHRITT 4

Vervollständige die LF7-Werkstatt mit tatsächlich
greifbaren Bauteilen, freier Montage, Werkstückübernahme,
realistischen Bewegungen und Fehlerdiagnose.

### SCHRITT 5

Prüfe LF7 ausführlich anhand richtiger und falscher
Eingaben und wiederholter Durchläufe.

Zeige mir die tatsächliche visuelle Qualität.

### SCHRITT 6

Übertrage den geprüften Qualitätsstandard schrittweise
auf alle übrigen Lernfelder mit eigenen Szenen und
eigenen handwerklichen Aufgaben.

### SCHRITT 7

Bearbeite die vollständige Abdeckungsmatrix aller
402 Lerneinheiten.

Verknüpfe vorhandene Videos, Lernspiele, Zeichnungen,
3D-Modelle und Praxisaufgaben zielgerichtet.

### SCHRITT 8

Entwickle den persönlichen Lernassistenten und die
individuelle Fehlerdiagnose.

### SCHRITT 9

Vervollständige die Gesellenprüfungsvorbereitung
einschließlich Fachgespräch und praktischer Aufträge.

### SCHRITT 10

Erweitere das handwerkliche Training.

### SCHRITT 11

Überarbeite die gemeinsame Benutzeroberfläche und
das professionelle Design.

### SCHRITT 12

Prüfe sämtliche Inhalte, Rechner und technischen
Funktionen.

### SCHRITT 13

Bereite die geschlossene Mac-Testversion für
Auszubildende, Schule und Verlag vor.

### SCHRITT 14

Bereite nach erfolgreicher Erprobung und Rechteklärung
die professionelle Vorstellung der Dachdecker Academy vor.

## 38. ABSCHLIESSENDER ARBEITSAUFTRAG

Ich möchte, dass diese App langfristig zu einer der
besten digitalen Lernplattformen für das Dachdeckerhandwerk
in Deutschland werden kann.

**Das bedeutet für mich**

Verständliche Erklärungen.
Professionelle Gestaltung.
Hochwertige Animationen.
Echte praktische Interaktion.
Fachlich nachvollziehbare Inhalte.
Motivierende Lernaufgaben.
Realistische Prüfungsvorbereitung.
Zuverlässige Speicherung.
Individuelle Unterstützung.
Eine sichere und gepflegte technische Grundlage.

Ich möchte später mit Selbstvertrauen zur
Dachdeckerschule und zu einem Fachbuchverlag gehen können.

Die App soll zeigen, dass sie Auszubildenden tatsächlich
beim Lernen und beim technischen Verständnis hilft.

Bitte beginne jetzt mit der Umsetzung der noch offenen
Aufgaben ab dem tatsächlichen Entwicklungsstand.

Die Planung ist grundsätzlich genehmigt.

Bestehende Ergebnisse zuerst überprüfen.
Funktionierende Bestandteile erhalten.
Fehlende Bestandteile ergänzen.
Schwache Bestandteile grundlegend verbessern.
Jeden abgeschlossenen Stand dauerhaft sichern.

Qualität hat Vorrang vor Geschwindigkeit.

Beginne mit Schritt 1 und arbeite anschließend
systematisch weiter.
