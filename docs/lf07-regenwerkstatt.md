# LF7 · Vom Aufmaß zur Regenprobe

Der Kurs ist in 0.24.0-dev.1 auf Basis von 0.23.0 unter `/lernen/lf07/spiele#lf07-regen` erreichbar. Der bisherige Versuch unter `#lf07-praxis` hat weiterhin seinen eigenen Speicherschlüssel. Spielpfad und animierter Werkplatz sind getrennt erreichbar.

## Übungspläne

Die Pläne sind selbst erstellte Schulbeispiele für eine sechs Meter lange Traufe. Alle acht Missionen einer Runde beziehen sich auf dasselbe Gebäude. Jede Mission beginnt mit einer vorbereiteten Anlage. So kann man eine Aufgabe wiederholen, auch wenn man zuvor ein falsches Maß ermittelt hat. Die Montage ist ein Steckmodell. Die Werte sind keine Herstellerfreigabe und eignen sich nicht für die Ausführungsplanung.

| Plan | Waagerechte Tiefe | Übungsregen in l/(s·ha) | Zufluss bei C = 1 | Eingebauter Fehler |
| --- | ---: | ---: | ---: | --- |
| Remise | 8 m | 300 | 1,44 l/s | Gegengefälle |
| Werkhalle | 10 m | 350 | 2,10 l/s | Offene Rohrverbindung |
| Lager | 12 m | 400 | 2,88 l/s | Laub |

Grundlage sind die Inhalte in `content/lf07/lernwerkstatt.ts` und `content/lf07/lektionen.json`, insbesondere Anlage und Wasserweg, Bemessung, Montage und Projektbegründung. Die Werte für die drei Komplettsets sind vereinfachte Vergleichsdaten. Die Querschnitte echter Anlagen müssen für Rinne, Stutzen und Rohr getrennt nachgewiesen werden.

Bei der Gestaltung dienten die [Forschung zu interaktiven Simulationen von PhET](https://phet.colorado.edu/en/research), die [virtuellen Labore von Labster](https://www.labster.com/simulations) und die [Three.js-Dokumentation zur direkten Bedienung](https://threejs.org/docs/pages/DragControls.html) als Anregungen. Die Lernenden wählen einen Messweg, verändern die Anlage und beobachten die Folgen. Eine richtige Position allein beantwortet die Verständnisfrage nicht.

## Modell und Lernstand

- Die Zeichnung verkürzt die Tiefe und die Rohrstrecke und überhöht das Gefälle. Die senkrechte Darstellung verwendet 0,40 Modelleinheiten je Meter. Die Absenkung entlang der Rinne ist auf die geplante Achse bezogen. Beim Verschieben des Stutzens bleibt diese Achse fest.
- Die blauen Tropfen verdeutlichen den Weg auch im Rohrinneren. Bewegungen und Überlauf sind schematisch. Es gibt keine hydraulische Strömungsberechnung.
- Die freiwillige Vorschau und geöffnete Hilfen werden erfasst. In Mission 8 ist die Regenprobe Bestandteil der Aufgabe. Ein anderer Bauplan beginnt mit einer neuen Auswertung. Der vorherige Versuch wird zuvor archiviert.
- Die Bediengriffe verschieben ausgewählte Teile. Winkel, Einlegereihenfolge und Verbindung werden über die Werkzeuge eingestellt. Die Kamera lässt sich frei drehen, zurücksetzen und auf Traufseite oder Draufsicht stellen.
- Fachliche Freigabe und Erprobung an Schule, Mac und Mobilgeräten stehen aus.
