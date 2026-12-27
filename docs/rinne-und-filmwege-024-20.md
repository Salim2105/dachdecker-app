# LF7 und Übungen zu den Kursfilmen · 0.24.0-dev.20

## Vom Anriss zur Regenprobe

Unter **LF7 → Lernspiele → Vom Aufmaß zur Regenprobe** einen Versuch mit Aufgabenfassung 5 beginnen. Alte Versuche behalten ihre damaligen Aufgaben. Die drei Baupläne heißen Remise, Werkhalle und Lager.

1. In Auftrag 5 wählst du das Profil, legst es ein und sicherst es.
2. In Auftrag 6 misst du von rechts und zeichnest die Achse an. Unter **Meine Lösung** stellst du die Startöffnung her, schneidest die Kontur aus und entgratest die Kante. Das 3D-Profil zeigt die Aussparung an deinem Anriss. Setze den Stutzen am Griff oder mit der Taste ein. Die Aufnahme bestätigt nur den mechanischen Sitz. Prüfe selbst die Planlage.
3. Bei einem anderen Anriss beginnt der Zuschnitt auf einem neuen Übungsprofil. Der Stutzen geht auf die Ablage zurück. Mit **Rückgängig** lässt sich der vorherige Stand zurückholen.
4. In Auftrag 7 zeigen Draufsicht und Seitenansicht den geplanten Anschluss und den beweglichen Rohrweg. Stelle Schwenkwinkel und Montagetiefe mit den Reglern oder Pfeiltasten ein. Beachte den Unterschied zwischen Achsabstand und Platz bis zum Schellenring. Eine Bewegung durch die Wand wird auch dann gestoppt, wenn das Ziel wieder frei wäre. Verringere die Tiefe vor dem Schwenken.
5. Montiere die Bögen, das Rohr und beide Schellen. Prüfe Länge, Lot und Muffe. Die Regenprobe folgt dem eingestellten Rohrweg. Verändere bei einer Abweichung die betroffene Station und prüfe erneut. Die Referenzhilfe und der eingebaute Störfall bleiben vom eigenen Werkstück getrennt.

Die Öffnung entsteht in geführten Schritten. Die Montagetiefe verändert im Schulmodell den geraden Abschnitt zwischen den Bögen. Der Schwenkbereich reicht von −120° bis +120°. Die Hülle des äußeren Rings bestimmt den Platz vor der ebenen Wand. Die Wandplatte hat absichtlich Kontakt. Für die verkürzte Geometrie gelten Modelleinheiten. Freihändiges Schneiden, beliebige Kollisionen einzelner loser Teile, reale Systemmaße und hydraulische Bemessung liegen außerhalb dieses Modells.

## Vom Film zur eigenen Entscheidung

In der Mac-App zeigt eine Einheit mit lokal zugeordneten Filmen **Aus deiner Videothek**. Vom Film kommst du zum Lerninhalt zurück. Eine persönliche Zuordnung hat Vorrang. Fehlt die Kennung, genügt ein Kapitel mit genau einer Einheit. Bei unklaren Zuordnungen kannst du selbst wählen. Die App leitet die Einheit nicht allein aus dem Titel ab.

- **Szene merken** speichert eine Zeitmarke. **Zur Szene** pausiert den Film und springt dorthin. Ein Sprung zählt keine übersprungene Zeit als angesehen.
- **Film anhalten und üben** öffnet die konkrete Aktivität der Einheit. Nach der Rückmeldung kannst du die Lösung ändern und den Zusammenhang in eigenen Worten erklären. Für passende Einheiten führen Links zur Rechnung, Zeichnung, Handwerksanleitung, zum Dachmodell oder zum eingebauten Praxisfilm.
- **Passt zum Lernziel** und **Zuordnung prüfen** halten deine Einschätzung fest. Erneut drücken hebt sie auf. Sie ersetzt keine unabhängige fachliche Freigabe.
- Das letzte Ergebnis, die Zeitmarke und die Einschätzung gehören zu Film, Bereich, Einheit und Übungsversion. Der Kursabschluss und die angesehenen Filmabschnitte bleiben eigenständig. Die vollständige Lernstand-ZIP der App sichert diese Daten zusammen. Offene Eingaben im Filmquiz werden beim Filmwechsel verworfen.

## Abdeckung

Die 402 Einheiten in 99 Kapiteln und 22 Bereichen haben 402 verschiedene Aktivitätskennungen. Es gibt 169 Baustellenfälle, 135 Zuordnungen, 75 Reihenfolgen und 23 Skizzenaufgaben. 93 Einheiten enthalten Rechenaufgaben und 12 Zeichenaufgaben. Für 148 gibt es einen direkten eingebauten Praxisfilm, für 147 ein Dachdetail und für 10 eine Handwerksanleitung. Die Gruppen überschneiden sich. 347 berufliche Einheiten haben zusätzlich einen Spielpfad.

Die private Bibliothek wurde laut Mac-Bericht in dev.19 für alle 402 Einheiten verknüpft. Diese Feststellung betrifft die Katalogkennungen. Die fachliche Passung der einzelnen Originalfilme bleibt zu sichten. Es wurden keine zusätzlichen Originalfilme produziert. Die 254 Einheiten ohne eingebauten Praxisfilm haben einen eigenen Arbeitsauftrag am privaten Kursfilm.

## Persönliche Prüfung auf dem Mac

Vor dem Versionswechsel in der App eine vollständige Lernstand-ZIP exportieren. Die App schließen und die bisherige Installation beibehalten. Im entpackten Paket kannst du den folgenden Befehl bis einschließlich des Leerzeichens hinter `--lernstand` eingeben, deine ZIP ins Terminal ziehen und die Eingabetaste drücken. Der Beispielpfad steht für deine eigene Datei.

```sh
python3 -I -B "$HOME/Downloads/Academy-02420/Videopruefung.pyz" --lernstand "/Pfad/zur/Lernstand.zip"
```

Der Bericht bleibt in einem neuen privaten Ordner. **Einheiten.csv** listet alle Einheiten. **Filmsichtung.csv** zeigt je zugeordnetem Kursfilm die Übung, den Transfer, Worttreffer im Katalog und im Untertitel sowie vorhandene Markierungen und Wiedergabestände. Prüfe zuerst persönliche Zweifel und Filme ohne Worttreffer. Auch bei Treffern den Bildinhalt, die Erklärung und die Übung vergleichen. Synonyme können zu fehlenden Treffern führen. Gleichlautende Begriffe können unterschiedliche Verfahren meinen. Der Vergleich ändert keine Zuordnungen.

Für Sicherung, Import, vollständige Dekodierung und Start mit einer Kopie gilt die [Anleitung zur Videobibliothek](videobibliothek-024-19.md). Bei Verwendung des neuen Pakets den Pfad zur Videoprüfung wie oben einsetzen. Persönliche ZIPs und Berichte bleiben privat. Nur Ergebnis.json enthält zusammengefasste Zahlen ohne Dateipfade.

## Wiederholbare Prüfungen

Nach `npm run export` mit Node.js 24, Python, Chromium und Playwright ausführen. Für den synthetischen Testfilm ist FFmpeg erforderlich. Für jeden Lauf neue Ausgabeordner wählen.

```sh
ACADEMY_MATRIX=/tmp/Academy-Matrix20 npm test -- lib/__tests__/abdeckung.test.ts
python3 -B scripts/qualitaet/regenplaene.py --bilder /tmp/Academy-Regen20
python3 -B scripts/qualitaet/rinnenmass.py --bilder /tmp/Academy-Anriss20
python3 -B scripts/qualitaet/filmwege.py
python3 -B scripts/test_lernvideos.py
```

Die Browserprüfung verwendet simulierte Geräte und einen lokalen Testfilm für die Kurswege. Die reale Mac-Bibliothek, das persönliche Profil, die fachliche Abnahme sowie Trackpad und iPhone bleiben separat zu prüfen.
