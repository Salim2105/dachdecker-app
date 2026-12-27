# Medienbestand der Dachdecker Academy

Die Medien aus 0.23.0 wurden mit 0.24.0-dev.1 erneut abgeglichen. Die neuen Übungen verwenden bestehende Medien. Die [direkten Zugänge pro Lernfeld](docs/abdeckung-0.24.md) sind getrennt von den Fachbezügen der Dateien erfasst. Das [maschinenlesbare Register](docs/medienregister.json) beschreibt 3.399 Mediendateien mit 500.744.107 Bytes. Alle SHA-256-Werte stimmen mit der Erstaufnahme überein. Für Dachmodelle und Praxisfilme hat die Prüfung außerdem die vorhandenen Projektkataloge abgeglichen. Die privaten Videoarchive werden getrennt geführt.

## Was zur App gehört

| Bestand | Dateien | Inhalt |
|---|---:|---|
| public/praxisvideos | 345 | 115 MP4 mit je einem WebVTT-Untertitel und einem WebP-Vorschaubild |
| public/dach-medien | 1.061 | Zwei Modellgenerationen mit insgesamt 218 GLB, 842 Renderbildern und einem HDR-Umgebungslicht |
| public/dach-vorschau | 842 | Kleine Offline-Vorschauen für die Dachansichten |
| public/buch | 1.069 | Buchausschnitte. Nutzungsrechte vor Weitergabe prüfen |
| public/lernspiele | 57 | Spielgrafiken und Titelbilder |
| Weitere Orte | 25 | Schriften, Symbole, Dokumentationsbilder und ein LF2-Demofilm |

Die 116 MP4 im Projekt setzen sich aus 112 aktiven Filmen, drei älteren Fassungen für gespeicherte Versuche und einem Demofilm in docs/images zusammen. Von den aktiven Filmen behandeln 104 einzelne Dachdetails und acht Handgriffe der beiden Werkstattpfade Falzziegel und Biberschwanz. Je Modellgeneration gibt es 104 Detailmodelle zu 34 Themen und fünf Übersichten.

Die Einträge unter `dateien` verwenden den relativen Pfad mit Dateiname als Schlüssel. Sie enthalten Dateigröße in Bytes, SHA-256 und bei versionierten Medien die Medienversion. `film` verbindet Bild, Untertitel und Video über den MP4-Pfad mit `praxisvideos`. Dort stehen ID, Fassung, Titel, Status, Kapitelschlüssel, Lernfelder, Dachdetail oder Handgriff sowie, soweit vorhanden, die zugehörigen Aufgaben. Die Kapitel bezeichnen Abschnitte im Film. Unterrichtskapitel müssen im jeweiligen externen Paket separat geprüft werden.

## Verteilung über die Lernfelder

Die Zuordnungen stammen aus den Fachbezügen der Dachdetails in lib/dach3dInhalte.ts und der beiden Werkstattpfade in lib/werkstattInhalte.ts. Ein Thema kann mehrere Lernfelder berühren. Die Zahlen sagen daher weder aus, wie viele unterschiedliche Lektionen abgedeckt sind, noch ob der jeweilige Film bereits direkt in jeder passenden Lektion erreichbar ist.

| Bereich | Aktive Filmbezüge | Bereich | Aktive Filmbezüge |
|---|---:|---|---:|
| LF1 | 5 | LF10 | 35 |
| LF2 | 23 | LF11 | 0 |
| LF3 | 0 | LF12 | 0 |
| LF4 | 0 | LF13a | 38 |
| LF5 | 5 | LF13b | 0 |
| LF6 | 0 | LF14 | 13 |
| LF7 | 20 | LF15 | 16 |
| LF8 | 63 | LF16 | 29 |
| LF9 | 0 | LF17 | 5 |

Anhang 2 erhält zehn Bezüge. Anhänge 1 und 3 sowie WiSo haben hier keinen eigenen Bezug. Insbesondere bei den Bereichen mit null Bezügen lohnt sich vor einer Neuproduktion der Abgleich mit den externen Videos. Eine Null beschreibt nur diesen Praxisfilm-Katalog.

## Private Mac-Bibliothek

**Private Videos ab dev.19** · Laut bestätigtem SHA-256-Abgleich auf dem Mac sind alle 864 Originalvideos der fünf Pakete bytegenau erhalten. Die geprüfte `~/Desktop/Lernvideos.zip` umfasst 950 MP4 mit 872 verschiedenen Inhalten. Darunter sind 78 zusätzliche identische Kopien und acht weitere ursprüngliche LF4-Filme. Der aktive Ordner ist `~/Library/Application Support/Dachdecker Neu/Lernvideos/`. Keine Neuproduktion zur Wiederherstellung. Alle Fassungen privat behalten. Die Bestätigung gilt für die MP4-Inhalte und die ZIP-Integrität. Kataloge, Kapitel, Lernziele, Untertitel, Bilder und persönliche Wiedergabestände benötigen ihren eigenen lokalen Abgleich.

Die folgenden Paketnamen dokumentieren die Herkunft. Die Prüfsummen der fünf ursprünglichen ZIP-Dateien sind getrennt von den einzelnen MP4-Prüfsummen zu betrachten. Die öffentlich registrierten 112 aktiven Praxisfilme werden vor einer gemeinsamen Zählung über den Inhalt verglichen.

## Externe Archive

| Archiv | Erwartete Filme | MP4 laut Übergabe |
|---|---:|---|
| Dachdecker-LF1-4-Blau.zip | 34 | vollständig auf dem Mac |
| Academy-A.zip | 22 | vollständig auf dem Mac |
| Academy-B.zip | 22 | vollständig auf dem Mac |
| Academy478.zip | 478 | vollständig auf dem Mac |
| Academy308.zip | 308 | vollständig auf dem Mac |
| Spiele23.zip | 0 | Quellpaket mit 225.192 Bytes und bestätigtem SHA-256 |

Die alten ZIP-Referenzwerte stehen unter `externeArchive`. Der bekannte Bestand der zusammengeführten Bibliothek steht separat unter `privateVideobibliothek`. Für den Import genügt der Mac-Ordner oder seine ZIP-Sicherung.

- [478 Vertiefungsfilme](docs/vertiefungsfilme.md) umfassen laut Produktionsdokumentation 402 Einheiten in den Lernfeldern, Anhängen und WiSo sowie 76 Filme zu Mathematik, Deutsch, Englisch, Zeichnen und Prüfung.
- [308 Filme in Paaren](docs/filmpaare-0.22.md) behandeln laut Produktionsdokumentation 154 Aufgaben oder Arbeitsschritte aus Bildtraining, Zeichnen, Werkstatt, Projekten, Dacherkundung, Praxisfällen und Rechner. Die Medien liegen laut Übergabe unter `Academy308/medien/`. Die Zuordnung steht in `paket.json`.
- Für die übrigen Serien nennt die Übergabe `lernvideo-kapitel.json` oder `paket.json`. Die neue Prüfung verwendet die aktiven Kataloge der vorhandenen Mac-Bibliothek.

## Prüfung und Wiederherstellung

Im Projektordner mit Python 3.10 oder neuer ausführen. Die Prüfung verwendet nur die Standardbibliothek und braucht keine Internetverbindung.

```sh
python3 scripts/medieninventar.py
```

Dieser Lauf vergleicht die Projektdateien mit dem Register. Fehlende, neue und veränderte Medien führen zu einem Fehler. Der Mac-Bestand wird gesondert als bestätigte Übergabe ausgewiesen. Nur für einen historischen Abgleich der unveränderten sechs ZIP-Dateien gibt es die folgende optionale Prüfung.

```sh
python3 scripts/medieninventar.py --archive "$HOME/Downloads" --vollstaendig
```

Bei mehreren Speicherorten jeweils `--archive "Ordner"` ergänzen. Das Werkzeug sucht direkt in den angegebenen Ordnern. Falsche SHA-256-Werte führen immer zum Fehler. Mit `--vollstaendig` gilt das auch für fehlende Archive. Alle ZIPs werden als Dateien gelesen. Der Test entpackt sie nicht und prüft keine Wiedergabe. Die Medienprüfung ersetzt weder eine Rechteklärung noch einen Wiedergabetest.

Nach einer bewussten Medienänderung zuerst die zugehörigen Projektkataloge aktualisieren. Ein neues Register in eine separate Datei schreiben, Unterschiede fachlich und technisch prüfen und erst dann gemeinsam mit den Medien versionieren.

```sh
python3 scripts/medieninventar.py --erstellen --register docs/medienregister-kandidat.json
```

### Aktuelle private Sicherung

Die [Anleitung für den Mac ab dev.19](docs/videobibliothek-024-19.md) beschreibt den Vergleich von Ordner und ZIP, die getrennte Sicherung aller Dateien, die persönliche Lernstand-ZIP und die Wiederherstellung in einen neuen Ordner. Der Bericht weist für jede der 402 Einheiten die tatsächlich vorgefundenen Verweise aus. Auch ohne die fünf alten ZIP-Dateien funktioniert dieser Weg.

### Historische Einzelarchive

Für eine neue Kopie auf dem Mac im Projektordner `python3 -B scripts/medien_sichern.py` ausführen. Erst den Ordner mit den Original-ZIPs auswählen, dann einen privaten Ordner auf einem zweiten Datenträger. Alternativ mehrere Quellen mit `--quelle "Ordner"` und den Zielordner mit `--ziel "Ordner"` angeben. Es werden nur die sechs genannten Namen direkt in diesen Ordnern geprüft. Das Werkzeug arbeitet lokal, benötigt keine Zugangsdaten und lädt nichts hoch. Ein gewählter synchronisierter Ordner kann von anderen Programmen hochgeladen werden. Daher einen geschützten Speicherort auswählen.

Das Programm prüft Quelle, freien Platz und Kopie und verwendet je Lauf einen neuen Unterordner. Es überspringt abweichende Dateien. Rückgabewert 0 bedeutet vollständige Archivkopie, 2 einen geprüften Teilbestand und 1 einen Abbruch. Nur ein abgeschlossener Durchlauf schreibt den Prüfbericht. Bei Abbruch können unvollständige Dateien zurückbleiben. Die Originale und frühere Kopien bleiben erhalten. Ein gemeinsames Volume ist kein Schutz vor Ausfall des Laufwerks. Nach erneutem Anschließen die Kopie nochmals mit dem oben beschriebenen strengen Befehl für den neu angelegten Unterordner prüfen.



1. Original-ZIPs samt Katalogen unverändert aufbewahren. Einen privaten zweiten Datenträger und eine räumlich getrennte, verschlüsselte Kopie vorsehen. Speicherplatz, Zugriffsrechte, Größenlimits und mögliche Kosten vor Übertragung prüfen.
2. Jeden Speicherort unabhängig mit allen sechs Archiven prüfen und Datum, Ort ohne Zugangsdaten sowie Ergebnis dokumentieren. Keine externe Sicherung allein aufgrund einer Dateiliste bestätigen.
3. Für eine Wiederherstellungsprobe einen leeren privaten Ordner verwenden. Die geprüften Originale dort einlesen, Dateianzahl und Einzelprüfsummen mit den jeweiligen Paketkatalogen abgleichen und Bild, Ton, Untertitel, Vorschaubild und Kapitelzuordnung stichprobenartig je Serie prüfen. Vor einem Import den persönlichen Lernstand exportieren.
4. Rechte je Quelle dokumentieren. Für die Schriften liegt die SIL OFL 1.1 in public/fonts vor, für das HDR-Licht nennt scripts/dach3d/STUDIO.md CC0. Diese Hinweise treffen keine Aussage über die Freigabe der übrigen Medien. Private Pakete gehören außerhalb von public und des Web-Exports.

## Stand 0.24.0-dev.20

[Die 402 Filmübungen](docs/rinne-und-filmwege-024-20.md) verwenden den lokalen Katalog. Das Register enthält keine privaten Film-IDs, Titel, Untertitel oder persönlichen Ergebnisse. Die neue private Tabelle Filmsichtung.csv führt markierte Szenen, Worttreffer und offene Sichtungen je Film zusammen. Im Projekt wurden die 3.399 Mediendateien ohne Abweichungen kontrolliert.

## Stand 0.24.0-dev.19

Der vorgelegte Terminalbericht vom Mac bestätigt einen fehlerfreien Vergleich des lokalen Ordners mit `Lernvideos.zip`. Beide Quellen enthalten dieselben MP4-Inhalte einschließlich Kopien und denselben geprüften Bestand an Medien und Katalogen. Der Ordnerlauf meldete 2.981 gelesene Dateien, die ZIP 3.049. Die Gesamtzahlen schließen weitere Dateien ein. Der Abgleich der registrierten Medien und Kataloge meldete null Fehler und null Hinweise. Für alle 402 Lerneinheiten gibt es mindestens einen gültigen Verweis. Die persönliche Wiedergabeprüfung steht ohne Lernstand-ZIP aus. Die Standardprüfung belegt die technische Zuordnung und die grundlegende Prüfung der Begleitdateien. Vollständige Dekodierung und fachliche Sichtung sind gesonderte Schritte.

Der neu bestätigte lokale Bestand ist oben dokumentiert. Die nachfolgenden Berichte sind historische Prüfungen der damals zugänglichen Cloud-Dateien. Die Aussage über fehlende Originalarchive darf nicht auf den Filmstand des Mac übertragen werden.

## Stand 0.24.0-dev.18

Das Band und der Anriss in LF7 werden direkt im 3D-Modell gezeichnet. Die 3.399 registrierten Projektmedien sind unverändert. Beim erneuten Abgleich der 87 zugänglichen ZIP-Dateien per SHA-256 und Inhaltsverzeichnis ließ sich das separate Spielearchiv bestätigen. Keines der fünf externen Filmpakete war darunter. Auch die gefundenen Projektkopien und Testkataloge belegen keine vollständige Wiederherstellung der laut Übergabe bereits produzierten 864 Filme. Ob Originale in anderen Speicherorten vorhanden sind, bleibt offen. Nächster Schritt ist der lokale Vergleich weiterer Sicherungen mit den bekannten Prüfsummen.

## Stand 0.24.0-dev.17

Der verbesserte Griffweg in LF7 wird zur Laufzeit im 3D-Modell berechnet. Die Inventur bestätigt unverändert 3.399 Projektmedien. Die Aufnahmen zur Bedienung sind separate Browserbilder. Keines der fünf externen Originalarchive konnte aus den 74 beim vorherigen Abgleich geprüften ZIP-Dateien gewonnen werden. Die Zuordnung und Prüfung der 864 Filme bleiben offen.

## Stand 0.24.0-dev.16

Die sechs Werkstätten zeichnen Bewegung und Wasserwege im 3D-Modell. Der Bestand an Filmdateien ist unverändert. Alle 3.399 Projektmedien stimmen mit dem Register überein. Das separate Archiv Spiele23.zip ist bestätigt. Die fünf Originalpakete mit 864 Filmen lagen in dieser Arbeitsumgebung weiterhin nicht vor. Eine Prüfung oder Wiederherstellung dieser Filme ist damit offen.

## Stand 0.24.0-dev.15

Die LF12-Werkstatt berechnet die Bewegung der Blechenden lokal im 3D-Modell. Alle 3.399 Projektmedien stimmen mit dem Register überein. Das Archiv Spiele23.zip ist bestätigt. Die fünf externen Pakete mit 864 Filmen fehlen weiterhin. Die Auswertung der unveränderten Praxisfilme aus dev.13 bleibt im lokalen Begleitpaket verfügbar.

## Stand 0.24.0-dev.14

LF11 stellt Wand, Dämmung, Konsolen, Bekleidung und den schematischen Luftweg lokal in 3D dar. Die 3.399 Mediendateien stimmen mit dem Register überein. Das Spielearchiv ist bestätigt. Die fünf externen Pakete mit 864 Filmen fehlen weiterhin.

**Sichtung der vorhandenen Filme** · Alle 115 MP4 im Praxisordner ließen sich in der Fassung dev.13 dekodieren. 109 der 112 aktiven Filme enthalten mindestens fünf Sekunden mit sehr geringer Bildänderung. Bei den drei aktiven Fassungen in Full HD war der längste Abschnitt höchstens eine Sekunde lang. Die Dateien in dev.14 sind unverändert. Die Auswertung vergleicht viermal je Sekunde die Helligkeit auf einem Raster von 96 × 54 Punkten. Wenn weniger als 0,5 Prozent der Punkte um mindestens 6 von 255 Stufen abweichen, zählt das Intervall als ruhig. Eine gewollte Lesepause oder eine kleine Handbewegung kann so ebenfalls erfasst werden. Die Messung dient der Auswahl für die Sichtprüfung. Die Zeitstellen liegen im lokalen Paket unter Filmpruefung.html und Praxisfilme-02413.csv.

## Stand 0.24.0-dev.13

LF10 erzeugt Anschluss, Roller und Schichten lokal in der 3D-Ansicht. Alle 3.399 Mediendateien stimmen mit dem bisherigen Inventar überein. Spiele23.zip wurde per SHA-256 bestätigt. Für die Wiederherstellung der 864 Filme fehlen weiterhin die fünf externen Archive.

## Stand 0.24.0-dev.12

LF9 erzeugt Schieferfeld, Hilfslinien und bewegliche Überdeckung lokal. Der Vergleich der 3.399 Mediendateien ergab keine Abweichung. Die Prüfsumme von Spiele23.zip stimmt. Die fünf externen Filmarchive fehlen weiterhin.

## Stand 0.24.0-dev.11

Das Dach, die Matten, die Rolle und die Strömungsmarkierungen werden lokal dargestellt. Von 3.399 Mediendateien weicht keine vom bisherigen Inventar ab. Das Spielearchiv stimmt mit der Referenz überein. Alle fünf externen Filmarchive fehlen weiterhin.

## Stand 0.24.0-dev.10

Putzoberfläche, Glättkelle und Messschieber werden lokal als 3D-Modell erzeugt. Die 3.399 Mediendateien stimmen mit dem bisherigen Inventar überein. Das Spielearchiv stimmt mit der Referenz überein. Die fünf externen Filmarchive liegen weiterhin nicht vor.

## Stand 0.24.0-dev.9

Geänderte Kursverweise und neue Rückwege verwenden nur vorhandene Inhalte. Die 3.399 Mediendateien stimmen mit dem bisherigen Inventar überein. Das Spielearchiv stimmt mit der Referenz überein. Die fünf Filmarchive fehlen weiterhin. Aufnahmen zur Bedienprüfung gehören nicht zu den 864 externen Filmen.

## Stand 0.24.0-dev.8

Das Maßband, die Zwingen, das Sägeblatt und die geteilte Werkbank in LF5 werden lokal dargestellt. Der Abgleich der 3.399 Mediendateien ergab keine Abweichung. Die 864 externen Filme bleiben getrennt zu prüfen. Für LF5 ist eine Nahaufnahme mit erkennbarer Bezugskante und Schnittseite vorgesehen.

## Stand 0.24.0-dev.7

In LF4 entstehen Bewehrung, Rüttelnadel und Folienrolle im 3D-Modell. Die Prüfung aller 3.399 Mediendateien ergab keine Abweichung. Für einen Fachfilm zu Betondeckung und Abstandhaltern bleibt der Abgleich der fünf externen Kataloge offen.

## Stand 0.24.0-dev.6

In LF3 berechnet die App Steinreihen, Kelle und Lot auf dem Gerät. Alle 3.399 registrierten Projektmedien stimmen überein. Die fünf externen Archive mit 864 Filmen lagen zur Prüfung weiterhin nicht vor.

## Stand 0.24.0-dev.5

Das Deckfeld in LF2 nutzt lokal berechnete Ziegelprofile und die bereits vorhandenen Materialoberflächen. Alle 3.399 Mediendateien stimmen mit dem Register überein. Der Abgleich der 864 externen Videos bleibt offen.

## Lokale Suche ab 0.24.0-dev.4

Alle 3.399 Projektmedien stimmen weiterhin mit dem Register überein. Keines der fünf externen Originalpakete liegt im aktuellen Arbeitsbereich vor. Im Projektordner mit Python ab 3.10 auch die Unterordner der eigenen Downloads prüfen. Mit `--alle-zips` werden sogar vollständig umbenannte ZIP-Dateien blockweise gelesen.

```sh
python3 -B scripts/academy_suche.py "$HOME/Downloads" --alle-zips
```

Der Befehl liest lokal und schreibt keine Dateien. Weitere Quellordner können als zusätzliche Argumente folgen. Symlinks im Suchordner werden ausgelassen. Nur passende SHA-256-Werte zählen als bestätigte Archive. Katalogdateien werden als mögliche Fundstellen aufgeführt. Die Prüfung umfasst keine Wiedergabe. Die Ausgabe kann private Pfade enthalten.

Für eine Kopie bestätigter Originale optional `--sichern-in` mit einem bestehenden privaten Zielordner außerhalb von Git ergänzen. Das Werkzeug vergibt die ursprünglichen Paketnamen in einem neuen Ordner und prüft die Kopien erneut. Für die anschließende Medienprüfung diesen neuen Ordner als Quelle verwenden.

## Abgleich in 0.24.0-dev.3

Die LF7-Bauteile und die neue Regenprobe werden direkt als 3D-Szene berechnet. Der Bestand an Filmdateien bleibt unverändert.

Erneut 3.399 Mediendateien ohne Abweichung und das Original von Spiele23.zip bestätigt. Keines der fünf externen Videoarchive lag vor. Die 112 aktiven internen Filme bleiben die einzige hier geprüfte Quelle für den Vergleich der Filmdateien. Die Anzahl unterschiedlicher Filme über alle Quellen bleibt offen.

Nach der getrennten Sicherung die unveränderten ZIPs in einem privaten Ordner prüfen. Das Werkzeug benötigt Python ab 3.10, Node.js 24 mit den installierten Projektabhängigkeiten, ffmpeg und ffprobe. Das Ziel muss neu sein und außerhalb von Git liegen. Für mehrere Quellordner die Option --quelle wiederholen.

```sh
python3 -B scripts/academy_medien.py --quelle "$HOME/Downloads" --ziel "$HOME/Academy-Pruefung-0242" --komplett
```

Der Lauf prüft die Archivprüfsummen, Kataloge, Zuordnungen, Filmrollen der 308er-Paare, MP4, Bilder, Untertitel, Auflösung und Ton. Ohne --komplett wird nur die erste Sekunde des Films dekodiert. Abgleich.json listet Abweichungen im Bestand und identische MP4-Dateien nach SHA-256. Ähnlicher Inhalt in zwei unterschiedlichen Kodierungen erfordert Sichtprüfung. Ein Teilbestand ergibt Rückgabewert 2. Unbekannte Zuordnungen oder beschädigte Dateien stoppen den Lauf. Die Archivskripte werden nie ausgeführt.

Den privaten Arbeitsordner mit den Filmen **und** den Zielordner mit den Katalogen behalten. Die Pfade in den Katalogen verweisen auf die Arbeitskopien. Die Option --mac-erstimport ist ausschließlich für eine neue Ablage ohne vorhandenen Lernvideoordner vorgesehen. Sie verlangt alle fünf Originale und vollständige Dekodierung. Vor Einsatz mit persönlichen Daten zuerst an einer separaten Mac-Installation testen. Die Probe mit einem synthetischen Film und dem lokalen Server belegt die technische Verarbeitung dieses Testpakets. Der echte Archivaufbau, der Mac-Import und die fachliche Zuordnung sind weiterhin zu prüfen.
