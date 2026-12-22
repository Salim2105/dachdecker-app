# LF11 · Hinterlüftete Fassade aufbauen

Wähle in LF11 das Lernspiel „Hinterlüftete Fassade aufbauen“. Bei einem älteren Versuch kommst du über „Neue Aufgabenfassung starten“ in die neue Werkstatt.

## Wieso fehlen Punkte, obwohl die Luft durchkommt?

1. Setze die ersten drei Konsolen mit den nummerierten Tasten. Lass die vierte Stelle frei. Die Konsolen befestigen die Unterkonstruktion am tragenden Grund. Die Zahlen im Schnitt erinnern an die Lage der vier Tragpunkte in der Vorderansicht.
2. Ermittle die Spaltbreite. Liegt die Rückseite der Bekleidung 110 mm vor dem Grund und endet die Dämmung bei 80 mm, bleiben 30 mm. Im zweiten Plan sind es 120 mm minus 80 mm, also 40 mm.
3. Ziehe die Bekleidung am Pfeil nach außen. Jede kleine Teilung entspricht 5 mm. Mit den Pfeiltasten kannst du in denselben Schritten nachstellen. Lass das orange Reststück zunächst im Spalt.
4. Öffne unten den Eintritt und oben den Austritt. Trotz zweier freier Öffnungen versperrt das Reststück den Weg dazwischen. Wähle die Begründung und prüfe die Lösung. Mit richtiger Begründung sind drei der fünf Kriterien erfüllt.
5. Kehre zum zweiten Auftrag zurück und entferne das Reststück. Kontrolliere den dritten Auftrag erneut. Die Pfeile zeigen nun einen durchgehenden Luftweg. Wegen der fehlenden vierten Konsole sind erst vier Kriterien erfüllt.
6. Ergänze die letzte Konsole im ersten Auftrag. Wechsle zwischen „Außenseite“ und „Schnitt“ und kontrolliere das Ergebnis. Erst jetzt passen bei richtiger Begründung alle fünf Kriterien.

Probiere auch aus, nur den oberen Austritt zu schließen. Setze danach die Bekleidung an die Dämmung. Beide Eingriffe unterbrechen den Weg. Bei einem zu kleinen positiven Abstand kann der Weg im Modell durchgehend sein, obwohl das Maß vom Plan abweicht.

Die Pfeile zeigen einen möglichen Weg im Schuldetail. Sie berechnen keine Luftmenge. Das Modell vereinfacht Profile, Halter und Materialstärken. Die beiden Spaltmaße sind Rechenbeispiele. Planung und Nachweise für eine reale Fassade hängen unter anderem von System, Gebäude, Brandschutz und Beanspruchung ab.

## Technische Probe

Je Plan sind 16 Konsolenbelegungen, 13 Spaltstellungen, zwei Zustände des Reststücks und vier Kombinationen der Öffnungen geprüft. Frühere Abgaben behalten die zum Zeitpunkt der Prüfung gespeicherten Werte. Die Browserprobe spielt den ersten Plan durch und prüft auch Ziehen, schnelle Tastendrücke, Rücknahme, Neuladen und Nacharbeit.

```sh
npx --no-install vitest run lib/__tests__/lf11Fassade.test.ts
npm run export
python3 -B scripts/qualitaet/fassade.py --bilder ../Fassadenprobe --breiten 390 760 1280 1680
```

Dafür werden Playwright für Python, Chromium und ein freier Ausgabeordner benötigt. Die beiden schmalen Breiten simulieren Touch, dunkle Farben, 130 Prozent Schrift und reduzierte Bewegung. Fachliche Abnahme sowie Tests an einem echten Mac und iPhone bleiben offen.
