# LF3 · Mauerverband und frisches Mörtelbett

Öffne in Lernfeld 3 „Mauerverband und frisches Mörtelbett“. Bei einem älteren Spielstand kannst du über „Neue Aufgabenfassung starten“ in die neue Werkstatt wechseln. Die drei Aufträge haben jeweils zwei Varianten.

## 1. Den Verband ansehen

Wähle die Vorderansicht über „Vorne“. Auf kleinen Bildschirmen zeigt die Taste ein gestreiftes Rechteck. Verfolge eine Stoßfuge mit dem Auge von unten nach oben. Ziehe dann am runden Griff nach rechts. Die zweite und vierte Schicht verschieben sich gemeinsam. Beobachte an beiden Wandenden, wie die Randstücke kürzer werden. Vergleiche den Verlauf der Stoßfugen in beiden Stellungen.

## 2. Die Kelle führen

Ziehe vom Plus über drei benachbarte Felder. Ein Zug lässt sich als Ganzes rückgängig machen. Ein Tipp auf das Plus schaltet auf Abziehen um. Ziehe mit dem Minus über bereits belegte Stellen. Du kannst auch direkt in ein Feld tippen oder unter „Meine Lösung“ die neun Schalter mit der Tastatur bedienen.

Lass die mittlere Reihe einmal frei. Starte „Ausprobieren“ und beobachte die Probeschicht. Sie stoppt oberhalb der Lücke. Die offenen Bereiche sind orange markiert. Ergänze den fehlenden Mörtel und wiederhole die Probe. Die Probeschicht kann sich jetzt auf das Bett senken und hebt sich zur Kontrolle wieder ab.

## 3. Mit der Lotschnur vergleichen

Blicke von vorne auf die Wand. Ziehe am oberen Griff. Die unterste Schicht bleibt stehen. Warte bei der Probe, bis das Lot zur Ruhe kommt. Vergleiche die türkisen Strecken unten und oben. In der Einstellung für reduzierte Bewegung bleibt die Schnur ruhig.

## Grenzen

Der Verband zeigt den geometrischen Versatz. Auch kleine Randstücke veranschaulichen nur die Verschiebung. Für einen echten Zuschnitt sind Steinformat, Überbindemaß und der gewählte Verband zu prüfen. Das Raster veranschaulicht eine im Auftrag vollflächig vorgesehene Lagerfuge. Es berechnet weder Materialverhalten noch Tragfähigkeit. Mauerecken, Richtschnur und eine eigene Einteilung an Öffnungen bleiben offen. Die drei Aufträge verwenden getrennte Modelle. Eine fachliche Abnahme sowie Tests an einem echten Mac und iPhone stehen aus.

## Wiederholbare Prüfung

Die Rechentests prüfen elf Versätze, 17 Neigungen und alle 512 Belegungen des Mörtelbetts. Für die Browserprobe werden Python, Playwright, Chromium und ein freier Zielordner benötigt.

```sh
npm test -- lib/__tests__/lf03Mauer.test.ts
npm run export
python3 -B scripts/qualitaet/mauerwerk.py --bilder ../Mauerwerk-0246
```
