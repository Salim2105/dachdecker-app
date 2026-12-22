# LF8 · Warum sind zwei Fehler zu sehen?

In Lernfeld 8 „Dämmung und Luftdichtheit im Dach“ öffnen. Bei einem begonnenen älteren Versuch die neue Fassung starten, sobald der bisherige Versuch archiviert werden soll. Die Ansicht zeigt die Raumseite eines geneigten Schulmodells.

## Zwei Stellen bewusst offen lassen

1. Im ersten Auftrag die Matte am Plus zum gewünschten Gefach ziehen. Das Feld muss zwischen den Sparren liegen. Alternativ ein Feld antippen oder mit den nummerierten Tasten schalten. Lege die Matten in die Felder 1 bis 5. Unten rechts bleibt das sechste Gefach leer.
2. Im zweiten Auftrag die Rolle am Plus längs einer Fuge führen. Ein Zug von Feld 2 über 6 bis 10 schließt die zweite Fuge. Auch kurze Stücke und einzelne Abschnitte lassen sich bearbeiten. Schließe alle Abschnitte außer Nummer 1 oben links. Prüfe deine Begründung und beobachte den Luftweg.
3. Im dritten Auftrag die Messmarke am Rand verschieben oder mit den Pfeiltasten einstellen. Die Luftdichtheitsebene ist zur besseren Sicht nach vorn versetzt. Blau markiert die offene Fuge. Orange markiert den Bereich mit fehlender Dämmung. Die Feldnummern stehen auch als Text unter dem Modell.
4. Zurück in Auftrag 2 Abschnitt 1 abkleben und den Schnitt wieder öffnen. Die blaue Markierung verschwindet. Die orange Markierung bleibt, bis du die sechste Matte in Auftrag 1 ergänzt. Das gilt auch nach Schließen und erneutem Öffnen.

## Was bedeutet die Zahl im Schnitt?

Bei gleicher Wärmeleitfähigkeit erhöht eine dickere, durchgehende Dämmschicht den Wärmedurchlasswiderstand. Ein Leck in der raumseitigen Luftdichtheitsebene lässt bei einem Druckunterschied Luft durch. Beide Effekte können an verschiedenen Stellen gleichzeitig auftreten.

Die Übung setzt eine homogene Dämmschicht mit λ = 0,035 W/(m·K) an. Die vorgegebene Summe der Wärmeübergangswiderstände beträgt 0,17 m²K/W. Für die Rechnung die Schichtdicke d in Meter einsetzen.

`U = 1 / (0,17 + d / 0,035)`

| Dämmstärke | Gerundeter Modellwert |
| --- | --- |
| 18 cm | 0,188 W/(m²·K) |
| 20 cm | 0,170 W/(m²·K) |

Die Zahl bleibt bei gleicher Dicke auch nach der Reparatur gleich. Sie gilt nur für die ungestörte Rechenschicht. Der reale Dachaufbau erfordert unter anderem die Berücksichtigung der Materialien, der Holzanteile und der Anschlüsse. Die Markierungen sind qualitativ. Sie geben weder einen Luftvolumenstrom noch einen Wärmeverlust in Watt an. Die Messung im Schulmodell ersetzt keinen bauphysikalischen Nachweis oder eine Dichtheitsprüfung.

## Prüfung und Grenzen

Die automatisierten Tests prüfen alle 64 Belegungen der Gefache und alle 4.096 Belegungen der Fugenabschnitte getrennt. Für beide Aufgabenvarianten werden die Zustände nach dem Rückgängigmachen und erneuten Laden verglichen. Die Browserprobe nutzt den ersten Plan. Sie benötigt nach dem Export Python, Playwright und Chromium.

```sh
npm test -- lib/__tests__/lf08Daemmung.test.ts
python3 -B scripts/qualitaet/daemmung.py --bilder "$(mktemp -d)/LF8" --breiten 390 760 1280 1680
```

Die drei Aufträge bleiben getrennt bewertet. Die Dickenrechnung kann trotz einer erkannten Lücke richtig sein. Eine passende Erklärung und die eigene Korrektur werden je Auftrag festgehalten. Der freie Zuschnitt von Dämmstoffen, Eckanschlüsse, Durchdringungen und der Einfluss wechselnder Druckverhältnisse bleiben offen. Fachliche Abnahme und Erprobung auf realen Mobilgeräten stehen aus.
