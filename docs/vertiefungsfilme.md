# Dachdecker Academy · 478 Vertiefungsfilme

Private Mac-Ausgabe vom 15. Dezember 2026. Die fachliche Freigabe steht aus. Die Filme wurden nicht veröffentlicht. Weder die Testwebsite noch GitHub enthalten die neuen MP4-Dateien.

## Umfang

Die Grundlage bilden die Lerneinheiten der vorhandenen App. Die Serie deckt alle 402 Lerneinheiten in 99 Kapiteln ab. Sie umfasst LF1 bis LF17 einschließlich LF13a und LF13b, die drei Anhänge und WiSo. Die Einheiten verweisen zusammen auf alle 387 Lektionen. Dazu kommen 26 Filme für Fachmathe, je sechs für Deutsch und Englisch, 21 für Zeichnen und 17 zur Prüfungsvorbereitung.

Die 478 Filme dauern zusammen 8 Stunden, 7 Minuten und 44 Sekunden. Die einzelnen Filme dauern rund 49 bis 104 Sekunden. Jeder Film hat fünf Abschnitte mit Einstieg, Zusammenhang, Anwendung, eigener Frage und Auflösung. Der Prüfungsbereich behandelt ausgewählte Situationen und Lernstrategien. Die Kapitelzuordnung belegt die Abdeckung der App-Einheiten. Von 2.183 Einzelfragen sind 1.267 in diesen Einheiten verknüpft. Es gibt keinen gesonderten Film je Prüfungsfrage. Ein Abgleich mit jeder Buchseite war nicht möglich.

Im dunkelblauen Layout zeigen animierte Schaubilder und beschriftete Skizzen die Zusammenhänge. Die Videos nutzen eine variable Bildrate mit bewussten Standzeiten. Die Sprache ist synthetisch, bei den Englischübungen mit englischen Sprachbeispielen. Die Full-HD-MP4-Dateien enthalten H.264-Bild, AAC-Ton, Kapitelmarken und eine Untertitelspur. Der App-Player nutzt die mitgelieferten WebVTT-Dateien und JPG-Vorschaubilder.

## Auf dem Mac

Dachdecker Neu mit ⌘Q beenden. Das Gesamtpaket oder die gewünschten Einzelteile unter Downloads speichern. Eine ZIP-Datei dort per Doppelklick entpacken, falls das noch nicht automatisch geschehen ist. Dann diese Zeile im Terminal ausführen.

```bash
bash "$HOME"/Downloads/Vertiefung-*/Start.sh
```

Der Befehl setzt mindestens einen entpackten Ordner mit dem Namen Vertiefung-… in Downloads voraus. Das Skript findet weitere Teile auch als ZIP in Downloads oder auf dem Schreibtisch. Das Gesamtpaket und die zwölf Teile enthalten dieselben Filme. Die einzelnen Teile können unabhängig voneinander und in beliebiger Reihenfolge installiert werden.

Der Mac benötigt den vorhandenen Projektordner ~/Downloads/dachdecker-chatgpt, Git, Node.js mit npm und Internet für den ersten lokalen App-Build. Das Setup prüft die Kataloge und Medien, erkennt fünf bekannte Quellstände und ruft bei Bedarf das bestehende Skript scripts/install-mac-neu.sh auf. Bei einer abweichenden Quellfassung wird der Patch nicht erzwungen. Der Starter öffnet die App nach erfolgreichem Import. Die Bibliothek liegt außerhalb des Projektordners unter ~/Library/Application Support/Dachdecker Neu/Lernvideos. Bitte frühere Filmquellen für die Wiederherstellung behalten.

In Lernvideos bleiben vorhandene Kurzfilme erhalten. Die neuen Einträge stehen unter Vertiefung. Die Suche berücksichtigt Titel, Beschreibung, Kapitel und Lerninhalt. Der Wiedergabestand lässt sich filtern. Der laufende Film bleibt auch beim Filtern geöffnet. Die App verwendet stabile Filmkennungen und die bisherige Speicherung. Bei Fachmathe führen die sechs Transferfilme zum jeweiligen Prüfungsauftrag, bei Zeichnen zum zugehörigen Zeichenauftrag. Prüfungsfilme führen je nach Thema zu Feldtraining oder Musterlauf.

## Technische Prüfung

- Jeder der 478 Filme wurde vollständig technisch dekodiert. Geprüft wurden Auflösung, Bildzeitpunkte, Tonlänge, Untertitelzeiten und Übereinstimmung der Untertitel mit dem Sprechertext. Zusammengehörige Wörter an Bindestrichen wurden korrigiert. Alle 478 Dateien und alle 478 Untertitel haben jeweils unterschiedliche Prüfsummen.
- Der lokale Medienserver lieferte für sämtliche neuen Filme den angeforderten Bytebereich, die Untertitel und das Vorschaubild. Fremde Anfragen an den lokalen Katalog wurden abgelehnt.
- Chromium mit simulierter Mac-Kennung startete bei 390 Pixeln und 130 % Schrift alle 478 Filme. Die zugehörigen Links, Filmtitel, Full-HD-Breite und Seitenbreite wurden kontrolliert. Zusätzliche Stichproben bei 390, 760 und 1.280 Pixeln in hellem und dunklem Design umfassten Suche, Untertitel und Wiederaufnahme nach Neuladen. Für LF8 wurden auch vollständige Wiedergabe, Abschluss, Neustart und nächstes Kapitel geprüft.
- Der Import mit allen 78 früheren Kurzfilmen ergab 556 Einträge. Getestet wurden auch Neuinstallation, Nachinstallation, wiederholter Import, Wiederherstellung, Platzmangel, beschädigte Dateien, parallele Änderungen, Schreibfehler und Prozessabbruch.
- Alle fünf Varianten des Quellupdates wurden auf den jeweils rekonstruierten Stand angewandt und mit dem aktuellen Quellcode verglichen. Getestet wurden sowohl die große ZIP als auch gemischte ZIPs und entpackte Teile. macOS-Befehle, der native Build und das Öffnen der App wurden für diesen Installationstest unter Linux simuliert.
- Die ZIP-Prüfung aller 13 Archive war fehlerfrei. Die Prüfsummen der einzelnen Filmdateien stehen im jeweiligen lernvideo-kapitel.json.
- Der statische Produktionsbuild einschließlich TypeScript und Export von 85 Seiten, die Inhaltsprüfung und ESLint für die bearbeiteten Komponenten und Importskripte waren erfolgreich. Die Testsuite meldet **1897 bestandene Tests**.

## Was offen bleibt

Ein echter Mac- und iPhone-Test, die fachliche Sichtung der vollständigen Filme und die Erprobung mit Auszubildenden stehen aus. Die Zugangsbeschränkung auf die lokale Mac-App bleibt bestehen. Vor Weitergabe sind die Freigabe sicherheitsrelevanter Aussagen und die Nutzungsrechte zu klären. Der technische Test prüft keine Aussprache oder fachliche Richtigkeit jeder einzelnen Aussage.

## Import im Projekt

Das Werkzeug scripts/praxisvideos/import-vertiefung.cjs entspricht der Datei Import.cjs in den privaten Paketen. Für eine reine Vorprüfung nach dem Entpacken kann es direkt verwendet werden.

```bash
node scripts/praxisvideos/import-vertiefung.cjs "$HOME/Downloads/Vertiefung-Alle" pruefen
```

Ohne das letzte Argument werden Kataloge und Medien installiert. Mit dem Argument zurueck werden die Vorgängerkataloge aus der lokalen Sicherung für die im Paket enthaltenen Bereiche wiederhergestellt. Die App muss zuvor beendet werden. Dabei bleiben Medien, Quellcode und persönliche Lernstände erhalten. Die automatisierten Importtests sind ohne private Videos über `node scripts/praxisvideos/check-vertiefung.cjs` ausführbar.

## SHA-256 der ZIP-Dateien

```
b382b8b50db63bef5261200b90e8a5de52e1314d2aa037ff338e63dd3251a127  Vertiefung-01.zip
dbc075505cabbf159fe0fd74112bea7ac351915a6bf84a28e1ccc37039abf444  Vertiefung-02.zip
e8f827a07f1c25005ddcd04fde2284681cbc06b4823684de6ecb0ad50a0b58ec  Vertiefung-03.zip
eb6b207217583a09253f046fd4bc88920ae45d5e923076a2a046b0d4eceabb59  Vertiefung-04.zip
44b6545b6be95cdfa9b7b604c3a44cd59d7bd6e9543cb6c0bfabae6b2f30d82f  Vertiefung-05.zip
a3433f8a8b048157d88b3cda93f77227c45563e80eb1df8782c725d6729eb76f  Vertiefung-06.zip
7feaef9a523abc8e81de87e2978683bda6200501e6cb88d9480e0eed63f5883d  Vertiefung-07.zip
58d2dad06d9d912de9b28c870b62938dd1dfa0760c68012fd75c445a1843e92d  Vertiefung-08.zip
f64ac748b217ecdea78db0b014d037fec91b49fb54306306d3a3b017d2383541  Vertiefung-09.zip
b3644a40f642bc410d328d093a3e4f90cdff19de7ed937ca126688175b3f5956  Vertiefung-10.zip
8b7f1889208fd0d523aa41775c7b57e46e81c1d8ab251ac7bd4a00701f4f7ee5  Vertiefung-11.zip
a18cc57b8d84424c622297aa07ed293ce09cf4e9dfe974df5a3bd1120aff71af  Vertiefung-12.zip
d8b9d65b81fac8156e77aabb1d14c085fc7a58468c9d59865eda1e7bc8f9de0b  Vertiefung-Alle.zip
```
