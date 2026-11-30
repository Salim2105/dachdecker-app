# Praxisspiele 0.21.0: verstehen, ausprobieren und begründen

LF7 wurde als Rinnenwerkstatt überarbeitet. In allen 51 Praxisspiel-Aufträgen von LF2 bis LF17 (einschließlich LF13a/b) wurden Aufgabenstellung, Verständnisfragen und Hilfen verbessert. Die fünf LF1-Spiele bleiben verfügbar. Das Update behauptet keine vollständige Neumodellierung sämtlicher Lernfelder.

## Aufgaben mit einem eigenen Denkschritt

- Jeder Auftrag erhält eine inhaltlich zugeordnete Verständnisfrage mit drei Antwortmöglichkeiten. Eine korrekte Bauteileinstellung bei falscher Begründung ist kein vollständig gelöster Auftrag. Es gibt keine vorausgewählte Antwort.
- Viele Zahlen ergeben sich aus Planmaßen statt aus einem bereits ausgeschriebenen Ergebnis: etwa 335 cm auf zehn Abstände verteilen, einen Höhenunterschied ermitteln oder eine Koordinate von einer Bezugskante ableiten.
- „Zusammenhang verstehen“ erklärt den jeweiligen Fachzusammenhang und führt zur passenden Einheit im vorhandenen Lernfeld. Das Öffnen wird als Hilfe gespeichert. Nach einer Lösung erarbeitete Antworten bleiben als solche gekennzeichnet.
- Die beiden Varianten und bisherigen Aufgaben-IDs bleiben erhalten. Die neue Inhaltsfassung trägt Version 2. Kontrollanzeigen in der Aufgabenübersicht unterscheiden einen gelösten Auftrag (✓) von einer noch zu verbessernden Abgabe (↻).

Zahlen sind ausdrücklich Daten der eigenen Schulmodelle. Neu formulierte Aufgaben sind keine behaupteten Zitate oder Maße aus einem Schulbuch. Ein vorgegebener Deck-, Befestigungs- oder Montageplan wird nicht als allgemeine Produktregel ausgegeben.

## LF7: Dachentwässerung verstehen

Die Szene zeigt jetzt profilierte Dachziegel an einer vorhandenen Traufe, gebogene Rinnenhalter, eine halbrunde Rinne mit durchgehenden Seiten und Auslauföffnung, Stutzen, Rohrbogen, Fallrohr und Schellen. Die Bauteile verwenden dieselben Eingaben wie die Bewertung. Rohrstrecken und Gefälle sind für die Darstellung teilweise verkürzt beziehungsweise überhöht.

1. **Gefälle aus dem Plan:** Höhen über derselben Bezugslinie vergleichen und die Höhendifferenz einstellen. Rinnenhalter und Stutzen unterscheiden.
2. **Stutzen und Rohr:** Aus dem Abstand zur linken Bezugskante die Stutzenposition bestimmen und aus zwei Höhen die Rohrlänge ableiten. Der blaue Ring zeigt den geplanten Anschluss, ohne ein Textschild darüberzulegen.
3. **Montage:** An der vorhandenen Dachkante die Teile vom Materialplatz in eine sinnvolle Reihenfolge bringen. Im ausdrücklich festgelegten Steckmodell: Halter, vorbereitete Rinne, Stutzen, Rohr mit Schellen. Die Materialnummern benennen die Teile und verraten die Reihenfolge nicht. Ein Teil ohne benötigte Vorverbindung bleibt am Materialplatz. Erst nach dem Montageablauf beginnt der Wassertest.

Die Folge „Dachfläche → Rinne → Stutzen → Fallrohr“ beschreibt den **Wasserweg**, keine vollständige Montageanleitung. Rinneneisen beziehungsweise Rinnenhalter tragen die Rinne; der Ablaufstutzen verbindet ihre Öffnung mit dem Fallrohr. Das Vorbereiten und Verbinden eines realen Systems kann eine andere Reihenfolge erfordern.

Alte LF7-Versuche behalten ihre Laubaufgabe. Deren Wasserweg wurde ebenfalls korrigiert: Die gewählte Hindernisstelle bestimmt den Austritt, nicht mehr eine feste Stelle 2. Die Darstellung ist eine Veranschaulichung, keine Strömungssimulation.

## Freie Sicht und Bedienung

Lange Erklärschilder sind zunächst ausgeblendet. Sie können ausdrücklich eingeschaltet werden und verschwinden während der Kamerabedienung. Nummern zur Zuordnung und die Bedienelemente außerhalb der Szene bleiben nutzbar. Die Beschriftung der Anschlussmarke steht unter der Szene. Lose Montageteile sind vergrößert dargestellt; ihre kleinen Nummern stehen vor dem Materialplatz und berücksichtigen die Schriftvergrößerung.

Die gemeinsamen Modelle von LF2–17 verwenden abgerundete Kanten, feinere Rundungen und Materialien mit differenzierter Lichtwirkung. Ihre individuellen Geometrien und Werkzeuge aus 0.20 bleiben Grundlage; LF7 erhielt die größere geometrische Überarbeitung. Die neuen Vorschaubilder unter `/lernspiele/v4/` sind Aufnahmen der tatsächlich laufenden App. Alte Vorschaudateien bleiben erhalten.

## Bestehende Lernstände

Ein begonnener Versuch enthält weiterhin seine eingefrorene Aufgabendefinition. Die App ersetzt sie beim Update nicht. Über **„Neue Aufgabenfassung starten“** wird der bisherige Versuch zunächst dauerhaft archiviert und anschließend die neue Fassung geöffnet. Bei Speicherfehlern wird der Wechsel abgebrochen.

Eingaben, Hilfen, erste und weitere Abgaben bleiben getrennt gespeichert. Wiederholtes Abspielen bewertet eine unveränderte Antwort nicht nochmals. Die private ZIP-Sicherung enthält sowohl aktuelle als auch archivierte Spielstände. Öffentlich erneut ladbare Vorschaubilder gehören zum Offline-Paket, nicht zur privaten Sicherung.

## Prüfung

Prüfungen vom 27. bis 30. November 2026 in der Cloud-Arbeitsumgebung:

- Vollständige Vitest-Suite: 152 Testdateien, 1.892 Tests bestanden. Anschließend zusätzlicher ZIP-Rundlauf mit LF7-Montage und ergänzte Prüfung der normalisierten Montageeingaben bestanden.
- Alle 51 Aufträge über ihre tatsächlichen Browser-Bedienelemente gelöst; unterschiedliche Zwischenstände der Animation und einmalige Bewertung kontrolliert.
- Falsche Verständnisantwort bei richtigen Modellwerten, Öffnen einer Erklärung als Hilfe, Neustart mit falschem Zahlenentwurf, unvollständige Montagefolge, Tastaturbedienung und erneutes Abspielen ohne Doppelbewertung geprüft.
- Echter Aufgabenbestand aus 0.20 im Browser geladen: alter Versuch bleibt spielbar; ausdrücklicher Wechsel archiviert die alten Eingaben.
- Erklärschilder standardmäßig verborgen; beim Drehen ausgeblendet und nach Loslassen wiederhergestellt. Beim Aufgabenwechsel schließt eine geöffnete Erklärung, damit die nächste Aufgabe ihre Hilfe erneut ausdrücklich erfasst.
- Ansichten mit 390, 760 und 1.280 Pixeln, Hell/Dunkel und tatsächlicher App-Schriftgröße 130 Prozent ohne erkannte abgeschnittene Bedienelemente geprüft. Die zusätzlich in den sichtbaren Bereich gescrollte Montageszene besitzt in allen sechs Ansichten eine aktive 3D-Zeichenfläche.
- WebGL absichtlich deaktiviert: statische Ersatzansicht mit einmal vorhandenen, bedienbaren Aufgabenfeldern. Pause, Fortsetzen und Wiederholen bei reduzierter Bewegung sowie der bestehende LF1-Ablauf geprüft.
- Webserver tatsächlich beendet; ein unbekannter Kontrollaufruf scheitert. LF2, LF7 und LF17 danach offline geöffnet, gespeicherte Entwürfe einschließlich unvollständiger Montagefolge wiederhergestellt und Abläufe gestartet.
- TypeScript, Inhaltsprüfungen, Produktionsbuild und statischer Export mit 3.061 Dateien bestanden. Lint ohne Fehler; die zwei vorher bestehenden Warnungen in `public/_worker.js` und `scripts/repariere-umlaute.mjs` bleiben bestehen.

Die Browserprüfungen laufen in Chromium unter Linux. Sie ersetzen keine Erprobung auf einem echten Mac oder iPhone und keine beobachteten Unterrichtstests. Die pädagogische Eignung und der gewünschte gestalterische Anspruch müssen anhand tatsächlicher Nutzung beurteilt werden.

![Tatsächliche Ansicht der neuen LF7-Rinnenwerkstatt](../public/lernspiele/v4/lf07.webp)

[Browser-Prüfprotokolle](qa/praxisspiele-0.21.json).

[Montage-Materialplatz auf dem Handy bei 130 Prozent Schrift](images/lf07-mobil-0.21.png).
