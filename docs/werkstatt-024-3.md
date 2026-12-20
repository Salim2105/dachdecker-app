# LF7 · Von der Traufe bis zum Anschluss

## Die Werkstatt öffnen

In Lernfeld 7 „Am Modell üben“ öffnen und die Regenwerkstatt wählen. Ein laufender Versuch aus einer älteren Fassung behält seine eigenen Aufgaben. „Neue Aufgabenfassung starten“ sichert ihn und beginnt mit den neuen Bauteilen. Die Werkstatt hat drei Pläne für Remise, Werkhalle und Lager.

## Selbst ausprobieren

1. Stelle beim Aufmaß die Messrichtung ein. Ziehe das Band auf dem Dach aus oder nutze die Pfeiltasten. Übertrage das abgelesene Maß selbst. Entscheide, welche Fläche für den Regen zählt.
2. Rechne die Planfläche in Hektar um. Bestimme den Zufluss aus Regenspende und Beiwert und wähle das passende Set. Teste auch ein zu kleines Set.
3. Wähle am Materialplatz den Halter aus, bestimme die Befestigungsebene und übertrage das Achsmaß.
4. Übertrage die Absenkung vom Hochpunkt und rechne die Zielhöhe in Meter um. Prüfe, wohin das Wasser bei umgekehrtem Vorzeichen fließt.
5. Vergleiche Profil und Länge. Drehe die Rinne, setze sie mit dem Griff ein und sichere die Verschlüsse. Beachte die Bewegungsmöglichkeit.
6. Berechne die Stutzenachse von der Bezugskante aus. Richte den Abgang aus. Ziehe den Stutzen an den markierten Montagepunkt. Kontrolliere, ob er tatsächlich zur Öffnung passt. Die Markierung folgt der eigenen Einstellung.
7. Lege die Richtung des Versatzes fest. Setze oberen und unteren Bogen ein. Berechne den Rohrzuschnitt. Richte das Fallrohr aus und verbinde die Muffe. Schließe beide Schellen. In der Seitenansicht sind Versatz und Wandabstand leichter zu erkennen. Überlänge an der Aufnahme ist rot gekennzeichnet.
8. Starte die Regenprobe am eigenen Aufbau und stelle eine Diagnose. Verändere versuchsweise die Laubstelle. Mit „Ohne Laub“ kehrst du zur eigenen Anlage zurück. Wähle „Störfall üben“, beobachte den zusätzlichen Fehler, repariere und prüfe erneut. Die letzte Rechnung verwendet ein anderes Dach.

Die Schaltflächen bei „Meine Lösung“ erlauben dieselbe Montage per Tastatur. Beim Ausbau eines tragenden Verbindungsstücks gehen abhängige Teile auf die Ablage zurück. Mit „Rückgängig“ lässt sich die Änderung zurücknehmen. Eine fehlende Vorarbeit kannst du in der früheren Mission nachholen. „Referenz · Hilfe“ verwendet nur für diesen Auftrag die Vorarbeiten nach Plan und wird als Hilfe vermerkt.

## Grenzen

Die Griffe bewegen die Teile entlang geführter Bahnen. Die Lernenden wählen Lage, Richtung und Maße. Es gibt keine freie räumliche Physiksimulation aller Körper. Fehler am Wasserweg werden in Fließrichtung geprüft. Eine frühere Unterbrechung kann weitere Defekte verdecken. Wiederhole die Probe nach jeder Korrektur.

Die Werkstatt zeigt ein verkürztes Schulmodell. Längen, Gefälle und Wasserbewegung sind für die Darstellung unterschiedlich skaliert. Die Setleistungen sind Übungswerte. Die Darstellung liefert keine hydraulische Bemessung, Produktauswahl oder Freigabe für eine Baustelle. Praktische Abnahme mit Fachleuten sowie echte MacBook-, Trackpad- und iPhone-Tests sind offen.

## Lokale Prüfungen

Nach dem statischen Export mit Python, Playwright und Chromium aus dem Projektordner ausführen. Für Bilder jeweils neue Zielordner verwenden.

```sh
python3 -B scripts/qualitaet/rohrmontage.py --bilder ../rohrprobe
python3 -B scripts/qualitaet/regenplaene.py --bilder ../regenplaene
python3 -B scripts/qualitaet/rinnenmontage.py --bilder ../profilprobe
```

Der Durchlauf der Baupläne liest die Zielwerte aus der Aufgabenfassung des Testprofils und bedient die Oberfläche. Er prüft die technische Übereinstimmung von Spiel, Bedienung und Speicher. Eine unabhängige fachliche Prüfung der Zielwerte steht aus. Die Logiktests untersuchen zusätzlich 540 Kombinationen aus Gefälle, Länge, Lot und Stutzenposition sowie die vier Hindernisstellen in jedem Bauplan.
