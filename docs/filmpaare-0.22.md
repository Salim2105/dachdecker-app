# Private Ausgabe 0.22 und drei Spielproben

## Lernfilme auf dem Mac

Dachdecker Neu zeigt an den passenden Aufgaben den aufklappbaren Abschnitt „Lernvideos zum Thema“. Film A zeigt einen Lösungsweg. Film B erläutert Fehler und ihre Korrektur. Vor der Abgabe wird Film B als Lösungshilfe angeboten. Frühe Aufrufe werden im jeweiligen Übungsstand als Hilfe geführt. Die Selbsteinschätzung beim Zeichnen bleibt getrennt. Im Rechner gibt es keine benotete Abgabe. Beim Probelauf in der Dacherkundung bleibt die Auswahl verborgen. Allein durch Anschauen entstehen keine Lernpunkte.

| Bereich | Aufgaben oder Schritte | Filme |
| --- | ---: | ---: |
| Bildtraining | 24 | 48 |
| Zeichnen | 21 | 42 |
| Werkstatttraining | 20 | 40 |
| Sechs Baustellenprojekte mit jeweils sechs Schritten | 36 | 72 |
| Dacherkundung | 34 | 68 |
| Praxisfälle | 6 | 12 |
| Rechner | 13 | 26 |
| **Gesamt** | **154** | **308** |

Die sechs Musterfilme sind in der Summe enthalten. Laufzeit nach Katalog rund 5 Stunden 18 Minuten. Die Vorführungen dauern 61 bis 110 Sekunden, die Fehleranalysen 34 bis 73 Sekunden. Die sechs Muster laufen mit 25 Bildern pro Sekunde. Die 302 weiteren Filme kombinieren Zeichnungen, vorhandene Dachansichten, bewegte Markierungen und Haltezeiten mit variabler Bildrate. Deutsche synthetische Erzählung und zuschaltbare Untertitel. Eine redaktionelle Einzelabnahme der gesamten Serie steht aus.

## Installation und Datenerhalt

Das lokale Paket Academy308.zip belegt 400.410.977 Byte. Es wird in Downloads entpackt. Nach Beenden der App führt der Nutzer auf dem Mac den Befehl der privaten Downloadseite aus. Voraussetzung ist der Quellstand nach dem 478er-Update in `~/Downloads/dachdecker-chatgpt` mit Node.js und npm. Der Mac-Bau benötigt Internet für npm. Das Skript prüft den Paketinhalt und die betroffenen Dateien und stoppt bei abweichenden Quellen. Es kopiert die Filme nach `~/Library/Application Support/Dachdecker Neu/Lernvideos/filmpaare`. Die übrigen Filmordner, ihre ursprünglichen Quelldateien und die Lernstandsdaten bleiben erhalten. Frühere Downloadordner mit älteren Filmen weiterhin aufbewahren.

Änderungen an den Quellen werden vor dem Bau im Unterordner `.quellen-…` gesichert und bei einem fehlgeschlagenen Bau zurückgenommen, soweit die Dateien unverändert geblieben sind. Bereits kopierte Medien können für einen erneuten Versuch liegen bleiben. Der neue Katalog wird erst nach dem Mac-Bau aktiviert. Der eigentliche Bau nutzt das vorhandene Installationsskript. Auf dem Mac bleiben bisherige App-Dateien bei Fehlern während des Kopierens durch dieses Skript gesondert zu prüfen.

Die Zuordnung kombiniert Bereich und Aufgaben-ID und verlangt jeweils genau A und B. Die App lädt den privaten Katalog nur im Mac-Client und öffnet einen Film erst auf Auswahl. Der vorhandene Player erfasst die tatsächlich abgespielten Abschnitte pro ID. Beim Wechsel und Neuladen bleiben die beiden Positionen unabhängig. Der Web-Export enthält keine neuen Filmdateien. Es gab keinen öffentlichen Upload.

## Erprobung der Spielideen

Die private Seite „Spielwerkstatt“ zeigt drei eigenständige, animierte SVG-Modelle mit je einem zweiten Auftrag. Sie sind getrennt von den installierten Spielen und Lernständen. Die Spielproben speichern Entscheidungen im aktuellen Browser. Bei gesperrtem Speicher erscheint ein Hinweis. Das zeitliche Verhalten unterstützt Pause, Wiederholen, halbe Geschwindigkeit und manuelle Schritte. Die Einstellung zur Bewegungsreduktion aktiviert die Schritte beim Einstieg.

- LF1 orientiert sich an `lf01-l02-e01`. Durch die Auswahl einzelner Wegpunkte entsteht die Fahrroute. Lager und Fußweg ändern im Folgeauftrag ihre Lage. Der Lkw hält vor dem ersten Konflikt.
- LF7 folgt `lf07-k03-e02` und `lf07-k03-e03`. Der Nutzer berechnet den Zufluss und prüft Tabellenleistung und Minderungsfaktor. Die Animation reagiert auf Position und Leistung des gewählten Stutzens. Die Darstellung ist ein vereinfachtes Rechenmodell.
- LF8 verwendet `lf08-l12-e01` und `lf08-l23-e01`. Die Zahl der Lattenabstände und die Breitenaufteilung ändern die Zeichnung. Die Deckprobe markiert Lücke oder Überstand bei begrenztem Deckbereich. Die Zahlen sind Übungswerte.

Als Orientierung dienten die [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/basic/) zu Geschwindigkeit und Bedienalternativen und [Nielsen Norman Group](https://www.nngroup.com/articles/visibility-system-status/) zur sichtbaren Rückmeldung. Für die weiteren Spiele steht die persönliche Rückmeldung zu diesen Beispielen aus.

## Technische Prüfungen

- Vollständige Decodierung der 308 verschiedenen MP4-Dateien, Abgleich von Prüfsummen, Untertiteln und Aufgaben-IDs. Abgleich der ZIP-Datei nach Browserdownload in 96 Abschnitten. SHA-256 `d8b5eb64d962a3532f3228eeeda3dbf1160107879834162308f31b429074af1e`.
- Simulierter Installationslauf unter Linux mit Kopie des Ausgangsstands, absichtlich abgebrochenem Bau, Wiederherstellung, zweimaliger Installation und Erhalt eines älteren Katalogs. Mac-Bau und Öffnen der App wurden dabei simuliert.
- Chromium konnte alle 308 Filme über den lokalen App-Server starten, ihre Full-HD-Abmessungen auslesen und zu einer späteren Stelle springen. Im lokalen Electron-HTTP-Handler wurden 308 Teilabrufe der Filme und alle Bild- und Untertitelpfade geprüft. Im Chromium-Test des statischen Exports mit simulierter Mac-Kennung funktionierten Filmwechsel, Wiedergabe, Untertitel und Fortsetzen im Rechner bei 390, 760 und 1.280 Pixeln, in hellen und dunklen Ansichten sowie bis 130 Prozent Grundschrift.
- 154 Testdateien mit 1.900 bestandenen Tests, TypeScript, Produktionsbuild mit statischem Export und Offline-Dateiliste. ESLint ohne Fehler mit zwei bestehenden Warnungen in `public/_worker.js` und `scripts/repariere-umlaute.mjs`.
- Die vier Tests aus `node --test scripts/spielproben/pruefen.mjs` und zwei Tests der Mustervorschau bestehen. Chromium hat beide Varianten jedes Spiels, Fehlerwege und Neuladen in drei Breiten sowie Animation und Pausen bei Desktopbreite geprüft.

Offen bleiben Tests unter echtem macOS, Safari und iOS, Beobachtung mit Auszubildenden sowie die fachliche Freigabe. Die Vorschau ist für den privaten Test bestimmt.
