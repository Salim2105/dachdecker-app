# LF4 · Bewehrung, Beton und Nachbehandlung

Öffne unter Lernfeld 4 „Bewehrung, Beton und Nachbehandlung“. Die drei Aufträge haben jeweils zwei Varianten. Bei einem älteren Spielstand führt „Neue Aufgabenfassung starten“ in die aktualisierte Werkstatt.

## Betondeckung prüfen

1. Wähle die Vorderansicht „Schnitt“. Die vordere Schalungswand ist ausgeblendet. Die gelbe Strecke reicht vom Schalungsboden bis zur Unterkante des unteren Stabs.
2. Lies im Plan ab, wie hoch die Stabachse liegen soll. Der Abstand von der Unterkante des Stabs zur Achse entspricht dem halben Durchmesser. Rechne diesen Abstand heraus.
3. Ziehe am Griff nach oben oder nutze die Pfeiltasten. Die sechs Abstandhalter heben die beiden Stablagen gemeinsam an. Im Modell ist die Höhe vergrößert.
4. Kontrolliere den eigenen Wert vor dem simulierten Betonieren. Vergleiche bei der zweiten Planvariante, was sich durch das geänderte Achsmaß verschiebt.

## Fehlstellen finden

Wähle im zweiten Auftrag auf der Oberfläche zuerst nur die Stellen 1 und 4. Die nummerierten Felder unter „Meine Lösung“ funktionieren auch mit der Tastatur. Starte die Probe und pausiere sie, wenn die Rüttelnadel eintaucht. Mit „Weiter“ läuft die Probe wieder an. Die Nadel verlässt den Beton vor jedem Ortswechsel. Die dunklen Punkte markieren im Modell verbliebene Lufteinschlüsse. Prüfe, an welchen Stellen sie stehen bleiben. Ergänze die Auswahl und wiederhole den Versuch.

## Oberfläche schützen

Im dritten Auftrag kannst du die Abdeckung und die Feuchthaltung einzeln zuschalten. Beobachte beim Test, wie die Folie über die Schalung läuft. Die dunklere Farbe zeigt die geplante Feuchthaltung. Vergleiche die Ansicht mit und ohne Folie.

## Grenzen

Die drei Übungen verwenden getrennte Schulmodelle. Die Betondeckung ergibt sich aus dem jeweiligen Beispielplan. Die Aufgabe behandelt die Unterseite. Randabstände, seitliche Betondeckung, Bemessung und die Auswahl der Abstandhalter müssen in der Praxis gesondert geprüft werden. Der zweite Auftrag verwendet feste Einsatzstellen. Die Symbole für Luft dienen der Fehlersuche. Aus den gezeigten Bewegungen lassen sich keine Arbeitszeiten, Einstichtiefen oder Wirkungsradien ableiten. Art und Dauer der Nachbehandlung hängen von den Vorgaben und den Bedingungen vor Ort ab. Die fachliche Abnahme sowie Tests auf einem echten Mac und iPhone bleiben offen.

## Technische Kontrolle

Die Rechentests prüfen elf Höhen und alle 16 Auswahlen. Für den Browsertest werden Python mit Playwright, Chromium und ein freier Zielordner benötigt.

```sh
npm test -- lib/__tests__/lf04Beton.test.ts
npm run export
python3 -B scripts/qualitaet/beton.py --bilder ../Beton-0247
```
