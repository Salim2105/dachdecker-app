# Dachdecker Academy · Was jedes Lernfeld für die Werkstatt braucht

Den aktuellen Stand zeigt die [Abdeckung von 0.24.0-dev.1](abdeckung-0.24.md).

**Ausgangsstand 0.23.0.** Die Bestandsaufnahme umfasst 402 Lerneinheiten in 99 Kapiteln. Die folgenden Aufgaben und Kameraeinstellungen sind Vorschläge für den Ausbau. Jede Zeile benennt einen geeigneten Einstieg. Die übrigen Einheiten bleiben Teil des Lernwegs.

## Bestand und Lücken

| Bereich | Kapitel | Einheiten mit Aktivität | Spiele | Animierte Werkplätze |
|---|---:|---:|---:|---:|
| LF 1 bis 17 einschließlich 13a und 13b | 86 | 347 | 22 | 18 |
| Drei Anhänge und WiSo | 13 | 55 | 0 | 0 |
| Zusammen | 99 | 402 | 22 | 18 |

- Der Spielpfad der 18 Lernfelder umfasst 151 Baustellenfälle, 109 Zuordnungen, 64 Reihenfolgen und 23 Aufgaben mit Skizzenfehlern. In den Anhängen und WiSo gibt es weitere 18 Fälle, 26 Zuordnungen und elf Reihenfolgen. Einheiten mit Fragen und frei bedienbare 3D-Aufgaben sind getrennt zu zählen.
- Die 18 animierten Werkplätze in `public/spielwerkstatt` stellen die Übungen mit SVG dar. Daneben hat LF 1 fünf aktive Lernspiele, jedes weitere berufliche Lernfeld eines. Diese 22 Spiele enthalten insgesamt 66 Aufträge und 132 Varianten. Die Dacherkundung mit 34 Themen und die 218 GLB-Dateien unter `public` sind ein eigener Bestand.
- Die sechs Bauprojekte behandeln Ziegeldach, Flachdach, Sanierung, Schiefer an einer Durchdringung, Metall und Fassade mit Fenster. Diese Fälle eignen sich für den Wechsel vom einzelnen Handgriff zum Gesamtauftrag.
- Von 402 Einheiten hatten in Version 0.23.0 **24 einen direkten Praxisfilmverweis** über `themenAngeboteFuer`. In LF 2 waren es elf, in LF 7 sechs und in LF 8 sieben. Direkte 3D-Verweise gab es bei 22 Einheiten, Handwerksverweise bei zehn. Die Gruppen überschneiden sich. Die gesonderten privaten Filmkataloge sind in dieser Auswertung nicht enthalten.
- Die 115 MP4-Dateien im Praxisfilmordner entsprechen 112 aktiven Kontexten und drei früheren Fassungen. Die zusätzlichen externen Videos lassen sich erst mit den jeweiligen Katalogen und Dateien einzeln zuordnen und prüfen.

## Wo das Curriculum weiter reicht als die ersten Vorschläge

LF 6 umfasst auch Dämmung, Feuchte und Metalle. LF 8 braucht neben Luftdichtheit die Deckmaße und die Dachgeometrie. Bei LF 9 kommen Faserzement und Schindeln hinzu. LF 13a behandelt auch Kehlen und Gauben. LF 14 reicht von Türanschlüssen bis zum abgedichteten Keller. In LF 16 gehören Blitzschutz und die Abgrenzung elektrischer Arbeiten zwingend dazu. Eine einzelne Vorzeigeszene würde in diesen Bereichen jeweils wesentliche Ziele auslassen.

## Vom Kapitel zur praktischen Aufgabe

Die Spalte **Umfang** nennt jeweils die Zahl der Kapitel und Einheiten. Die kurze Kennung hinter dem Kapitel bezeichnet eine konkrete Einheit im Kurs. Angaben wie `s03` beziehen sich auf das Dachdetail in `content/praxisvideos-inhalte.json`. Vor einer Verknüpfung müssen Dachform, Deckung und Lernziel zusammenpassen. **Neue Aufnahme** kennzeichnet einen Motivbedarf. Zuerst ist zu prüfen, ob der private Bestand das Motiv bereits enthält.

### Erstes Ausbildungsjahr

| LF und Umfang | Kapitel und Einheit | Handlung, sichtbare Folge und Gegenprobe | Film und Perspektive |
|---|---|---|---|
| 1 · 4 / 13 | Baustellenbetrieb sicher vorbereiten · `lf01-l10-e01` | Im Lageplan Lagerplatz verschieben und die Laufkatze einstellen. Eine gesperrte Fahrspur oder ein fehlender Tabellenwert stoppt den Transport. Bei verändertem Standort Ausladung neu messen und Entscheidung mit der Schultabelle begründen. | Neue Aufnahme aus der Vogelperspektive mit eingeblendeter Maßlinie. Anschließend Lastdiagramm lesen. |
| 2 · 6 / 24 | Regensicherheit und Windsog · `lf02-l07-e01` | Deckung an der Traufe anheben und die zweite wasserführende Ebene anschließen. Bei falschem Ende läuft Wasser hinter die Traufe. Wasserweg an einer zweiten Dachform vorhersagen und überprüfen. | Detail `s02` im Traufenschnitt, vorher `g01` zur Lage der Schichten. |
| 3 · 4 / 16 | Verband, Arbeitsablauf und Projekt · `lf03-l03-e01` | Mauerecken vorlegen und die nächste Lage an der Schnur schließen. Übereinanderliegende Stoßfugen bleiben im Schnitt sichtbar. Für eine andere Öffnung Steinformat und Fugenmaß zusammenrechnen. | Neue Aufnahme entlang der Richtschnur. Wechsel zur Draufsicht auf zwei aufeinanderfolgende Schichten. |
| 4 · 5 / 19 | Bewehrung nach Plan einbauen · `lf04-l11-e01` | Abstandhalter und Bewehrung nach Plan setzen. Der Schnitt zeigt die kleinste Betondeckung zum äußersten Stahl. Vor dem simulierten Betonieren am geänderten Randdetail nachmessen. | Neue Aufnahme mit Maßstab an der Schalung und Nahaufnahme des Abstandhalters. |
| 5 · 6 / 22 | Wände und Holzbedarf · `lf05-l22-e01` | Aus der Holzliste Teile auf ein Brett übertragen. Schnittfuge und unbrauchbare Stellen belegen Platz, das letzte Teil kann zu kurz ausfallen. Andere Schnittfolge mit gleichem Bedarf auf Restlänge prüfen. | Neue Aufnahme senkrecht über dem Holz mit Anriss, Schnittseite und verbleibendem Reststück. |
| 6 · 3 / 14 | Putz aufbauen und ausführen · `lf06-l06-e01` | Untergrund untersuchen und Vorbehandlung nach Aufgabenblatt wählen. Am Probestück zeigt sich, wo eine ungeeignete Schicht nicht haftet. Bei geändertem Untergrund Standzeit und Materialbedarf erneut bestimmen. | Neue Aufnahme im Streiflicht. Für die eigene Einheit zur Dämmwirkung am Dach zusätzlich `g03`. |

### Zweites Ausbildungsjahr

| LF und Umfang | Kapitel und Einheit | Handlung, sichtbare Folge und Gegenprobe | Film und Perspektive |
|---|---|---|---|
| 7 · 6 / 18 | Regenmenge und Bemessung · `lf07-k03-e03` | Fläche vermessen, Zufluss rechnen, Halter setzen, Gefälle bestimmen, Rinne einsetzen, Stutzen wählen, Fallrohr anschließen und Regenprobe starten. Rückstau am Engpass und freier Austritt an einem offenen Anschluss brauchen unterschiedliche Bilder. Mit neuer Regenspende die verfügbare Leistung nochmals vergleichen. | `s03` nahe am Halter und Stutzen, `g06` für den ganzen Weg. Für das Flachdach separat `f03` und `f04`. |
| 8 · 5 / 22 | Dachgeometrie und Einteilung · `lf08-l13-e01` | Eine Messreihe am gelieferten Ziegel zusammenschieben und auseinanderziehen. Aus beiden Maßen den Bereich bestimmen. Unpassende Reihen laufen am First aus dem Plan. Neue Sparrenlänge mit anderer Reihenanzahl erproben. | Neue Aufnahme der Messreihe. Danach zur Verlegung den passenden Film für Falzziegel oder Biber wählen. |
| 9 · 5 / 21 | Schiefer bearbeiten und Gebinde führen · `lf09-l18-e01` | Schnur über die Dachfläche führen. Mindest- und Höchststeigung aus dem vorgegebenen Decksystem begrenzen den Bereich. Beim Wechsel der Dachneigung die beiden Grenzen neu ablesen und den Verlauf korrigieren. | Neue Aufnahme vom Fuß zum Grat mit Blick entlang der Schnur und Nahaufnahme der Lochung. |
| 10 · 5 / 20 | Kunststoff, Flüssigabdichtung und Hilfsschichten · `lf10-l11-e01` | Vlies an einer Ecke zuschneiden, einlegen und einarbeiten. Der Schnitt macht eine Falte oder unvollständige Einbettung sichtbar. Für den Rohranschluss Verbrauch und Bedingungen des gewählten Systems erneut prüfen. | Neue Aufnahme einer Innenecke von schräg oben. `f02` nur für den weiteren Auftrag zur Gefälleplanung. |
| 11 · 5 / 22 | Aufbau, Luftweg und Wärmeschutz · `lf11-l02-e01` | Die Bekleidung öffnen und Zu- und Abluft an der Unterkonstruktion verfolgen. Ein Hindernis unterbricht die markierte Strömung. Bei einem Fenster den Weg unter Beachtung vorgegebener Brandsperren neu planen. | Neue Aufnahme mit abnehmbarer Platte und Schnitt durch die Öffnung. Danach das Fassadenprojekt bearbeiten. |

### Drittes Ausbildungsjahr

| LF und Umfang | Kapitel und Einheit | Handlung, sichtbare Folge und Gegenprobe | Film und Perspektive |
|---|---|---|---|
| 12 · 5 / 22 | Metalle, Deckprinzipien und Befestigung · `lf12-l02-e01` | Fest- und Schiebehafte auf einer Schar verteilen. Beim Temperaturwechsel zeigt die Endmarke, wo die Bewegung blockiert. Freien Weg mit der berechneten Längenänderung einer längeren Schar vergleichen. | Neue Aufnahme des geöffneten Falzes mit feststehender Skala und beweglichem Haft. |
| 13a · 6 / 24 | Durchdringungen und Gauben anschließen · `lf13a-l03-e01` | Am Schornstein die Anschlussteile in beiden Ebenen ordnen. In der Regenprobe wird die erste Stelle einer Hinterläufigkeit sichtbar. Bei verändertem Zufluss den Weg über die Seiten bis zur unteren Deckung erklären. | `s08` von allen vier Seiten. Für den Wechsel zur Kehle `s06`, für die Gaube `s10`. |
| 13b · 4 / 17 | Unterkonstruktion und Deckungsbeginn · `lf13b-l15-e01` | Kneep und Streuschicht am Traufmodell anordnen. Eine Richtlatte zeigt die Abweichung am ersten Bund. Nach Wechsel des Bundes Auflage und Verlauf erneut prüfen und die nächste Lage ausrichten. | Neue Aufnahme im Profil über die Traufkante und Makrobild des Bundes. |
| 14 · 4 / 19 | Anschlussdetails sicher verstehen · `lf14-l01-e01` | Belagsaufbau verändern und die Bezugsebene am Türanschluss selbst setzen. Eine falsche Bezugslinie lässt das Maß nur scheinbar genügen. Nach Belagswechsel die verbleibende Anschlusshöhe nach Aufgabenblatt neu bestimmen. | `f07` im Türschnitt. Für Entwässerung `f03` und `f04`, für Keller und Sockel eigenes Schnittmodell vorsehen. |
| 15 · 4 / 16 | Fassadenanschlüsse und Darstellung · `lf15-l03-e01` | Fensterbank, Laibungen und Sturz gemeinsam montieren. Schlagregen macht einen offenen seitlichen Übergang sichtbar. Nach Änderung der Öffnungsbreite Zuschnitt und Randlängen neu aufnehmen. | Neue Aufnahme von unten zum Sturz und schräg auf den seitlichen Abschluss. Das Dachflächenfenster ist ein anderer Anschluss. |
| 16 · 4 / 17 | Energie und elektrische Sicherheit · `lf16-l02-e01` | Tragpunkte unter der Deckung finden und Dachhaken nach Plan zuordnen. Druck auf dem Ziegel bleibt im Schnitt sichtbar. Beim Wechsel zur Elektroarbeit anhalten und Zuständigkeit erklären. Blitzschutz anschließend am eigenen Plan verfolgen. | `a01` am tragenden Anschluss und `a04` für den Ableitweg. Keine Anleitung zum elektrischen Anschluss. |
| 17 · 5 / 21 | Sicherung, Pflege und örtliche Reparatur · `lf17-l07-e01` | Von der sichtbaren Feuchtestelle aus Prüfstellen wählen. Der Schnitt trennt Eintrittsstelle und sichtbaren Schaden. Nach lokaler Reparatur dieselbe Belastung wiederholen und die Befunde vergleichen. | Neue Aufnahme derselben Stelle vor und nach der Reparatur. Je nach Ursache `s09` oder `f08` zur Detailkontrolle. |

### Anhänge und WiSo

| Bereich und Umfang | Kapitel und Einheit | Geeignete Aufgabe und Rückmeldung | Film und Perspektive |
|---|---|---|---|
| A1 · 3 / 15 | Rückbau, Schadstoffe und getrennte Sammlung · `anhang1-l14-e01` | Beim Rundgang eine ungeklärte Platte markieren, die Arbeit stoppen und Klärung veranlassen. Erst mit freigegebenen Materialien Container und Entsorgungswege planen. Einen zweiten Fall mit anderer Abfallmenge rechnen. | Neue Aufnahme einer sicheren Mustersituation. Keine Bearbeitung von Verdachtsmaterial. |
| A2 · 4 / 20 | Dachaufbauten, Feuchte und Luftdichtheit · `anhang2-l20-e01` | Im Schnitt zwischen Diffusion und Luftströmung wechseln. Eine Fuge verändert die Luftströmung. Erst die Leckage schließen, dann den Unterschied zu einer anderen Schicht mit anderem sd-Wert erklären. | `g04` am Anschluss und `g03` zum Vergleich von Sparren und Gefach. |
| A3 · 3 / 14 | Korrosionsursachen erkennen und vorbeugen · `anhang3-l05-e01` | Werkstoffe am Dach und an der Rinne tauschen. Kontaktstelle und indirekten Wasserweg getrennt markieren. Eine weitere Materialpaarung mit den vorgegebenen Werkstoffdaten beurteilen. | `g06` als räumliche Orientierung. Neue Nahaufnahme einer geeigneten Vergleichsprobe mit Erklärung der Ursache. |
| WiSo · 3 / 6 | Betrieb verstehen und den weiteren Weg planen · `wiso-l05-e01` | In einem Abnahmegespräch Vertrag, Protokoll und Mangel zeitlich zuordnen. Eine falsche Fristannahme springt zur betreffenden Belegstelle. Im zweiten Auftrag die Entscheidung mit dem geänderten Protokoll begründen. | Neue kurze Gesprächsszene mit Untertiteln, Pause und Auswahl der Rückfrage. Ein lesbarer Zeitstrahl ist hier sinnvoller als ein 3D-Modell. |

## Für alle Filmzugänge

- Kurse, Fachmathe, Deutsch, Englisch, Zeichnen und Prüfung sollen nach einem Film direkt zur passenden Aufgabe und zum bisherigen Eingabestand zurückführen. In Sprachen eignen sich Hörbeispiele mit Transkript, in Mathe veränderbare Maße und im Zeichnen die schrittweise Konstruktion.
- In Bildtraining, Werkstatt, Projekten, Dacherkundung, Praxisfällen, Rechner und Zeichnen die vorhandenen Filmpaare an der konkreten Aufgabe prüfen. Vor dem Versuch geöffnete Lösungshilfe getrennt von selbstständiger Leistung erfassen. Im Prüfungsmodus die Lösung erst bei der Auswertung anbieten.
- Eine Aufnahme darf erst nach Prüfung des Motivs, der Zuordnung, der Wiederherstellbarkeit und der Rechte als verfügbar gelten. Bei fehlendem Film bleiben Text, Aufgabe und eigener Lernstand zugänglich.
- Für jede neue Simulation einen korrekten und einen gezielt fehlerhaften Aufbau testen. Nach jeder Korrektur muss der Ablauf von vorn starten. Messwerte, Animation und Auswertung müssen sich auf dieselbe Geometrie beziehen. Produktdaten und Übungsannahmen sichtbar trennen.

## So wurde gezählt

Für jede ID aus `content/lernfelder.json` wurden `getCurriculum`, die Einheiten mit Aktivität, `lernspieleFuer`, die Modellliste aus `lib/spielpfad.ts` und `themenAngeboteFuer` ausgewertet. Für jeden Angebotstyp zählt eine Einheit höchstens einmal. Quellen für die Medien sind `lib/praxisVideoInhalte.ts`, `content/praxisvideos-inhalte.json` und der Dateibestand in `public`. Der Bericht dokumentiert die inhaltliche Zuordnung im Ausgangsstand. Die vorgeschlagenen Montageszenen benötigen eine fachliche Prüfung am jeweiligen System.
