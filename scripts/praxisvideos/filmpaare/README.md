# Filmpaare für die private Mac-Ausgabe 0.22

Der vollständige Umfang, die Zuordnungen und der Prüfbericht stehen in [Filmpaare und Spielproben](../../../docs/filmpaare-0.22.md). Die sechs Probefilme gehören zu den 308 Filmen.

## Vorschau mit den ersten sechs Filmen

Die eigenständige Vorschauseite bleibt vom App-Export getrennt. Das private Mac-Paket enthält die sechs Filme mit ihren Untertiteln. Die produzierten Dateien bleiben lokal in `out/`. Die Medien, Modellgewichte und Zwischendateien gehören nicht ins öffentliche Repository.

| Aufgabe im Bestand | Vormachen | Fehleranalyse |
|---|---|---|
| Bildtraining · `bild-flachdach-massnahme` | Wohin läuft der Regen? · 1:12 | Pfütze am Ablauf – Rohr zu klein? · 0:56 |
| Zeichenauftrag · `lf01-037` | Die Mittelsenkrechte konstruieren · 1:13 | Warum treffen sich die Bögen nicht? · 0:58 |
| Rechner · `wasser` | Vom Regen zum Abfluss · 1:27 | Wenn aus Litern Tausende werden · 1:01 |

Die Vorschau verwendet eigene Versuche. Ein früher Aufruf von B bleibt als Hilfe vermerkt. Eine unvollständige Eingabe gilt nicht als Versuch. Die Vorschau vergibt keine Punkte. Die Zeichnung auf Papier wird nicht automatisch bewertet. Geprüft werden die beiden Radien für eine andere Streckenlänge. Die Abflussaufgabe entspricht den Funktionen `regenwasserabfluss` und `ablaufanzahl` in `lib/rechner.ts`. Die Kapazitäten sind Übungswerte für einen vereinfachten Vergleich.

## Vorschau auf einem Entwicklungsrechner

Aus diesem Ordner mit Node.js 24 und geprüften Dateien unter `out/` starten.

```sh
node --test check-server.mjs
node lieferung.mjs
```

Der lokale Server bindet standardmäßig an die Loopback-Adresse auf Port 3044. Das Modul stellt außerdem die Funktion `vorschau` für die vorhandene persönliche Vorschau bereit. Die Anmeldeschranke der Cloud bleibt vor dem privaten Dienst. Der Server selbst bietet keine Anmeldung. Nicht direkt ins öffentliche Netz stellen.

## Produktion der Muster

`inhalte.py` enthält die Zuordnung zu den Aufgaben, Kapitel und Sprechertexte. Die drei Zeichenmodule erzeugen die Bewegungen. Die Tonspur steuert die Kapitellängen. `check.py` prüft die Ergebnisse und erstellt den Katalog und den Bildausschnitt für die Aufgabe. Die Vorschau liest den Katalog beim Öffnen.

Benötigt werden Python 3.12 mit NumPy, Pillow, skia-python 144.1, av 19.1 und piper-tts 1.9.1, FFmpeg mit libx264 und ffprobe, Open Sans im Verzeichnis `OPEN_SANS_DIR` und die deutsche Piper-Stimme Thorsten medium. `PIPER_DE` bezeichnet den lokalen Pfad der ONNX-Datei mit gleichnamiger .onnx.json daneben. Der Export lädt weder Stimmen noch andere Modelle herunter. Für die spätere Veröffentlichung sind fachliche und lizenzrechtliche Freigaben separat zu prüfen.

Für einen Neuaufbau in einem separaten Arbeitsordner mit den hier enthaltenen Skripten gilt folgende Reihenfolge.

```sh
python3 stimme.py
python3 machen.py probe
# Nach Sichtkontrolle der Bildfolgen
python3 machen.py
python3 check.py
node --test check-server.mjs
```

## Prüfung der sechs vorhandenen Muster

- Gesamtdauer 407,6 Sekunden und 32.022.437 Byte für sechs unterschiedliche MP4-Dateien. Full HD mit 25 Bildern pro Sekunde, H.264, deutschem AAC-Ton, eingebetteten Untertiteln, separatem WebVTT und insgesamt 43 Kapiteln.
- FFmpeg hat alle Bild- und Tonspuren vollständig dekodiert. Die 136 Untertitelabschnitte stimmen im Wortlaut mit den Texten überein. Die Laufzeitabweichung zwischen Ton- und Bildspur liegt unter einer Bilddauer.
- Angesehen wurden Standbilder aller Kapitel und Browseransichten. Der technische Toncheck ergab Spitzen zwischen −1,9 und −1,8 dB. Die natürliche Aussprache und Verständlichkeit sind beim Probehören zu bewerten.
- Browserprüfung in Chromium bei 390, 760 und 1.280 Pixeln sowie 100 und 130 Prozent Grundschrift. Alle sechs Filme starten, springen zum gewählten Kapitel und zeigen zuschaltbare Untertitel. Geprüft wurden Hilfekennzeichnung, Neuanfang, Themenwechsel, Dezimalkomma, Fortsetzung nach Neuladen und die Rückkehr zur vorherigen Eingabe.
- Medienauslieferung einschließlich Start- und Endbereichen, ungültigen Bereichen, geschützten Arbeitsdateien und SHA-256 der sechs MP4 geprüft. Das bisherige Paket bleibt separat erreichbar.
- Offen bleiben der persönliche Test, die fachliche Freigabe und Tests auf echten Apple-Geräten. Es wurde keine neue App veröffentlicht.

## Gesamte Serie erstellen

Zuerst die sechs Muster wie oben erzeugen. Danach aus dem Verzeichnis dieses Dokuments arbeiten. Die Daten und Skizzen stammen aus dem zugehörigen App-Checkout mit installierten Node-Abhängigkeiten. Die Dachansichten liegen in `public/dach-medien/v2`. Die Tonproduktion benötigt zusätzlich das lokale deutsche Piper-Modell.

```sh
node katalog.mjs
python3 sprechen.py 0 1 bild zeichnen werk projekt dach praxis rechner
python3 reihe.py 0 1 bild zeichnen werk projekt dach praxis rechner
python3 pruefen.py
python3 paket.py "$QUELLSTAND_478" "$PRIVATER_AUSGABEORDNER"
```

Die ersten beiden Argumente der Ton- und Filmproduktion wählen die Nummer eines Arbeitsprozesses ab null und die Gesamtzahl. Nur für bereits erzeugte Tonspuren rendern. Die erzeugten Dateien und der Prüfcache liegen in den ignorierten Verzeichnissen `out/`, `ton/` und `probe/`. `pruefen.py` merkt sich vollständige Decodierungen pro SHA-256. Bei Bedarf für eine erneute vollständige Prüfung einen leeren Ordner `probe/ok` verwenden. `paket.py` prüft die vollständige Menge der Ziel-IDs gegen den Aufgabenkatalog und bricht bei unvollständiger Zuordnung ab.

Für den Vergleich mit dem vorhandenen 478er-Update enthält `QUELLSTAND_478` nur die zwölf älteren Quelldateien in ihren relativen Pfaden. Das sind `package.json`, `package-lock.json`, `electron/lernvideo-bereich.cjs`, `lib/zeichenSpeicher.ts` und die acht bearbeiteten Komponenten LernvideoKurs, BildWerkstatt, ZeichnenBereich, WerkstattTraining, ProjektWerkstatt, DachErkunden, PraxisTrainer und Rechner. Die beiden neuen Dateien der Komponente FilmPaar werden ergänzt. Die private Ausgabe gehört außerhalb des Repositorys und des Web-Exports.

## Fragen für den persönlichen Test

1. Ist bei jedem Thema nach Film A klar, was du selbst tun sollst?
2. Kannst du die Details am Gerät gut erkennen und der Stimme folgen?
3. Erklärt Film B, wie du einen Fehler beim nächsten Mal selbst erkennst?
