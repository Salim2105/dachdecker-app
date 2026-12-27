# Wiederherstellung auf einem neuen Rechner

Git, Node.js 24 mit npm und für die Inventur Python ab 3.10 verwenden. Ein neuer Ordner schützt ältere Arbeitskopien. Für die neueste Entwicklung den richtigen Zweig auswählen.

```sh
git clone --branch codex/lernverbesserungen https://github.com/Salim2105/dachdecker-app.git Academy-Neu && cd Academy-Neu && git status -sb && git log -1 --format=%H
```

Für den Entwicklungsstand 0.24.0-dev.20 eine separate Arbeitskopie anlegen und den ausgegebenen Commit mit der aufgelösten GitHub-Referenz vergleichen.

```sh
git fetch origin --tags && git worktree add --detach ../Academy-02420 v0.24.0-dev.20
git -C ../Academy-02420 rev-parse HEAD
git ls-remote origin 'refs/tags/v0.24.0-dev.20^{}'
```

Die lokale Vollsicherung `v0.24.0-dev.10` mit `7d24da50f40fe85fdd867569da938fc0ff357eaf` ist die Grundlage für das Update. Bei knappem Speicher bleiben die vollständige Basis, die nachfolgenden Änderungen, Prüflisten und Git-Tags getrennt erhalten. Für die Wiederherstellung in einem frischen Klon der Basis das Update prüfen und nur in einen neuen Ordner auschecken.

```sh
git bundle verify ../Update-024-11.bundle
git fetch ../Update-024-11.bundle refs/tags/v0.24.0-dev.11:refs/tags/v0.24.0-dev.11
git bundle verify ../Update-024-12.bundle
git fetch ../Update-024-12.bundle refs/tags/v0.24.0-dev.12:refs/tags/v0.24.0-dev.12
git bundle verify ../Update-024-13.bundle
git fetch ../Update-024-13.bundle refs/tags/v0.24.0-dev.13:refs/tags/v0.24.0-dev.13
git bundle verify ../Update-024-14.bundle
git fetch ../Update-024-14.bundle refs/tags/v0.24.0-dev.14:refs/tags/v0.24.0-dev.14
git bundle verify ../Update-024-15.bundle
git fetch ../Update-024-15.bundle refs/tags/v0.24.0-dev.15:refs/tags/v0.24.0-dev.15
git bundle verify ../Update-024-16.bundle
git fetch ../Update-024-16.bundle refs/tags/v0.24.0-dev.16:refs/tags/v0.24.0-dev.16
git bundle verify ../Update-024-17.bundle
git fetch ../Update-024-17.bundle refs/tags/v0.24.0-dev.17:refs/tags/v0.24.0-dev.17
git bundle verify ../Update-024-18.bundle
git fetch ../Update-024-18.bundle refs/tags/v0.24.0-dev.18:refs/tags/v0.24.0-dev.18
git bundle verify ../Update-024-19.bundle
git fetch ../Update-024-19.bundle refs/tags/v0.24.0-dev.19:refs/tags/v0.24.0-dev.19
git bundle verify ../Update-024-20.bundle
git fetch ../Update-024-20.bundle refs/tags/v0.24.0-dev.20:refs/tags/v0.24.0-dev.20
git worktree add --detach ../Academy-Aus-Update-20 v0.24.0-dev.20
```

Für die Git-Wiederherstellung werden die zehn Updates in dieser Reihenfolge benötigt. Im kleinen Paket Academy-02420 liegen das gemeinsame ZIP mit den Änderungen und das Skript `Projekt-aufbauen.py`. Als Basis genügt eine der originalen Vollsicherungen `Projekt-0.23.0-4074.zip`, `Academy-0.24.0-dev.7.zip` oder `Academy-0.24.0-dev.10.zip`. Die Vollsicherung neben den entpackten Paketordner legen. Die Anleitung steht in Liesmich.txt.

Die [Rinnenwerkstatt und der Player ab dev.20](docs/rinne-und-filmwege-024-20.md) behalten alte Versuche und persönliche Zuordnungen. Für Schnitt und Schwenkwinkel eine neue Runde mit Aufgabenfassung 5 beginnen.

Der ursprüngliche Versuch aus LF8 bleibt mit seinen vier Fugen lesbar. Zu den zwölf Abschnitten wechselt man mit einer neuen Aufgabenfassung.

Vor der Putzwerkstatt liegt die Lernzielkorrektur in `v0.24.0-dev.9` mit `53601a9c17177644082e507adef1635abb3418a9`. Die neue Haftprobe erfordert einen neuen Versuch. Ältere Spielstände behalten ihre damaligen Aufgaben und Ergebnisse.

Der gesicherte Vorgänger mit der Holzwerkstatt ist `v0.24.0-dev.8` mit `a9f53c026dbe0e356b9860b7e6b247df1d16a16a`. Vor dem Wechsel die persönliche Sicherung lokal aufbewahren. Alte Versuche behalten ihre Aufgabenfassung. In dev.9 erstellte Versuche enthalten zusätzliche Lernziele, die dev.8 noch nicht lesen kann.

Die Verkehrsübung in LF1 ist unter `v0.24.0-dev.4` mit Commit `86b617300a67e2e66c567e4ef44c8221cdb16e05` gesichert. Die vorherige LF7-Werkstatt bleibt unter `v0.24.0-dev.3` mit Commit `7ea1c6296dec2124a2d8302c10ecd8139ec68943` abrufbar.

Die Vorabversion 0.24.0-dev.1 lässt sich getrennt vom weiterlaufenden Entwicklungszweig wiederherstellen. Im Klon zuerst die Tags lesen, dann einen eigenen Arbeitsordner anlegen.

```sh
git fetch origin --tags && git worktree add --detach ../Academy-024 v0.24.0-dev.1
```

Der ursprüngliche Stand 0.23.0 ist im Tag v0.23.0 enthalten. Zum unabhängigen Vergleich in einem anderen Ordner auschecken.

```sh
git worktree add --detach ../Academy-023 v0.23.0
```

Der Commit muss 6e4e4f4e21f7e06235e936da0e86eecbf49135c3 sein. Alternativ ein geprüftes Academy-0.23.0.bundle mit git clone und demselben Zweignamen verwenden. Die Projekt-ZIP lässt sich ohne Git in ein leeres Verzeichnis entpacken. Die Delta-ZIP setzt genau 2c87c0d133ed0ff6d161b59f3f4e5bf00491d052 in einer separaten Kopie voraus.

Die Referenzwerte der sortierten Dateilisten sind für alle 4.074 Dateien `96209187af990cab2c1a36006a94fb9dd455c5166b7bd6a3d13de4b8a5e199e1` und für 83 Änderungen `1389d497a21b5d4b145c9b7a3c52ac6a9d82fcae1edeb33d3b928f891bb0a24a`. Pro Zeile stehen SHA-256, zwei Leerzeichen, relativer Pfad und LF. Sortierung nach Python sorted(), Kodierung UTF-8. Die ZIP-Dateien haben eigene Prüfsummen.

## Start und Prüfung

```sh
python3 -B scripts/test_medien_sichern.py
npm ci
python3 -B scripts/test_academy_medien.py
npm test -- --maxWorkers=3
npx tsc --noEmit
npm run lint
node --test scripts/spielproben/alle.mjs scripts/spielproben/pruefen.mjs scripts/praxisvideos/filmpaare/check-server.mjs
npm run build
npm run export
```

Für den lokalen Entwicklungsserver npm run dev verwenden. Ab dem Dokumentationsstand nach v0.23.0 zusätzlich python3 scripts/medieninventar.py ausführen. Für Archive siehe [Medienregister](MEDIENREGISTER.md). Projekteigene Praxisvideos und Modelle sind enthalten. Die privaten Videoarchive bleiben getrennt. Keine Aktualisierung über alte Installer auf eine neuere Arbeitskopie anwenden.

## Mac und Lernstand

Vor einem Wechsel in „Lernstand und Sicherungen“ die vollständige persönliche ZIP exportieren und privat aufbewahren. App schließen. Alte App und Daten behalten. Die [Videobibliothek separat prüfen und sichern](docs/videobibliothek-024-19.md). Die bestätigten 864 Originalvideos müssen nicht neu produziert werden.

Für einen Mac-Build den geprüften Tag in einem neuen Arbeitsordner verwenden. Mit Node.js 24 dort `npm ci` und `npm run desktop:build:neu` ausführen. Die unsignierte App im neuen Ausgabeordner belassen. Keine alte Installation ausführen und keine App ersetzen. Das persönliche Lernprofil bleibt an die Herkunft gebunden. Bei einem Rechnerwechsel vor einem Import erst die Sicherungsvorschau samt Videoständen und Zuordnungen kontrollieren. Private Sicherungen nie ins Repository übernehmen.
