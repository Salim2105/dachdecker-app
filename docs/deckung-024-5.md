# LF2 · Das Deckfeld prüfen

Öffne unter Lernfeld 2 das Spiel „Das Ziegeldach selbst eindecken“. Der erste Auftrag zeigt zehn Lattenabstände und eine gelbe Bezugslinie am geplanten Ende. Im zweiten Auftrag arbeitest du an einem vergrößerten Ausschnitt mit zwölf Ziegeln. Die Maße aus dem ersten Auftrag werden für diesen Ausschnitt nicht übernommen.

## Vom Materialplatz zur Traufe

Ziehe einen Ziegel am runden Griff rechts auf eine freie Nummer. Die zweite Möglichkeit ist die direkte Auswahl eines Dachplatzes. Mit der Tastatur erreichst du alle zwölf Schalter unter „Meine Lösung“. Die Felder 1 bis 4 liegen an der Traufe, 9 bis 12 in der oberen Reihe. Tippe einen eingesetzten Ziegel erneut an, um ihn abzunehmen. Ein Zug außerhalb des Deckfelds oder auf einen belegten Platz verändert die Belegung nicht.

## Den Wasserweg untersuchen

1. Setze alle Ziegel außer 2, 7 und 9 ein. Starte den Funktionstest und betrachte das Dach von der Traufe aus.
2. Verfolge die vier Bahnen von oben nach unten. In der ersten Spalte trifft Wasser schon bei 9 auf die Unterlage. In der zweiten Spalte geschieht das erst bei 2, in der dritten bei 7. Die vierte Bahn erreicht die Traufe.
3. Schließe die drei Stellen und wiederhole den Test. Vergleiche anschließend in der Seitenansicht, wie die Reihen übereinandergreifen.
4. Übertrage im dritten Auftrag den Anriss. Das Reststück wird im Modell erst nach dem Durchgang des Werkzeugs getrennt.

Die Aussparungen bleiben als Felder sichtbar. Die Profilform und die Überdeckung sind für das Lernen vergrößert. Die Palette zeigt nur die obersten Teile des Vorrats. Die Wasserspuren prüfen den ersten unbedeckten Platz jeder Spalte. Sie bilden weder Schlagregen noch eine vollständige Dichtheitsprüfung ab. Wasser auf der Unterlage bedeutet für sich genommen noch keinen Wassereintritt in das Gebäude. Eine fachliche Abnahme der Übung und eine gerätespezifische Prüfung am Mac und iPhone bleiben offen.

## Technische Kontrolle

Die Tests für das Deckfeld untersuchen alle 4.096 Belegungen. Die Browserprobe verwendet den statischen Export und ein leeres Profil. Sie prüft Fehlgriff, Kamera, Ziegelgriff, Abnehmen, Speichern, Neuladen und die Wasserprobe vor und nach der Korrektur. Python mit Playwright und Chromium sowie ein neuer Zielordner werden benötigt.

```sh
npm test -- lib/__tests__/lf02Deckfeld.test.ts
npm run export
python3 -B scripts/qualitaet/ziegeldach.py --bilder ../Deckfeld-0245
```
