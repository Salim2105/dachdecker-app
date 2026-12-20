# Dachdecker Academy

## Aktueller Stand

Erneut bestätigt ist die Basis `7ee30264cda5fd304761a43abe1de87139817617` mit 4.101 geprüften Dateien und der vollständigen Sicherung von `v0.24.0-dev.1`. Der [neue Auftrag](docs/entwicklungsauftrag.md) gilt ab diesem Punkt.

Die App auf `codex/lernverbesserungen` in `Salim2105/dachdecker-app` hat die Version **0.24.0-dev.1**. Das ist eine Vorabversion. Der App-Code unter `319140757abde9e4a4134634bef4c1ef4d520bc4` ist durch [GitHub Actions](https://github.com/Salim2105/dachdecker-app/actions/runs/50540295505) geprüft. Das nachfolgende Sicherungswerkzeug und die Dokumentation ändern die App nicht. Den gesamten Zwischenstand über `git rev-parse 'v0.24.0-dev.1^{commit}'` und die aktuelle Remote-Referenz prüfen. Der Standardzweig main ist älter.

Das Repository ist öffentlich. Die Freigabe zur Sicherung betrifft GitHub. Eine Website wurde nicht bereitgestellt. Buchausschnitte unter public/buch und personenbezogene Hinweise in alten Dokumenten waren schon vor der Wiederherstellung im öffentlichen Verlauf. Rechte, Zugriff und Datenschutz zeitnah prüfen. Keine externen Videoarchive in Git aufnehmen.

## Wiederhergestellte Grundlage

Version 0.23.0 ist bei GitHub mit Tag `v0.23.0` und Commit `6e4e4f4e21f7e06235e936da0e86eecbf49135c3` gesichert. Ein frischer Klon bestätigte alle 4.074 Dateien und alle 83 Änderungen. Eine zweite Wiederherstellung aus dem lokalen Git-Bundle ergab denselben Stand. Für die exakte Wiederherstellung nur diesen Tag und die [Referenzwerte](WIEDERHERSTELLUNG.md) verwenden.

## Was bereits funktioniert

- 22 Bereiche mit 99 Kapiteln und 402 Lerneinheiten. 18 berufliche Lernfelder einschließlich LF13a und LF13b mit 347 direkten Spielpfadaufgaben und 86 Kapiteln. Weitere 55 Einheiten in drei Anhängen und WiSo.
- Alle 18 beruflichen Lernfelder öffnen aus dem Kurs eine passende 3D-Werkstatt. Die 23 Lernspiele enthalten 74 Aufträge und 156 Varianten. Begleitung, Hilfevermerk und ein rückgängig machbarer Neustart stehen für jeden Auftrag zur Verfügung. 18 animierte Werkplätze in SVG, sechs Bauprojekte und die Dacherkundung mit 34 Themen sind eigene Angebote.
- [148 Einheiten mit Film und 147 mit direktem Dachdetail](docs/abdeckung-0.24.md) in je 20 Bereichen. In 0.23.0 waren es 24 bzw. 22. Zu allen 112 aktiven Praxisfilmen gibt es eine Übungsrunde am Modell oder Schnittbild. Die Runde endet beim Schließen und vergibt keine Prüfungsnote.
- LF7 bietet zusätzlich acht Missionen mit je drei Varianten. Der Geometriefehler der älteren Entwässerungsaufgabe ist behoben. Bei 160 Kombinationen reichen jetzt null statt 36 Rohrenden unter den Boden. Die kleinste Höhe ist 0,10 Modelleinheiten. Den Stand aus einer älteren isolierten Erprobung auf 0.21.0 nicht darüberkopieren.
- [Medienregister](MEDIENREGISTER.md) für 3.399 Mediendateien, darunter 218 GLB in zwei Modellgenerationen. Die fünf externen Pakete mit 864 Filmen fehlen. Es gibt keinen Beleg für ihre externe Sicherung. Spiele23.zip wurde separat bestätigt. Das neue Werkzeug kann Originale auf einem privaten zweiten Datenträger sichern.

## Nächster konkreter Schritt

Für 0.24 die reale Montage am Materialplatz vervollständigen. Als Nächstes Halter, Rinne, Stutzen und Rohr über die Missionsgrenzen hinweg mit den eigenen Maßen übernehmen. Derzeit beginnt jede Mission an einem vorbereiteten Schulmodell. Für jedes Bauteil Greifen, Drehen, Ausrichten und Einrasten am Modell sowie Tastaturalternativen und erneut abspielbare Fehlerfolgen prüfen. Maßstab und produktspezifische Vorgaben fachlich abnehmen lassen. In anderen Lernfeldern die [passenden Arbeitsvorgänge](docs/lernfelder-ausbau.md) übernehmen.

254 Einheiten haben keinen direkten Praxisfilm. Zuerst die privaten Kataloge abgleichen. Geeignete Demonstrationen für die verbleibenden Lücken planen. Offene Schritte sind auch die Langzeitauswertung der Filmübungen, Kompetenzen und freiwillige Zusatzaufgaben, die Erprobung auf einem echten Mac mit Trackpad und Lernstandsimport sowie Unterrichtstests. Der [Entwicklungsplan](ENTWICKLUNGSPLAN.md) bleibt gültig.
