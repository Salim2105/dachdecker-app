# Dachdecker Lernwerkstatt

Lokale Lernapp für die Dachdecker-Ausbildung mit Mac-Oberfläche und offline nutzbarem Web-Export. Bestehende Lernfelder, Schulbuchbezüge und Aufgaben-IDs bleiben erhalten.

Neu in **0.21.0**: [Verstehen, ausprobieren und begründen](docs/praxisspiele-0.21.md). Alle 51 Praxisspiel-Aufträge von LF2–17 erhalten eine Verständnisfrage und eine aufklappbare Erklärung. Viele Maße müssen aus Planangaben hergeleitet werden. LF7 bekommt eine ausgearbeitete Rinnenwerkstatt und eine Montageaufgabe; Beschriftungen lassen sich ausblenden. Alte Versuche bleiben erhalten und können ausdrücklich auf die neue Aufgabenfassung wechseln.

Seit **0.17.1**: [Übungen direkt wiederholen](docs/uebungen-wiederholen-0.17.1.md). Nach einer Quizantwort und am Ende einer Fachwissen-Einheit öffnet „Diese Übung wiederholen“ einen neuen Bearbeitungsversuch. Erste Bewertungen, Wiederholungstermine und frühere Notizen bleiben erhalten.

Seit **0.17.0**: [Themen gemeinsam finden und übersichtlicher weiterlernen](docs/uebersicht-0.17.md) mit einer gemeinsamen Suche, einklappbaren Menügruppen, „Handwerk & Projekte“, passenden Lernverbindungen und dem gemeinsamen Menü „Mehr“ für Darstellung und Service. Die 16 Bereiche und bisherigen Lernstände bleiben erhalten.

Seit **0.16.0**: [Drei überarbeitete Falzziegel-Werkstattfilme mit Mitmachaufgaben](docs/werkstattfilme-0.16.md) zu Anzeichnen, Schneiden und Verlegen. Die neue Fassung verwendet Full HD mit 30 Bildern pro Sekunde und übernimmt im Mitmachmodus die vorhandenen Werkstattaufgaben. Die übrigen 109 Filme und gespeicherten Lernstände bleiben erhalten. Prüfstand und noch offene Erprobungen stehen im Release-Dokument.

Seit **0.15.0**: [Klarere Lerneinstiege und 112 lokal produzierte Praxisvideos](docs/lernwerkstatt-0.15.md) mit genauer Fortsetzung auf der Startseite, vier Projekteinstiegen, drei Mathegruppen und getrennt schaltbarem deutschem Sprecher und Untertiteln.

Seit **0.14.0**: [Überarbeitetes 3D-Lernstudio](docs/dach3d-studio-0.14.md) mit einer großen Modellansicht, begleitenden Lernschritten, weicheren Kamerabewegungen und neu erzeugten Dachmodellen und Renderansichten.

Seit **0.13.0**: [Drei Lehrdächer zum Erkunden](docs/dach-entdecken-0.13.md) mit 34 Detailthemen, zwei Ziegeldeckungen, 68 Kontrollfragen und getrennten Offline-Dachpaketen.

Seit **0.12.0**: [Handwerkliches Werkstatttraining für Falzziegel und Biberschwanz-Doppeldeckung](docs/werkstatttraining-0.12.md) mit 20 Einheiten, 40 aktiven Übungen, 20 Wiederholungsaufgaben und zwei Praxisblättern.

Seit **0.11.0**: [Zusammenhängende Prüfungsfälle, Fahrplan, Prüfungs-Mathe, Praxisblätter und Kompetenznachweise](docs/pruefungsvorbereitung-0.11.md) für das erste Trainingsprofil HWK Dortmund · Dachdeckungstechnik. Der amtliche Abgleich ist offen.

Seit **0.8.0**: [16 direkte Bereiche, übersichtlichere Einstiege und ein vollständiges Handy-Menü](docs/lernwerkstatt-0.8.md).

Seit 0.7.1: [Anklickbare Fachwörter mit Skizzen und gezielte Fehlernacharbeit](docs/lernwerkstatt-0.7.1.md). Dazu kommen die [Prüfungsstufen für alle Lernbereiche, gemeinsame Tagesrunde, zehn Aufbau-Matheeinheiten, sechs Baustellenprojekte und 24 Bildaufgaben aus 0.7](docs/lernwerkstatt-0.7.md). Die bisherigen [402 kurzen Fachwissen-Einheiten und Sprachwerkstätten](docs/lernwerkstatt-0.4.md) und [illustrierten Lernwelten](docs/gestaltung-0.3.md) bleiben erhalten.

Für Kollegen mit iPhone: [Test-Link ohne Anmeldung erstellen](docs/kollegen-probe.md) mit `bash scripts/probe-teilen.sh`.

## 16 direkte Bereiche in vier Menügruppen

| Menügruppe | Bereiche |
|---|---|
| Mein Lernen | Übersicht · Tagesrunde · Gezielt weiterüben · Lernstand & Sicherungen |
| Wissen & Fächer | Lernfelder · Fachmathe · Deutsch fürs Handwerk · Baustellenenglisch · Fachbegriffe |
| Üben & Praxis | Quiz & Aufgaben · Bildtraining · Zeichnen · Handwerk & Projekte · Praxisfälle |
| Prüfung & Werkzeuge | Prüfungen · Rechner |

Auf dem Mac scrollt die Seitenleiste unabhängig von der Aufgabe. Menügruppen lassen sich einzeln aufklappen; alle 16 Bereiche bleiben direkt erreichbar. Die gemeinsame Themensuche steht auf der Startseite und über „Suchen“ bereit. Auf dem Handy öffnen „Start“, „Heute“ und „Lernstand“ die wichtigsten Seiten; „Bereiche“ öffnet die geordnete Navigation über der aktuellen Aufgabe. Schriftgröße, Hell/Dunkel, Rückmeldungen und Erprobungsbogen stehen unter „Mehr“.

Rechner und Begriffshilfe öffnen sich neben der Aufgabe. Indexierte Lernstände, Prüfungen, Vektorzeichnungen und Fotos liegen auf dem Gerät. Vollständige Sicherungen sind ZIP-Dateien; ältere JSON-Sicherungen bleiben importierbar. Es gibt keine Konten oder Cloud-Synchronisierung.

## Auf dem Mac aktualisieren

Die App vollständig beenden. Im bisherigen Projektordner ausführen:

```bash
cd ~/Downloads/dachdecker-chatgpt &&
(git restore -- public/sw.js 2>/dev/null || true) &&
git pull --ff-only origin codex/lernverbesserungen &&
bash scripts/install-mac-neu.sh
```

Das Installationsskript baut **Dachdecker Neu.app** und legt sie unter `~/Applications` ab. Lernstände liegen außerhalb des Programmpakets und bleiben bei einem Update erhalten. Vor größeren Updates unter „Lernstand & Sicherungen“ eine vollständige Sicherung erstellen. Die alte App ist ein eigener Speicherbereich; Daten zwischen beiden Apps über Export/Import übertragen.

Falls eine ältere Version beim Aktualisieren lokale Änderungen an `public/sw.js` meldet: `git restore -- public/sw.js` ausführen und erneut aktualisieren. Die Datei wird generiert und in neuen Versionen nicht mehr von Git verwaltet.

## Entwickeln und prüfen

Node.js 24 LTS und npm verwenden:

```bash
npm ci
npm run dev
```

Die Entwicklungsadresse steht im Terminal. Prüfungen:

```bash
npm test
npx tsc --noEmit
npm run lint
npm run studio:check
npm run games:check
npm run build
npm run export
```

`npm run export` erzeugt `out/` für die lokale Mac-App. Den normalen Build und den Export nacheinander ausführen, da beide `.next/` verwenden. `npm run desktop:build:neu` baut auf macOS die unsignierte App. HEIC-Fotos werden dort lokal über den fest begrenzten Electron-IPC und `/usr/bin/sips` umgewandelt.

## Inhaltspflege und nächste Abnahme

Die LF7-Einheiten stehen in `content/lf07/lernwerkstatt.ts`, alle weiteren redigierten Einheiten in `content/lernwerkstatt/`. IDs, Inhaltsversion, Lernziel, Quelllektionen, Kontrollaufgaben und Aktivität sind ausdrücklich zugeordnet. Verknüpfungen dürfen passende Aufgaben aus anderen Lernfeldern verwenden. Quellenlektionen und bestehende Aufgaben-IDs bleiben erhalten. Frühere Notizen und Lernstände sind im Kursarchiv lesbar.

Fachmathe und Sprache stehen in `lib/matheGrundlagen.ts`, `lib/matheAufbau.ts` und `lib/sprachWerkstatt.ts`. Projekte und Bildaufgaben stehen in `lib/bauprojekte.ts` und `lib/bildtraining.ts`. `lib/review.ts` und `lib/reviewTasks.ts` verbinden ihre dauerhafte Wiederholung; `lib/lerndiagnose.ts` erzeugt zusätzliche Übungshinweise aus jüngsten Antworten. Der [Erprobungsmodus](docs/ERPROBUNG.md) unterstützt echte beobachtete Tests; tatsächliche Erprobungen mit Azubis stehen noch aus.

[Funktionsabnahme und Lernendentest](docs/lernwerkstatt-abnahme.md) · [Mac-App](docs/desktop-app.md) · [Quellenstand](docs/FACHLICHER-PRUEFSTAND.md)
