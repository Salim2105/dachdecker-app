# LF10 · Flüssigabdichtung am Wandanschluss

Öffne unter Lernfeld 10 die Lernspiele und dort „Flüssigabdichtung wirklich auftragen“. Bei einem älteren Versuch bleibt die bisherige Fassung erhalten. Über „Neue Aufgabenfassung starten“ kommst du zum zusammenhängenden Anschluss.

## Zwei Fehler unter der Decklage finden

1. Tippe die dunklen Markierungen am Untergrund an. Lass unten rechts das Kreuz an Stelle 4 stehen. Die grünen Kreise zeigen vorbereitete Stellen.
2. Stelle die Breite so ein, dass das Vlies von einer gelben Markierung zur anderen reicht. Im ersten Plan ist die Bahn zu schmal, im zweiten zu breit. Die 100 Prozent beziehen sich auf die Schablone.
3. Ziehe die Rolle am runden Griff über die Wand und den Boden. Ein Zug färbt alle berührten Felder grün. Du kannst einen ganzen Zug zurücknehmen. Antippen oder die Eingabetaste am Griff bearbeitet das nächste freie Feld. Mit den sechs Feldtasten lassen sich auch einzelne Felder gezielt ändern.
4. Lass Feld 5 in der Mitte des Bodens trocken. Wechsle zur Decklage, tippe die drei Blasen an der Ecke an und stelle die Decklage auf 100 Prozent. Wähle die passende Begründung und prüfe deine Lösung.
5. Die helle Fläche in der Mitte und das Kreuz rechts bleiben sichtbar. Die Decklage allein reicht nur für drei von fünf Kriterien. Bereite in Auftrag 1 die vierte Stelle vor und rolle in Auftrag 2 das fünfte Feld. Prüfe Auftrag 3 erneut. Die erste Bewertung bleibt im Verlauf erhalten.

Die beiden Nummerierungen beginnen jeweils oben links. Am Grund gibt es vier Markierungen, am Vlies sechs Felder. Farbe und Zeichen legen im Modell auch verdeckte Fehler offen. Die drei Blasen sind vorgegebene Übungsfehler. Der Aufbau ist ein bearbeitbarer Entwurf. Die Rückkehr zu einer früheren Lage vereinfacht die Nacharbeit. Bei einer echten Abdichtung sind unter anderem Systemvorgaben, Untergrundprüfung, Materialmenge, Schichtdicke, Zeiten und Arbeitsschutz zu beachten. Die fachliche Abnahme steht aus.

## Technische Probe

Die Tests untersuchen 16 Zustände des Grunds, 64 Belegungen am Vlies und 13 Breiten. In beiden Plänen prüfen sie die erste Abgabe, die Rücknahme, den gespeicherten Stand und die erneute Bewertung. Die Browserprobe spielt den Fehlerfall im ersten Plan durch. Sie benötigt Playwright für Python, Chromium und einen neuen Ausgabeordner.

```sh
npx --no-install vitest run lib/__tests__/lf10Abdichtung.test.ts
npm run export
python3 -B scripts/qualitaet/abdichtung.py --bilder ../Abdichtungsprobe --breiten 390 760 1280 1680
```

Die beiden schmalen Ansichten simulieren Touch, dunkle Farben, 130 Prozent Schrift und reduzierte Bewegung. Auf echten Geräten müssen Griff, Kamerabewegung und Bedienung beim Scrollen noch geprüft werden.
