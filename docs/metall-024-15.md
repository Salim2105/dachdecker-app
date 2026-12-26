# LF12 · Metallfalz und Wärmedehnung

Öffne unter LF12 die Lernspiele und dort „Metallfalz und Wärmedehnung“. Bei einer früheren Fassung kannst du zuerst deinen Versuch abschließen und dann die neue Aufgabenfassung starten.

## Zwei Enden, ein Festhaft

1. Ziehe die Kante nach oben. Der Griff bewegt sie in Schritten von 5°. Mit den Pfeiltasten kannst du nachstellen. Betrachte die Biegelinie von der Seite. Das Aufstellen der Kante ist ein erster Schritt zum Falz.
2. Lies den Haftplan und tippe eine der fünf Stellen an. Der orange Haft legt die Lage fest, die grünen erlauben eine Längsbewegung. Vergleiche die Abstände zu den beiden Enden.
3. Verschiebe die beiden Anschläge am gemeinsamen Griff. Starte die Wärmeprobe und vergleiche die Enden mit den gelben Markierungen. Du kannst pausieren und in Einzelschritten weitergehen. Ein roter Anschlag weist auf einen Engpass hin.

## Probiere einen Fehler aus

Wähle im ersten Plan bei rechtwinkliger Kante Stelle 4. Gib je 4 mm frei. Links braucht die Schar 4,62 mm, rechts reichen 1,98 mm. Nur links stößt das Blech an. Wechsle zum zweiten Auftrag und verschiebe den Festhaft in die Mitte. Wiederhole die Probe mit unverändertem Spiel. Warum hat die Schar jetzt beidseitig Platz?

## Rechenkontrolle nach der Übung

Für jede Seite gilt ΔL = α · L · ΔT. Setze die Länge **vom Festhaft bis zum jeweiligen Ende** in Millimetern ein. In beiden Schulplänen gelten α = 0,000022/K und ΔT = 60 K.

| Plan | Gesamtlänge | Haftstelle | Teil links | Teil rechts | Bedarf links | Bedarf rechts | Freier Weg je Ende |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 5 m | 3 | 2,5 m | 2,5 m | 3,3 mm | 3,3 mm | 4 mm |
| 2 | 6 m | 4 | 4,2 m | 1,8 m | 5,544 mm | 2,376 mm | 6 mm |

Im Schulplan haben beide Anschläge denselben Abstand. Runde daher den größeren Bedarf auf den nächsten ganzen Millimeter auf. Auch ein größerer Weg kann die Bewegung zulassen. Volle Punkte gibt es für das geforderte Planmaß, die passende Ausgangslage und die richtige Begründung.

Die Darstellung vergrößert die Bewegung. Sie zeigt den freien Weg bis zum Kontakt. Kräfte, Verformung, Zugaben für die Montage und die Bemessung einer realen Festzone sind nicht Teil dieser Rechnung. Der vollständige Doppelstehfalz und eine produktbezogene Montage gehören in die praktische Ausbildung.

## Technische Kontrolle

Die Tests in `lib/__tests__/lf12Metall.test.ts` vergleichen je Plan 19 Winkel, fünf Haftstellen und 21 Wege. Nach dem statischen Export prüft `python3 -B scripts/qualitaet/metall.py --bilder /tmp/lf12-probe --breiten 390 760 1280 1680` die Bedienung in Chromium. Für die Bilder ist ein neuer Ordner erforderlich. Touch und vergrößerte Schrift sind simuliert. Ein Test an realen Geräten und die fachliche Abnahme stehen aus.
