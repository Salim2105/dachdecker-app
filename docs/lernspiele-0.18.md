# LF1-Lernspiele – Version 0.18.0

## Einstieg und Umfang

Im bestehenden Lernfeld **LF1** öffnet der neue Button **„Lernspiele“** die eigene Spieleseite. Die Startseite, Lerntexte, Kapitel, Übungen und 16 Hauptbereiche behalten ihre Gestaltung. Der Rückweg öffnet wieder das ursprüngliche Lernfeld; angefangene Einheiten bleiben gespeichert.

Fünf Spiele enthalten insgesamt 15 Aufträge mit je zwei geprüften Varianten:

| Spiel | Eigene Handlung |
|---|---|
| Lieferung ohne Chaos | Zwei Einrichtungen auf verschiedene zulässige Flächen setzen und Verkehrswege frei halten. |
| Gefahr zuerst lösen | Gefahren markieren und wirksame Maßnahmen zuordnen. |
| Vom Plan zum Baukörper | Maßstab rechnen, Einheit wählen und reale Gebäudelänge einstellen. |
| Der rechte Winkel | Punkt C versetzen und die Kontrollstrecke bestimmen. |
| Ausladung und Traglast prüfen | Radius einstellen, Schulungstabelle lesen und zwischen Heben, Nichtheben und Klären entscheiden. |

Die native interaktive Bühne verwendet eigene Toon-Geometrien, Kameraansichten und durch Eingaben gesteuerte Animationen. Das Anime-Porträt ist eine eigene erzeugte Begleitillustration; die fünf Cover sind eigene reproduzierbare Blender-Renderings. Cover und Porträt ersetzen keine interaktive Szene. Für den Betrieb sind keine Kling-Aufträge, Konten oder fremden CDNs nötig.

Die kleinere, bedienbare Ersatzansicht verwendet dieselben fachlichen Angaben und Antworten, wenn WebGL oder der Grafiktreiber ausfallen. Alle Aufgaben sind über beschriftete Schaltflächen und Eingabefelder bedienbar; präzises Ziehen ist nicht erforderlich. Kameraaktionen, reduzierte Bewegung, optionale kurze Rückmeldetöne und Rückgängig stehen bereit.

## Antworten, Hilfen und Sicherung

Die Aufgabenfassung und Variante werden pro Versuch eingefroren. Eingaben, Positionen, Auftragsauswahl und Abgaben bleiben auf dem Gerät erhalten. Erste Abgaben werden nie durch Korrekturen ersetzt; eine Korrektur nach Erklärung zählt nicht als unabhängiger Abruf. Beim erneuten Prüfen derselben Antwort wird kein zusätzlicher Versuch erzeugt.

**„Diese Übung wiederholen“** sichert zuerst den vorherigen Versuch dauerhaft und öffnet dann die andere Variante. Archiv und aktuelle Antworten sind in vollständigen ZIP-Sicherungen enthalten. Vorhandene oder zukünftige unlesbare Fassungen werden nicht automatisch überschrieben.

Die Spiele verwenden eine gemeinsame Bearbeitungssperre. Nach deren Erwerb wird vor dem Öffnen eines Versuchs der aktuelle IndexedDB-Stand gelesen. Eigene Journale pro Spiel speichern Auswertung und Deduplizierungskennungen zusammen; ältere Tab-Caches können dadurch weder einen neuen Spielversuch noch die gemeinsamen bisherigen Lernhinweise ersetzen. Browser ohne Web Locks erhalten den vorhandenen Hinweis zur Bearbeitung in einem Fenster.

Zehn eigenständige Bildaufgaben ergänzen die Tagesrunde. Sie benötigen keine laufende 3D-Szene. Eine Spielantwort beantwortet keine andere Bildaufgabe; Auswertung und Hilfeverwendung bleiben den tatsächlichen Abgaben zugeordnet. Fachwissenzähler und praktische Kompetenznachweise werden nicht durch bloßes Erkunden erhöht.

Die kleinen Spielgeometrien entstehen im Programmcode. Bedienung, Spielcode und kleine Illustrationen gehören deshalb zum üblichen Offline-Bundle; es gibt in dieser Fassung keine zusätzlichen großen Modellpakete. Der Service Worker schließt künftige Dateien unter `/lernspiele/modelle/` vorsorglich vom automatischen Grunddownload aus.

## Fachlicher Rahmen

Die Szenarien verwenden ausdrücklich formulierte Schuldaten, vorgegebene Flächenfreigaben, Rechentoleranzen und eine eigene Schul-Traglasttabelle. Mehrere zulässige Platzierungen werden akzeptiert. Leere, ungültige oder unvollständige Werte werden nicht als korrekte Rechnungen ausgegeben. Unbekannte Lasten und nicht abgedeckte Tabellenradien müssen geklärt werden; aus Zwischenwerten wird keine Traglast erfunden.

Eine richtige digitale Entscheidung bestätigt die jeweils geprüften Kriterien. Praktische Ausführung, eine reale Gefährdungsbeurteilung oder eine Kranfreigabe werden dadurch nicht bescheinigt.

## Reproduktion und Abnahme

- `npm run games:check` prüft alle 30 Musterlösungen und die Integrität und Größenbudgets der eigenen Illustrationen.
- Der Generator `scripts/lernspiele/build-previews.py` erstellt die fünf Cover; Aufruf und Materialstand stehen daneben in der README.
- Inhalts-, Fachlogik-, Speicher-, Review- und Oberflächentests prüfen unter anderem fehlerhafte Einheiten, alternative Anordnungen, Neustart, Hilfen, idempotente Auswertung, Archivsicherung und Speicherfehler.
- Die Veröffentlichung erfordert außerdem TypeScript, Lint, Produktionsbuild, statischen Export und Browserprüfungen einschließlich Offline-Betrieb.

Tatsächliche iPhone-/Safari-Leistung und beobachtete Übungen mit Azubis müssen auf den jeweiligen Geräten beziehungsweise mit Lernenden erprobt werden. Automatisierte Desktop-Browserprüfungen werden davon getrennt dokumentiert.

### Durchgeführte Prüfung am 25./26. November 2026

- Der vollständige Regressionstest bestand mit 149 Testdateien und 1.703 Tests. Nach der abschließenden Korrektur des direkten Spielwechsels bestanden alle sechs Oberflächentests einschließlich des neuen Tests zum Erhalt getrennter Entwürfe.
- TypeScript, Lint ohne neue Warnungen, Produktionsbuild, Inhalts-/Medienprüfung und statischer Export bestanden. Die beiden vorhandenen Lint-Warnungen außerhalb der neuen Spiele bleiben unverändert.
- Alle fünf Spiele wurden mit beiden Varianten bearbeitet; erste Fehler, Korrekturen, Wiederholung, Archiv und unveränderte alte Lernstände wurden geprüft.
- 36 Browserkombinationen aus Katalog und fünf Spielen bei 390, 760 und 1.280 Pixeln, Hell/Dunkel und tatsächlich gewählten 130 Prozent Schrift zeigten keine abgeschnittenen Spielinhalte. Der zusätzliche Offline-Hinweis passt nach Korrektur ebenfalls bei 390 Pixeln und 130 Prozent in beide Farbdarstellungen.
- Reale Zeigerkoordinaten bei 130 Prozent sowie zwei Browserfenster mit veraltetem Speicherstand wurden separat geprüft. Die gemeinsame Sperre erhält alte Antworten und Auswertungen. Direkte Spielwechsel behalten dieselbe Sperre, während der Aufgabeneditor gezielt je Spiel erneuert wird.
- Tastaturplatzierung, Fokus, Escape, Grafik-Kontextverlust und das vollständige Beantworten aller fünf Spiele ohne WebGL bestanden im Chromium-Browser.
- Nach vollständig abgeschlossenem Service-Worker-Download wurde der Testserver tatsächlich beendet. Alle fünf Spiele ließen sich mit unveränderten Entwürfen neu laden und zeichneten ihre WebGL-Szene aus dem Offline-Bundle. Eine zusätzlich offline geänderte Kranangabe blieb nach erneutem Laden erhalten. Ein ungecachter Kontrollabruf schlug erwartungsgemäß fehl; das Browser-Statussymbol allein diente nicht als Nachweis.

Diese Prüfungen ersetzen keine Erprobung auf einem echten Mac oder iPhone. Website-Veröffentlichung erfolgt über das vorhandene Upload-Skript mit Salims Hosting-Anmeldung.
