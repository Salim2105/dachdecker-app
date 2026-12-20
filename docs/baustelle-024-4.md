# LF1 · Baustelle im Team einrichten

Öffne in Lernfeld 1 die Lernspiele und wähle „Baustelle im Team einrichten“. Im ersten Auftrag kannst du denselben Baustellenplan auf zwei Arten erproben.

1. Stelle die Ziegelpalette auf C und die Dämmstoffpalette auf B. Wähle „Lieferwagen zuerst“. Beobachte den Abstand zum Material. Wenn der Wagen steht, gib den Fußweg frei. Wo müssen beide anhalten?
2. Setze das Material auf zwei unterschiedliche, freigegebene Flächen. Starte mit „Person zuerst“. Verfolge die Person bis zum Ende des Wegs und gib dann die Lieferung frei. Wo hält das Fahrzeug jetzt?
3. Prüfe dieselbe Anordnung im automatischen Durchlauf. Halte an der Kreuzung an und untersuche sie von oben. Vergleiche zusätzlich, was passiert, wenn beide Einrichtungen denselben Platz beanspruchen.

Der erste Teil des manuellen Ablaufs endet im Stillstand. Die zweite Freigabe erteilst du selbst. Der automatische Durchlauf übernimmt beide Schritte. Beim Umsetzen startet der Verkehrsversuch wieder in der Ausgangslage. Die einzelnen Fahrten zählen als Funktionstest. Die Bewertung bezieht sich auf den Baustellenplan. Die Verkehrsübung liefert keine Freigabe für eine wirkliche Baustelle.

Die drei Aufträge mit je zwei Varianten nutzen die neue Steuerung. Sie ergänzen die bestehenden Aufgaben. Der Lieferwagen hält vor dem durchgehenden Fußweg oder vor einem früheren Hindernis. Im Modell wechseln sich die beiden Verkehrsteilnehmer ab. Blickrichtung, Armbewegung, Beine und Räder folgen der Bewegung. Ohne WebGL zeigt die Draufsicht die beiden Positionen. Schrift und Platzmarken lassen sich wieder einblenden. Die Anordnung der beiden Einrichtungen erfolgt über Auswahl und Platzierung.

## Abdeckung und Nachweise

Die Matrix enthält 402 Lerneinheiten mit Lernziel, Kursaktivität, zugeordneten Aufgaben und einem Lernvorschlag. Die Spalte „Aufträge mit eigenem Lernnachweis“ unterscheidet den gespeicherten Nachweis von einem zusätzlichen Zugang zum Spiel. Der Nachweis erfasst eine abgegebene Lösung. Eine handwerkliche Berufskompetenz erfordert weitere praktische Prüfung.

| Direkter Bezug | Einheiten |
|---|---:|
| Kursaktivität und Aufgaben | 402 |
| Spielpfad | 347 |
| Fachbegriffe | 303 |
| Prüfungsnahe Aufgabe | 175 |
| Praxisfilm | 148 |
| 3D-Dachdetail | 147 |
| Lernspiel | 66 |
| Eigenes Nachweisziel eines Lernspielauftrags | 29 |
| Zeichenaufgabe | 12 |
| Handwerksanleitung | 10 |

Für die vierte LF7-Aufgabenfassung führt die Montage zur Einheit über Wärmedehnung und bewegliche Lagerung. Der Rohrweg verweist auf die zusammenhängende Montage von Stutzen, Bögen und Schellen. Die Auswahl des Profils und die Berechnung des Zuflusses sind zusätzlich aus den Einheiten zu Rinnenformen und Formelgrößen erreichbar. Den bisherigen Link zur Überlaufseite haben wir entfernt, weil die aktuelle Profilübung diesen Unterschied nicht prüft. Abgaben der ersten drei Fassungen behalten ihre damaligen Ziele.

Die Matrix zeigt mögliche Lücken. Eine fehlende direkte Verknüpfung allein begründet noch keinen Bedarf für ein neues Medium. Die 254 Einheiten ohne direkten Filmzugang müssen mit den externen Katalogen verglichen werden. Praktische Eignung, fachliche Freigabe und Rechte sind offen.

## Prüfungen wiederholen

Aus dem Projektordner mit installierten Abhängigkeiten ausführen. Für Bilder und Matrix neue Ordner verwenden. Die Browserläufe benötigen Python mit Playwright und Chromium.

```sh
ACADEMY_MATRIX="$HOME/Academy-Matrix-0244" npm test -- lib/__tests__/abdeckung.test.ts
npm run export
python3 -B scripts/qualitaet/einweisen.py --bilder ../Verkehr-3D
python3 -B scripts/qualitaet/einweisen.py --bilder ../Verkehr-Plan --ersatz --breiten 390
```

Die Laufzeitprüfung der verknüpften Lernspiele, Filme und Modelle ist von der redaktionellen Beurteilung zu unterscheiden. Die Matrix prüft die gespeicherten Verweise gegen eine Vergleichsliste. Änderungen an dieser Liste erst nach inhaltlicher Prüfung übernehmen.
