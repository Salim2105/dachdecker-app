# Bestandsaufnahme vor den Änderungen an 0.24.0-dev.1

Chromium mit frischem Profil im lokalen Export. Pro Bereich eine Aktion per Tastatur, 390, 760 und 1280 CSS-Pixel. 45 von 48 Proben ohne gemeldeten Fehler. Die drei Fehlschläge betreffen denselben Reiterwechsel. Der Test ist mit Python, Playwright und Chromium nach dem Export wiederholbar.

```sh
python3 scripts/qualitaet/hauptbereiche.py
```

## Technischer Befund je Bereich

Die Zeiten sind Einzelmessungen des Seitenaufrufs im Testsystem in Millisekunden. Ohne Vergleich auf echten Geräten folgt daraus keine Leistungsfreigabe. Die Tastaturprobe erfasst nur den angegebenen Einstieg. Die ausgewählte Aktion belegt einen Teil der Interaktion und die Erreichbarkeit auf schmalen Bildschirmen. Sie belegt keine vollständige Barrierefreiheit.

| Bereich | Geprüfte Aktion | 390 / 760 / 1280 | Aufruf in ms | Offene Gegenprobe und Nutzen für die Prüfung |
|---|---|---|---|---|
| / | Lernfeld auswählen | OK / OK / OK | 808 / 985 / 541 | Nach einem Abbruch die tatsächlich offene Aufgabe statt des allgemeinen Katalogs anbieten. |
| /heute | 5 Minuten | OK / OK / OK | 1078 / 765 / 731 | Zeitbudget mit realen Rechenzeiten und längeren Arbeitstagen vergleichen. |
| /lernhilfe | Standortcheck starten | OK / OK / OK | 273 / 389 / 150 | Empfehlung bei Folgefehlern in der Montage prüfen. |
| /fortschritt | Kompetenzübersicht | OK / OK / OK | 351 / 291 / 177 | Persönliche ZIP samt Medienverlust und Versionssprung auf dem Mac testen. |
| /lernen | 2. Lehrjahr | OK / OK / OK | 431 / 355 / 185 | Medienlücken je Kapitel prüfen und nur passende Anwendungen ergänzen. |
| /grundlagen/mathe | Meter, Zentimeter | OK / OK / OK | 327 / 304 / 163 | Bei Längenumrechnungen falsche Einheiten getrennt auswerten. |
| /sprache/deutsch | Arbeitsaufträge genau lesen | OK / OK / OK | 303 / 231 / 160 | Schadensbericht auf Fachsprache und vollständige Begründung prüfen. |
| /sprache/englisch | Tools: die richtigen Werkzeuge | OK / OK / OK | 262 / 198 / 125 | Anweisungen im Baustellenlärm mit Hörproben erproben. |
| /fachbegriffe | Abflussbeiwert | OK / OK / OK | 304 / 257 / 146 | Begriffe aus LF7 beim Lesen auflösen und eigene schwierige Wörter sammeln. |
| /ueben | Aufgaben starten | OK / OK / OK | 187 / 298 / 205 | Nach Fehlversuch passende Variante statt identischer Frage messen. |
| /bildtraining | Flachdach und Ablauf | OK / OK / OK | 261 / 303 / 151 | Bildrechte und Sichtbarkeit des Ablaufdetails in kleinen Ansichten klären. |
| /zeichnen | Mittelsenkrechte | OK / OK / OK | 258 / 301 / 123 | Freie Zeichnung und Maßstab durch Fachperson beurteilen lassen. |
| /projekte | Baustellenauftrag bearbeiten | OK / OK / OK | 455 / 238 / 352 | Eigene Werkstücke und Korrekturen auch nach Wechsel der Ansicht erhalten. |
| /praxis | Mit Erklärung lernen | OK / OK / OK | 240 / 327 / 140 | Zusammenhängende Folgefragen zur Materialwahl erproben. |
| /pruefung | App-Musterläufe | gesperrt / gesperrt / gesperrt | 280 / 369 / 171 | Sperre bei Reiterwechsel beheben. Musterläufe gegen aktuelle Prüfungsregeln prüfen. |
| /rechner | Entwässerung | OK / OK / OK | 327 / 157 / 149 | Abflussbeiwert und Eingabeeinheiten unabhängig mit einer zweiten Rechnung prüfen. |

## Grenzen der 16 Kriterien

Für jede Zeile gelten die folgenden Befunde, solange keine spezifische Abnahme dokumentiert ist.

- Bedienung, Interaktion, Bereichswechsel, schmale Displays und Tastatur sind für den genannten Einstieg teilweise geprüft. Die Prüfungsvorbereitung blockierte beim Wechsel von Musterfällen zu Musterläufen in allen drei Größen. Die übrigen Einstiege funktionieren und benötigen die genannten Gegenproben.
- Geschwindigkeit ist punktuell gemessen. Zuverlässigkeit, Speicherung und Wiederherstellung sind mit dieser Stichprobe technisch ungeprüft. Eigene Regressionstests für die Sperre und die Migration des Werkstücks ergänzen den Durchlauf.
- Verständlichkeit, Lernerfolg, Abwechslung, Praxisnutzen und Prüfungseignung sind mit Auszubildenden noch zu erproben. Fachliche Nachvollziehbarkeit und Regelstand sind in allen Zeilen fachlich ungeprüft.
- Visuelle Qualität und Bewegung bedürfen einer eigenen Sichtprüfung pro Arbeitsvorgang. Ein erfolgreicher Klick und eine passende Seitenbreite belegen keine funktionierende Animation. Wo keine Bewegung zum Lernziel beiträgt, ist eine gut lesbare statische Darstellung angemessen.

## Fehlerursache

Die bisherigen Reiter haben beim Wechsel die gesamte Fallwerkstatt neu erzeugt. Die erneute Anfrage der exklusiven Bearbeitungssperre kam vor der Freigabe an. Das Fenster blockierte sich selbst. Jetzt wechselt ausschließlich der Aufgabenbereich. Der Test PruefungReiter hält den laufenden Versuch fest und prüft zusätzlich die Sperrwirkung für ein zweites Fenster.

## Nach der Korrektur in 0.24.0-dev.2

Alle 48 Einstiege durchliefen die gleiche Probe ohne Fehler. In der Prüfung bleibt die Fenstersperre beim Reiterwechsel im übergeordneten Bereich erhalten. Nur der Inhalt des Falls wechselt. Der Komponententest prüft zusätzlich die Sperrwirkung eines zweiten Fensters. Damit sind die hier geprüften Einstiege bedienbar. Die fachlichen und gerätespezifischen Prüfungen bleiben offen.
