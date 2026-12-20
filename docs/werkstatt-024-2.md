# Werkstatt und Lernwege in 0.24.0-dev.2

## LF7 ausprobieren

Unter Lernfelder → LF7 → Lernspiele die Regenprobe öffnen. In Plan 1 zunächst eine abweichende Halterposition oder ein Gegengefälle wählen. Im fünften Auftrag den Griff mit den Pfeiltasten drehen, am Griff zur Traufe ziehen oder antippen und die Verschlüsse sichern. Bei falscher Drehung bleibt die Rinne auf den Böcken. Nach dem Lösen erneut einlegen und sichern. Mit „Mein Aufbau“ die übernommenen Maße ansehen. „Referenz · Hilfe“ verwendet in dieser Mission die Planwerte der vorigen Arbeitsschritte. Sie zählt als Hilfe und lässt die eigene Lösung erhalten.

Der achte Auftrag trennt den Test der eigenen Anlage von einem eingebauten Störfall. Je nach Plan sind dies Gegengefälle, eine unterbrochene Verbindung oder Laub. Den Wasserweg zuerst in Fließrichtung prüfen. Bei mehreren Fehlern kann eine frühe Unterbrechung eine spätere verdecken. Den betroffenen Auftrag erneut öffnen und das eigene Werkstück korrigieren. Die eigenständige Rechnung in Auftrag 2 verwendet die angegebenen Planmaße. So wird ein falsches Aufmaß nicht doppelt gewertet.

Der Stand enthält die Antworten je Auftrag und optional die Ansicht, die letzten 40 Änderungen pro Auftrag und die Auswahl der Referenz. Das Modell wird aus den Antworten neu berechnet. Ältere Spielstände behalten ihre damalige Aufgabendefinition. Neue Versuche verwenden die aktuelle Fassung. Frühere Abgaben und vermerkte Hilfen bleiben erhalten.

Die Montage ist geführt. Die Bewegung vom Bock zur Traufe ist vorgegeben. Weitere Bauteile werden über Griffe und Felder bewegt. Der Wasserweg ist ein didaktisches Modell mit überhöhten Maßen. Freies Montieren sämtlicher Teile, Kollisionsprüfung in allen Blickrichtungen, vollständige Fehlerfortpflanzung, durchgängige vier Spielmodi und fachliche Abnahme stehen aus.

## Browserprüfung

Nach dem statischen Export Python mit Playwright und Chromium verwenden. Für die Bilder einen neuen Ordner außerhalb des Projekts wählen.

```sh
python3 -B scripts/qualitaet/rinnenmontage.py --bilder ../Bilder-LF7-0242
```

Die Probe verwendet ein leeres Profil und prüft bei vier Breiten Tastendrehungen, Einlegen, Verschluss, gespeicherte Ansicht, Neuladen, Hilfe und Rückgängig. Die größere Schrift verwendet 130 Prozent App-Zoom. Browser mit simuliertem Touch und Softwaregrafik können Trackpad, Mac, iPhone und Unterrichtsversuche nur vorbereiten.

## Matrix aller 402 Einheiten

```sh
ACADEMY_MATRIX="$HOME/Academy-Matrix-0242" npm test -- lib/__tests__/abdeckung.test.ts
```

Der neue lokale Ordner enthält Abdeckung.csv für Numbers und Abdeckung.json. Ohne Umgebungsvariable läuft die Prüfung ohne Tabellenexport in der Testsuite. Der Test prüft Ziele, Aufgaben, Erklärungen, Glossar, Aktivitäten, Prüfungsverweise und Spielpfade. Der gespeicherte Vergleich der direkten Verweise macht geänderte Zuordnungen für die Durchsicht sichtbar. Keine automatische Vergabe nach Titelähnlichkeit.

| Direkter Bezug | Einheiten von 402 |
|---|---:|
| Erklärung, Aufgabe und Kursaktivität | 402 |
| Spielpfad der 18 beruflichen Lernfelder | 347 |
| Glossar | 303 |
| Prüfungsnahe Aufgabe nach Lernziel | 175 |
| Praxisfilm | 148 |
| 3D-Dachdetail | 147 |
| Lernspiel | 64 |
| Zeichenaufgabe | 12 |
| Handwerksanleitung | 10 |

Jede Einheit zählt pro Zeile einmal. Mehrere Einheiten können denselben Film nutzen. WiSo und Anhänge haben 55 Kursaktivitäten ohne eigenen Spielpfad. Unter „Zeichenaufgabe“ zählen nur direkt hinterlegte Aufgaben vom Typ draw. Skizzen und Illustrationen stehen separat. Die Spalte Lernvorschlag leitet sich aus der vorhandenen Aktivität ab. Fehlende Verweise sind Prüfaufträge. Die fachliche Eignung, Rechte und externe Filmbestände müssen getrennt beurteilt werden.
