# LF9 · Schiefer decken und richtig befestigen

Öffne unter Lernfeld 9 die Lernspiele und dort „Schiefer decken und richtig befestigen“. Wer einen älteren Versuch fortsetzen will, kann bei der damaligen Fassung bleiben. Für die neue Bedienung „Neue Aufgabenfassung starten“ wählen.

## Im Deckplan arbeiten

1. Lies die Deckrichtung im Plan. Wechsle sie am Pfeil und vergleiche die seitliche Überdeckung der Steine. Die gewählte Richtung gilt auch beim Drehen des Gebindes.
2. Die Bezugslinie liegt auf dem Tisch waagerecht. Ziehe den runden Griff an der gelben Linie, bis der Winkel zwischen beiden Linien dem Plan entspricht. Die Pfeiltasten verändern ihn in Schritten von einem Grad. Bei einer Bezugslinie von 4° und einer Gebindelinie von 14° sind das 10°. Im zweiten Plan ergibt sich aus 19° und 4° ein Winkel von 15°.
3. Am vergrößerten Stein drehen sich die Achsen mit. Miss x von der linken und y von der unteren Steinkante aus. Liegt der Punkt 65 Teile vom rechten Rand und 25 Teile von oben, dann gilt x = 100 − 65 = 35 und y = 100 − 25 = 75. Verschiebe den Punkt mit Maus, Finger oder Pfeiltasten. Eine Zugbewegung lässt sich in einem Schritt für beide Achsen zurücknehmen.
4. Wähle die Begründung und prüfe die Lösung. Die nächste Lage schiebt sich über den Stein. Vergleiche die Überdeckung mit deiner Markierung. Auch bei einer verdeckten Markierung zählen die Maße des Plans.

Die 100 Teile je Achse sind ein Übungsmaß. Die beiden Pläne liefern keine universellen Nagelabstände oder Regeln zur Mindestüberdeckung. Die Darstellung des Wasserwegs veranschaulicht die Richtung. Für die Anwendung am Bau müssen unter anderem Deckart, Befestigung, Untergrund und örtliche Beanspruchung fachlich geklärt sein.

## Nachprüfen

Die Geometrietests berechnen beide Richtungen mit jeweils 26 Winkeln und alle 240 wählbaren Punkte. Beide Planvarianten werden gespeichert, eingelesen und ausgewertet. Die Browserprobe spielt den ersten Plan durch. Sie prüft auch schnelle Eingaben, die Rücknahme beider Achsen und den Zustand nach dem Neuladen. Für die Bildausgabe einen freien Ordnernamen wählen.

```sh
npx --no-install vitest run lib/__tests__/lf09Schiefer.test.ts
npm run export
python3 -B scripts/qualitaet/schiefer.py --bilder ../Schieferprobe --breiten 390 760 1280 1680
```

Die Browserprobe benötigt Playwright für Python und Chromium. Die beiden schmalen Ansichten simulieren Touch, dunkle Farben, 130 Prozent Schrift und reduzierte Bewegung. Die Bedienung mit echten Geräten und die fachliche Abnahme stehen noch aus.
