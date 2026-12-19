# Spielwerkstatt 0.23.0

## Umfang

Unter Lernfelder → Lernfeld → Lernspiele stehen neben den bisherigen Spielen zwei neue Einstiege. „Werkplatz öffnen“ zeigt das Modell des Lernfelds. „Dein Spielpfad“ öffnet die Kapitel. Der Link zur letzten Mission kann auch über „Weiterlernen“ aufgerufen werden.

| Bereich | Inhalt |
| --- | --- |
| Werkplatz | 18 animierte 2D-Modelle mit je zwei Aufgaben, einschließlich LF13a und LF13b |
| Spielpfad | 347 vorhandene Aktivitäten aus 86 Kapiteln mit Lösungsversuchen, Lernhinweis, Selbstkontrolle und Fortschrittsanzeige |
| Persönliche Vorschau | Die 18 Modelle im Browser. Der Spielpfad benötigt die App. |

In LF1 wird eine Route geplant, in LF7 ein Regenabfluss berechnet und geprüft und in LF8 eine Deckfläche eingeteilt. Die 15 weiteren Modelle arbeiten jeweils mit zwei Entscheidungen und einer animierten Auswirkung. Die Modelle verwenden vereinfachte Beispiele. Fachliche Freigabe und beobachtete Tests mit Auszubildenden stehen aus.

## Daten und Bedienung

Die statischen Dateien liegen in `public/spielwerkstatt`. Der Betrachter verwendet SVG und unterstützt Pause, Wiederholung, halbes Tempo und Standbilder. Im eingebetteten Modus akzeptiert die App Nachrichten ausschließlich vom aktiven Frame mit gleichem Ursprung. Die App speichert die Modellstände unter `spielmodell-v1-…` und die Missionen unter `spielpfad-v1-…` über ihren vorhandenen Speicher. Die vollständige ZIP-Sicherung berücksichtigt diese Schlüssel. Die separat geöffnete Browservorschau verwendet ihren eigenen lokalen Speicher. Zwischen den beiden gibt es keine Synchronisierung. Modellproben und Selbstkontrollen ergeben keine Prüfungspunkte.

## Privates Mac-Update

`python3 scripts/spielproben/paket.py STAND22 Academy308.zip Spiele23.zip` erstellt das Paket aus der unveränderten Ausgangsfassung 0.22, dem privaten Filmarchiv und den aktuellen Quellen. Die Dateiliste ist begrenzt. Das Paket enthält keine Filme. Mit der vorhandenen Version 0.21 oder 0.22 in `~/Downloads/dachdecker-chatgpt` wird nach dem Schließen der App `bash "$HOME/Downloads/Spiele23/Start.sh"` ausgeführt. Der Installer prüft die Quelldateien, sichert Änderungen unter `~/Library/Application Support/Dachdecker Neu/Updates` und ruft das bisherige Mac-Bauskript auf. Bei einem Fehler stellt er die betroffenen Quellen wieder her, sofern sie seit dem Kopieren unverändert sind. Der Schutz erstreckt sich auf die Quellen. Bei einer Unterbrechung während des Kopierens der fertigen App muss die Mac-Installation gesondert geprüft werden.

Wer die 308 Filme erst danach ergänzen möchte, kann das Originalarchiv in Downloads entpacken und nach dem Schließen der App `bash "$HOME/Downloads/Spiele23/Filme.sh"` ausführen. Die Spielversion bleibt erhalten.

## Prüfung

- 1.902 Tests in 155 Dateien mit `npm test` bestanden. Für die Spielmodelle zusätzlich fünf Tests mit `node --test scripts/spielproben/alle.mjs`, darunter richtige und falsche Entscheidungen, Pause und Wiederholung.
- TypeScript und statischer Produktionsexport bestanden. ESLint meldet zwei bestehende Warnungen in `public/_worker.js` und `scripts/repariere-umlaute.mjs`.
- Chromium hat alle 18 Modelle in der privaten Vorschau bei 390, 760 und 1.280 Pixeln geöffnet. Das heruntergeladene Archiv war bytegleich mit dem Original. Die statisch exportierte App wurde bei 1.280 Pixeln mit allen Modellen und bei 390 und 760 Pixeln mit LF1, LF7 und LF13b geprüft, einschließlich des Wechsels zwischen Modell und Spielpfad. Die LF7-Eingabe blieb erhalten. LF7 und LF13a wurden zusätzlich ohne Netz mit aktiviertem Service Worker geladen.
- Linux-Simulation des Installers mit beiden Ausgangsfassungen, erneutem Start, abweichenden lokalen Dateien, fehlgeschlagenem Bau mit Wiederherstellung sowie nachträglichem Import der 308 Filme. Der echte macOS-Bau, Safari, iPhone und Unterrichtsversuche sind offen.
