# Vom ersten Bauteil bis zur Probe

Öffne im gewünschten Lernfeld „Am Modell üben“. Hat dein laufender Versuch noch die frühere Fassung, kannst du ihn erst beenden oder „Neue Aufgabenfassung starten“ wählen. Deine bisherigen Ergebnisse bleiben erhalten. Mit „Diese Übung wiederholen“ wechselst du nach Abschluss zum anderen Plan.

## Am Modell arbeiten

- Ziehe einen Griff in Pfeilrichtung. Du kannst ihn auch mit der Tabulatortaste auswählen und mit den Pfeiltasten bewegen. Pos1 und Ende setzen die äußersten Werte.
- Tippe eine Zahl zum Einsetzen oder Entfernen an. Die gleichen Einstellungen findest du unter „Meine Lösung“. „Zeichen und Farben erklären“ erläutert die Markierungen des aktuellen Arbeitsschritts.
- Dreh das Modell an einer freien Stelle. Bei eng stehenden Teilen hilft die Ausgangsansicht. Verfolge die Probe mit „Einzelschritt →“. Die Vorschau vor der Abgabe wird als Hilfe erfasst.
- Wenn ein Maß aus einem vorigen Auftrag falsch ist, gehe zu diesem Auftrag zurück. Korrigiere dort das Bauteil und prüfe den Aufbau wieder. Frühere Abgaben behalten ihren damaligen Zustand. Die aktuelle Probe beginnt bei einer baulichen Änderung von vorn.

## Sechs Versuche zum Nachbauen

| Lernfeld | Was du montierst | Was du prüfen kannst |
|---|---|---|
| LF13a | Schürze, sechs Nocken und Rücken des Schornsteins | Lass die dritte Nocke weg und ziehe die Schürze zu kurz. Bei Gefälle zeigen die roten Ringe links die Lücke und rechts das Ende der Schürze. Setze die Nocke ein und wiederhole die Probe. |
| LF13b | Reetbunde, sechs Bereiche der Decklage und drei Bindungen | Richte die Halme am gelben Strich aus. Lass die mittlere Bindung offen. Beobachte die Bahn bei halber Prüfdauer und vergleiche sie mit den Nachbarbahnen. |
| LF14 | Ablauf im Tiefpunkt, Rohrmanschette mit Aufkantung und Notüberlauf | Stelle die Höhe der Schwelle nach Zeichnung ein. Vergleiche den Anstau bei gesperrtem und bei freiem Notüberlauf. Der Hauptablauf ist bei dieser Probe absichtlich verschlossen. |
| LF15 | Fensterbank mit Neigung, Endstücken und Tropfkante | Vergleiche Rücklauf, stehendes Wasser und Ablauf nach außen. Nimm dann nur das rechte Endstück ab. Prüfe an der Seite, wo das Wasser die Bank verlässt. |
| LF16 | Dachhaken, Schienen und neigbares Solarmodul | Lass einen Haken aus. Prüfe den Lastweg auch dann, wenn die blaue Normale schon zur Sonne zeigt. Der geometrische Faktor beschreibt nur den Lichteinfall im gewählten Moment. |
| LF17 | Befund, Ersatzziegel und Rinnenreinigung | Markiere die Schäden. Ersetze zunächst nur zwei Steine und lass ganz rechts Laub liegen. Beobachte getrennt, welche Bahn unterbrochen ist und wo die übrigen Tropfen anhalten. |

## Was die Probe aussagt

Die Zeichnungen enthalten Übungswerte. Ein durchgängiger Wasserweg kann trotzdem von der vorgegebenen Ausführung abweichen. Deshalb prüft die Bewertung auch die genauen Maße, Bauteile und die fachliche Begründung. Die Nocken werden nach Lage und Vollständigkeit geprüft. Die Reihenfolge des Antippens gibt keine Punkte.

Die Modelle verwenden geführte Bewegungen. Die Tropfen folgen vorgegebenen Wegen am jeweiligen Aufbau. Die Stauprobe simuliert einen gleichmäßig steigenden Pegel bis 22 cm, der bei freiem Notüberlauf an dessen Schwelle endet. Andere Undichtigkeiten ändern diesen Modellpegel nicht. Die Reetprüfung zeigt die Wirkung einer losen Bindung vereinfacht. Der Lastweg und der Einfallswinkel liefern weder einen statischen Nachweis noch eine Ertragsprognose. Für echte Bauvorhaben sind die jeweilige Planung, Fachregeln, Herstellerangaben und fachliche Prüfung erforderlich.

## Nachvollziehbare Prüfungen

In Fassung 3 konnten beide Schornsteinpläne bei passendem letzten Schritt trotz ausgelassener Vorarbeit volle Punkte erhalten. Der Vergleich umfasst je Plan 64 Kombinationen der Nocken mit jeweils kurzer und passender Schürze. In Fassung 4 erreichen zwei der 256 Aufbauten volle Punkte. Der erweiterte Modelltest durchläuft zusätzlich alle 21.632 Kombinationen aus den vorgegebenen Schritten für Überdeckung, Nocken und Gefälle.

Für die Browserprüfung in Chromium mit Playwright einen neuen Ausgabeordner wählen. Die Eingaben gehen über die Bedienoberfläche. Ein echtes MacBook mit Trackpad, ein iPhone und eine fachliche Abnahme bleiben eigene Prüfschritte.

```sh
npm test -- --run lib/__tests__/dachdetails.test.ts
npm run export
python3 -B scripts/qualitaet/dachdetails.py --bilder ../Probe-Dachdetails --breiten 390 760 1280 1680 --fehlerprobe --transfer
```
