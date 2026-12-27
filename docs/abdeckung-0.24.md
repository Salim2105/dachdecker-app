# Lernfelder und praktische Übungen in 0.24.0-dev.1

Ab dev.20 gibt es [402 Filmübungen mit Transfer und eigener Rückmeldung](rinne-und-filmwege-024-20.md). Die Matrix erfasst pro Einheit den Beobachtungsauftrag, die Aktivität, den nächsten fachlichen Schritt und den Stand der Freigabe. Die Zahlen zu eingebauten Praxisfilmen bleiben getrennt von den privaten Kursfilmen.


Ab dev.19 ergänzt die [lokale Bibliotheksprüfung](videobibliothek-024-19.md) den folgenden historischen Stand. Die Datei `Einheiten.csv` erfasst private Filmverweise je Einheit. Sie bleibt auf dem Mac. Für die Planung alle 402 Zeilen berücksichtigen und die privaten und die eingebauten Filme getrennt ausweisen. Der vorgelegte Mac-Prüflauf bestätigt mindestens einen gültigen privaten Filmverweis pro Einheit (402 von 402). Die fachliche Sichtung dieser Verweise bleibt offen.

Die Zahlen stammen aus dem Curriculum, dem Spielkatalog und den direkten Kursverweisen in `themenAngeboteFuer` und `spielpfadZiel`. Jede Einheit zählt pro Spalte höchstens einmal. Die Inhalte einer Einheit können mehrere Film- und Modellziele haben. Die Zahl der Zugänge sagt nichts über die Anzahl unterschiedlicher Dateien aus.

| Bereich | Thema | Einheiten | Spielpfad | Praxisfilm | Dachdetail in 3D | Lernspiele | Aufträge |
|---|---|---:|---:|---:|---:|---:|---:|
| LF 1 | Baustelle einrichten | 13 | 13 | 1 | 1 | 5 | 15 |
| LF 2 | Dachflächen mit Dachziegeln und Dachsteinen decken | 24 | 24 | 18 | 18 | 1 | 3 |
| LF 3 | Einschalige Baukörper mauern | 16 | 16 | 1 | 1 | 1 | 3 |
| LF 4 | Stahlbetonbauteile herstellen | 19 | 19 | 0 | 0 | 1 | 3 |
| LF 5 | Holzkonstruktionen herstellen | 22 | 22 | 4 | 4 | 1 | 3 |
| LF 6 | Bauteile beschichten und bekleiden | 14 | 14 | 4 | 4 | 1 | 3 |
| LF 7 | Anlagen zur Ableitung von Niederschlagswasser installieren | 18 | 18 | 14 | 14 | 2 | 11 |
| LF 8 | Dächer mit Dachziegel- und Dachsteineindeckungen herstellen | 22 | 22 | 16 | 15 | 1 | 3 |
| LF 9 | Dächer mit Schiefer, Faserzement-Dachplatten und Schindeln decken | 21 | 21 | 2 | 2 | 1 | 3 |
| LF 10 | Dachflächen abdichten | 20 | 20 | 12 | 12 | 1 | 3 |
| LF 11 | Außenwandflächen bekleiden | 22 | 22 | 2 | 2 | 1 | 3 |
| LF 12 | Geneigte Dächer mit Metallen decken | 22 | 22 | 3 | 3 | 1 | 3 |
| LF 13a | Details an geneigten Dächern herstellen | 24 | 24 | 17 | 17 | 1 | 3 |
| LF 13b | Geneigte Dächer mit Reet decken | 17 | 17 | 1 | 1 | 1 | 3 |
| LF 14 | Details an Dächern mit Abdichtungen herstellen und Bauwerke abdichten | 19 | 19 | 9 | 9 | 1 | 3 |
| LF 15 | An- und Abschlüsse an Wänden herstellen | 16 | 16 | 5 | 5 | 1 | 3 |
| LF 16 | Energiesammler, Blitzschutzanlagen und Einbauteile montieren | 17 | 17 | 13 | 13 | 1 | 3 |
| LF 17 | Dach- und Wandflächen instand halten | 21 | 21 | 11 | 11 | 1 | 3 |
| WiSo | Wirtschafts- und Sozialkunde | 6 | 0 | 0 | 0 | 0 | 0 |
| Anhang 1 | Vermeiden, Verwerten, Beseitigen – Recycling und Abfallentsorgung | 15 | 0 | 3 | 3 | 0 | 0 |
| Anhang 2 | Bauphysik – Wärme, Schall, Feuchte und Brand | 20 | 0 | 9 | 9 | 0 | 0 |
| Anhang 3 | Metalle – Eigenschaften, Korrosion und Verarbeitung | 14 | 0 | 3 | 3 | 0 | 0 |
| **Gesamt** | **22 Bereiche** | 402 | 347 | 148 | 147 | 23 | 74 |

Alle 18 beruflichen Lernfelder haben einen direkten Einstieg in ein eigenes 3D-Lernspiel. In LF4 geht es dabei um Beton und Bewehrung. Unter den vorhandenen Praxisfilmen zu Dachdetails und Ziegelarbeiten gibt es dafür keine passende Demonstration. Für WiSo passen Gesprächsszenen und Belege besser als ein Dachmodell. Auch in den übrigen Bereichen bleiben viele Aufgaben ohne fachlich geeigneten Film. Die 254 Einheiten ohne direkten Filmzugang schließen die 55 Einheiten in Anhängen und WiSo anteilig ein. Die privaten Filmpakete sind hier nicht gezählt.

Die 112 aktiven Praxisfilme bieten eine Übung. 104 verwenden das zugehörige Dachmodell und acht ein Schnittbild zum Handgriff. Die 23 Lernspiele enthalten 156 Varianten. Der Spielpfad ist eine eigene Übungsform. Die [Vorschläge je Bereich](lernfelder-ausbau.md) zeigen, wie sich die Lücken mit individuellen Arbeitsaufträgen, Aufnahmen und zusätzlichen Modellen schließen lassen. Auf geeignete vorhandene Filme in den externen Katalogen prüfen, bevor eine Neuaufnahme geplant wird.

Zur Gegenprobe `npm test -- lib/__tests__/werkstattWege.test.ts --reporter=verbose --disableConsoleIntercept` und `npm run games:check` ausführen. Die Ausgabe je Feld nennt Kennung, Zahl der Einheiten und die Anzahlen mit Film und Modell.
