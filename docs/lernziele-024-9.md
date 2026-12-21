# Vom Lernfeld zur Werkstatt und zurück

## Selbst ausprobieren

1. Im LF5-Kurs „Feuchte zuerst konstruktiv vermeiden“ öffnen. Unter „Passend zu diesem Thema“ nennt die Spielkarte den Auftrag „Holz von nasser Fläche abrücken“.
2. Das Spiel öffnen. Laufende Versuche können an einer anderen Station stehen. Bei einem älteren Versuch erst die neue Aufgabenfassung starten, wenn der bisherige Versuch archiviert werden soll. Oben den dritten Auftrag wählen.
3. Am Auflager den Abstand verändern, die Wirkung am Kontakt zum Untergrund beobachten und die Lösung prüfen. Der Link in der Rückmeldung führt in dieselbe Kurseinheit zurück.
4. Eine andere Verbindung zeigt das Beispiel der Holzliste in LF5. Ein Sägeversuch hilft beim Verständnis von Verschnitt. Den Zuschlag für eine Bestellung berechnet man im Spiel nicht. Die Karte ist daher als Vertiefung markiert.

## Zuordnung der 51 Praxisaufträge

Die Nummern bezeichnen die jeweilige Lerneinheit im Lernfeld, etwa 08 für `lf05-l08-e01`. Bei LF7 steht Kapitel und Einheit in jeder Zelle. Die drei Spalten entsprechen der Reihenfolge im Spiel. Beide Varianten haben das gleiche Ziel.

| LF | Erster Auftrag | Zweiter Auftrag | Dritter Auftrag |
|---|---|---|---|
| 2 | 06 Traglatten | 13 Wasser ableiten | 08 Passstück und Deckmaß |
| 3 | 03 Verband | 04 Mörtel | 11 Lot |
| 4 | 11 Betondeckung | 04 Verdichten | 04 Nachbehandeln |
| 5 | 08 Anriss | 08 Sägen | 03 Feuchteschutz |
| 6 | 06 Haftgrund | 05 Putzauftrag | 05 Schichtdicke |
| 7 | K05 E01 Rinne ausrichten | K05 E03 Fallrohr | K01 E01 Wasserweg |
| 8 | 01 Dämmung | 04 Luftdichtheit | 01 Schichtdicke |
| 9 | 04 Deckrichtung | 18 Gebindesteigung | 17 Befestigung |
| 10 | 11 Untergrund | 11 Vlies | 11 Decklage |
| 11 | 03 Lastabtragung | 02 Hinterlüftung | 02 Öffnungen |
| 12 | 01 Scharenkante | 02 Festbereich | 02 Dehnweg |
| 13a | 09 Schürze | 09 Nocken | 03 Wasser ableiten |
| 13b | 06 Reetlieferung | 11 Decklage | 08 Befestigung |
| 14 | 05 Tiefpunkt | 02 Manschette | 05 Notwasserweg |
| 15 | 03 Fensterbank | 03 Endstücke | 01 Tropfkante |
| 16 | 04 Dachhaken | 16 Schienen | 01 Modulneigung |
| 17 | 02 Schäden | 01 Austausch | 01 Reinigung |

Bei den fünf LF1-Spielen bleibt jeweils ein gemeinsames Ziel pro Spiel. Die acht Aufträge der Regenwerkstatt in LF7 behalten ihre bisherigen Einzelziele. Damit zählen die 74 Aufträge aus 23 Spielen für 49 verschiedene Kurseinheiten. Ein Auftrag prüft jeweils einen Teil des Themas. Praktisches Können und Prüfungsreife werden daraus nicht automatisch abgeleitet. Fachliche Abnahme offen.

## Warum es weniger Verweise gibt

Von 402 Einheiten haben 60 einen direkten Zugang zu mindestens einem der 23 Spiele. 49 enthalten bewertete Aufträge, elf dienen ausschließlich der Vertiefung. Die übrigen 342 haben weiterhin ihre Kursaktivität. Die Abdeckungsmatrix in dev.8 zählte 66 Zugänge und 29 Einheiten mit zugeordnetem Nachweis. Es ist kein Spiel entfallen.

13 frühere Verweise entfielen, weil das Spiel die Aufgabe der jeweiligen Einheit nicht behandelt. Dazu gehören die Gipsplattenwahl in der Putzübung, Blitzschutz beim Einstellen der Modulneigung und die Kunststoffbahn im Flüssigabdichtungsspiel. Sieben passende Verweise kamen hinzu. Beispiele sind Gebindesteigung, Schieferbearbeitung und der Notwasserweg. Die Lücken bei den wegfallenden Themen bleiben offen. Erst nach fachlicher Prüfung passende Aufträge zur Materialauswahl, Schadensanalyse oder Montage entwickeln.

## Spielstände und Prüfung

Die frühere Auswertung wies die drei Aufträge eines Praxisspiels dessen erster Einheit zu. Ein eingefrorener alter Versuch behält seine Zuordnung für alle Abgaben. Die bisherigen Antworten und Diagnosen werden nicht umgebucht. Neue Fassungen führen pro Auftrag eine feste Einheit. Beim Auswerten werden diese Angaben mit dem Katalog verglichen. Eine nicht unterstützte Fassung darf keine neuen Lernsignale schreiben.

Für die Browserprüfung nach dem Export ein neues Zielverzeichnis wählen. Die Probe benötigt Python mit Playwright und Chromium.

```sh
probe=$(mktemp -d)
ACADEMY_MATRIX="$probe/matrix" npm test -- lib/__tests__/abdeckung.test.ts
python3 -B scripts/qualitaet/lernziele.py --matrix "$probe/matrix/Abdeckung.json" --bilder "$probe/bilder"
```

Der Test vergleicht die angezeigten Spielkarten mit der Matrix und prüft den Rückweg in LF5. Die inhaltliche Eignung der Zuordnungen erfordert zusätzlich eine Fachprüfung.
