# Die private Videobibliothek auf dem Mac

Die Filme liegen außerhalb der App. Der bestätigte Bestand umfasst 864 Originale der fünf Pakete und acht weitere LF4-Filme. Mit 78 zusätzlichen Kopien sind es 950 MP4 mit 872 verschiedenen Inhalten. Für die folgenden Schritte brauchst du nur die Datei `Videopruefung.pyz` in Downloads und Python ab 3.10. Die Datei enthält die Ziele des Lehrplans von dev.19. Sie lädt nichts aus dem Internet und startet keine Installationsprogramme.

## 1. Bestand vergleichen

Beende die App vor der Prüfung. Lasse die aktuelle Bibliothek und die Sicherung an ihren bisherigen Orten. Öffne das Terminal und kopiere diese Zeile hinein.

```sh
python3 -I -B "$HOME/Downloads/Videopruefung.pyz"
```

Der Lauf liest den Ordner `~/Library/Application Support/Dachdecker Neu/Lernvideos/` und vergleicht ihn mit `~/Desktop/Lernvideos.zip`, sofern beide vorhanden sind. Ist nur eine Quelle da, wird diese einzeln geprüft. Pro Lauf entsteht ein neuer privater Ordner `Academy-Privat-…` in deinem Benutzerordner. Der genaue Pfad steht im Terminal. Kein Original wird verändert.

- **Ergebnis.json** enthält zusammengefasste Zahlen je Bereich und zum Gesamtbestand. Zum Abgleich genügt diese Datei. Sie enthält keine privaten Pfade, Titel oder individuellen Zeitpositionen.
- **Privater-Bericht.json** enthält die Prüfsummen, Probleme, inaktive MP4 und geprüfte Wiedergabestände. Behalte ihn auf deinem Gerät.
- **Einheiten.csv** kannst du mit Numbers öffnen. Die 402 Zeilen zeigen die Zuordnung zu den 99 Kapiteln in den 22 Bereichen. Bei mehreren passenden Lerneinheiten bleibt die Zuordnung offen, bis ein eindeutiger Verweis vorliegt. Fachaufgaben und Filmpaare werden gesondert geprüft.

Der Vergleich verwendet SHA-256 und berücksichtigt die Anzahl gleicher Kopien. Geänderte Namen oder Begleitdateien werden zusätzlich gemeldet. Eine MP4 ohne aktiven Verweis bleibt erhalten. Der Bericht weist Übereinstimmungen mit den 112 aktiven Praxisfilmen aus. Aus der Anzahl der Dateien allein lässt sich keine Übereinstimmung mit den fünf ursprünglichen Paketen ableiten.

## 2. Den persönlichen Stand prüfen

Exportiere in der App unter „Lernstand und Sicherungen“ die vollständige persönliche ZIP. Schließe die App. Falls die Datei in Downloads `Mein-Lernstand.zip` heißt, passt dieser Aufruf. Passe sonst nur ihren Dateinamen an.

```sh
python3 -I -B "$HOME/Downloads/Videopruefung.pyz" --lernstand "$HOME/Downloads/Mein-Lernstand.zip"
```

Die Prüfung liest nur die Sicherungsdaten der Lernvideos. Sie prüft Film-IDs, manuelle Verbindungen, Position, gesehene Zeitabschnitte und Abschluss. Vorspulen allein zählt nicht als vollständiges Ansehen. Ohne persönliche ZIP steht die Prüfung der Wiedergabestände auf offen. Die Video-ZIP enthält keinen Ersatz für die persönliche Sicherung. Beide separat sichern. Der Import schreibt keine persönlichen Daten in die App.

## 3. Eine weitere Sicherung erstellen

Wähle einen privaten, möglichst verschlüsselten zweiten Datenträger. Verwende dessen Namen anstelle von `Meine-Festplatte`. Der Zielordner muss bereits vorhanden sein. Verwende keinen synchronisierten Ordner und kein Git-Projekt.

```sh
python3 -I -B "$HOME/Downloads/Videopruefung.pyz" sichern --ausgabe "/Volumes/Meine-Festplatte"
```

Das Werkzeug schreibt eine neue `Lernvideos.zip` samt Prüfsumme in einen eigenen Unterordner. Es liest alle enthaltenen Dateien erneut und vergleicht die Inhalte. Bei einer Ordnerquelle werden auch ältere Fassungen und sonstige reguläre Dateien gesichert. Eine ZIP als Quelle wird bytegenau kopiert. Für die Sicherung ist mindestens die Größe des Ordnerinhalts beziehungsweise der ZIP zuzüglich Reserve nötig. Das alte Archiv bleibt bestehen. Die Meldung zur Sicherung betrifft die Dateikopie. Etwaige Probleme der Kataloge stehen gesondert im Bericht.

## 4. Wiederherstellung in einen neuen Ordner

Bei Bedarf aus der ZIP auf dem Schreibtisch eine eigene App-Bibliothek erzeugen. Das benötigt zusätzlich ungefähr den Platz aller entpackten Medien. Für einen anderen Speicherort kann auch hier `--ausgabe` verwendet werden.

```sh
python3 -I -B "$HOME/Downloads/Videopruefung.pyz" importieren --quelle "$HOME/Desktop/Lernvideos.zip"
```

Mit `--quelle` wird nur diese Quelle gelesen. Für einen zusätzlichen Gegenvergleich kannst du `--vergleich "$HOME/Library/Application Support/Dachdecker Neu/Lernvideos"` anhängen. Der Import kopiert MP4, JPG, WebP und VTT einschließlich inaktiver Fassungen, erhält die Film-IDs und baut die aktiven `katalog.json` für den neuen Pfad auf. Die ursprüngliche ZIP und die bestehende Installation bleiben unverändert. Keine fremden Skripte oder App-Dateien werden installiert. Einträge, die außerhalb des gesicherten Bestands liegen, werden nicht nach Dateinamen geraten. Fehler blockieren die Freigabe. Unvollständige Ordner nicht verwenden.

Nur die neue Mac-Variante „Dachdecker Neu“ ab dev.19 kennt die Auswahl per Startargument. Die App vorher vollständig beenden. Im folgenden Beispiel den Pfad zur neuen App und den ausgegebenen Pfad zum Ordner `Lernvideos` einsetzen.

```sh
open "/Pfad/zur/neuen/Dachdecker Neu.app" --args "--videobibliothek=/Pfad/zur/Kopie/Lernvideos"
```

Die Auswahl gilt für diesen Start. Ein normaler Neustart verwendet wieder die bisherige Filmablage. Das persönliche Profil bleibt dasselbe. Beim Ansehen kann die App wie üblich den Wiedergabestand aktualisieren. Die importierte Kopie nicht verschieben, da der Katalog absolute Pfade enthält. Für ein anderes Ziel erneut getrennt importieren. Die App kontrolliert vor dem Öffnen des Imports die Prüfsummen der freigegebenen Kataloge und erlaubt nur interne Quellpfade.

## Weitere Prüfungen und Grenzen

- Mit `--originale "/Pfad/Originale.txt"` lassen sich die 864 individuellen MP4-Prüfsummen erneut abgleichen. Je Zeile muss zuerst ein SHA-256-Wert stehen. Ein Dateiname dahinter ist optional. Die fünf ZIP-Prüfsummen sind dafür ungeeignet.
- Die Standardprüfung liest die Dateien vollständig, prüft die Containerkennung der verknüpften MP4, die Bildkennung und Dateigrenzen sowie die WebVTT-Zeiten und Texte. Sie nutzt zusätzlich hinterlegte Prüfsummen, sofern vorhanden. Fehlende, veraltete oder widersprüchliche Verweise werden gemeldet.
- Mit `--tief` und lokal vorhandenem FFmpeg samt ffprobe werden die aktiven Videos und Vorschaubilder im **Ordner** dekodiert. Die Prüfung kontrolliert Full HD, Bild und Ton, Laufzeiten und Untertitel. Dieser Schritt kann lange dauern. Zum Prüfen einer ZIP erst eine eigene Kopie importieren und dann deren Ordner mit `--quelle` und `--tief` auswählen.
- Die inhaltliche Richtigkeit von Untertiteln, Bildauswahl und fachlicher Zuordnung braucht eine Sichtprüfung. Ein Fehler oder eine Lücke ist kein Auftrag zum Löschen oder zur Neuproduktion.

Entwicklung im Projekt mit Node.js 24 und installierten Projektabhängigkeiten. Die portable Datei wird mit `python3 -B scripts/baue_videopruefung.py /Pfad/Videopruefung.pyz` an einem neuen Ort erstellt. Die automatisierten Proben stehen in `scripts/test_lernvideos.py`.
