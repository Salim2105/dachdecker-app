# Lernspiele 0.19.0: Ausprobieren, prüfen, verbessern

## Was sich ändert

Die fünf Spiele in LF1 bleiben erhalten. Der sichtbare Funktionstest verwendet jetzt eine eigene Ablaufuhr. Ein positiver Start wird auch beim frischen Einhängen der 3D-Bühne verarbeitet; ein neu aufgebauter Betrachter behandelt diesen Start nicht mehr als bereits abgespielt. Fahrzeug und Person starten bei jeder Prüfung und Wiederholung erneut. Die Person bewegt ihre Beine; beide Verkehrswege werden zeitlich versetzt geprüft. Blockierte Wege lassen die jeweilige Figur vor dem Hindernis halten. Ein sichtbarer Hinweis erklärt diesen Halt.

Der Betrachter bietet **Ausprobieren**, **Pause/Weiter**, **Test wiederholen** und drei Geschwindigkeiten. Der Fortschritt und die aktuelle Prüfphase bleiben sichtbar. Ein Wiederholen des Ablaufs erzeugt keine weitere Bewertung. „Ausprobieren“ vor der Abgabe wird als Hilfe im vorhandenen Versuch gespeichert. Es beantwortet keine Aufgabe und vergibt keine Punkte. Reduzierte Bewegung zeigt das Endergebnis ohne Fahrt; in der bedienbaren Ersatzansicht sind Kontrollschritte einzeln erreichbar.

## Lernfelder und Inhalte

Alle 18 beruflichen Lernbereiche haben einen eigenen Einstieg über **Lernfelder → entsprechendes Lernfeld → Lernspiele**. Die 16 Hauptbereiche und sonstigen Inhalte bleiben bestehen. LF13a und LF13b sind getrennt berücksichtigt; Anhänge und WiSo sind nicht Teil dieser Erweiterung.

Die 17 neuen Spiele haben je drei redaktionell formulierte Aufträge mit zwei Fassungen. Zusammen mit LF1 sind es **22 Spiele, 66 Aufträge und 132 Varianten**. Die zweite Werkbankfassung legt die Teile anders aus; sie prüft dieselben Funktionen. Sie wird ausdrücklich als Wiederholung geführt.

| Lernfeld | Werkbankspiel |
|---|---|
| LF2 | Deckunterlage, Dachkanten und Wasserweg am Ziegeldach |
| LF3 | Mauerablauf, Werkzeuge und Verband |
| LF4 | Schalung, Abstandhalter, Bewehrung und Beton |
| LF5 | Anriss, Holzschutz und Verbindung |
| LF6 | Untergrund, Putzaufbau und Ausführung |
| LF7 | Rinne, Stutzen, Fallrohr und Dehnmöglichkeit |
| LF8 | Gedämmter Steildachaufbau und Feuchteschutz |
| LF9 | Schieferunterlage, Werkzeuge und Deckbild |
| LF10 | Warmdach, Harz/Vlies und Abdichtungskontrolle |
| LF11 | Hinterlüftete Fassade und Last-/Luftwege |
| LF12 | Metalldeckung, Festhafte und Schiebehafte |
| LF13a | Dachkanten und Anschlüsse an aufgehende Bauteile |
| LF13b | Reetvorbereitung, Arbeitshilfen und Kontrolle |
| LF14 | Aufkantung, Entwässerung und bewegliche Details |
| LF15 | Fensteranschlüsse und Fassadenabschlüsse |
| LF16 | PV-Tragpunkte, Ausstattung und Planungskontrolle |
| LF17 | Befund, Maßnahmen und Instandhaltung |

Teile lassen sich direkt in der 3D-Bühne oder über beschriftete Schaltflächen auswählen und auf nummerierte Funktionsplätze setzen. Versetzen verschiebt ein Teil tatsächlich; es erzeugt keine zweite Kopie. Freiräumen und Rückgängig bleiben möglich. Werkstückformen sind schematisch und werden als solche bezeichnet. Die Plätze beschreiben Funktionen beziehungsweise Arbeitsschritte; sie sind keine maßstäbliche Montagezeichnung. Tatsächliche Produktmaße, Systeme und Arbeitsfreigaben werden dadurch nicht ersetzt.

Der Aufbau bekommt sichtbare bewegte Teile und eine Kontrollsonde. Farbige Rückmeldung unterscheidet passende und fehlerhafte Zuordnungen; die Erklärung nennt den Zusammenhang. Es wird keine automatische Beurteilung tatsächlicher handwerklicher Ausführung behauptet.

## Bestehende Daten

Alte Spiel-IDs und eingefrorene Versuche behalten ihre Fassung. Neue Spiele verwenden eigene IDs und dieselbe persistente Speicherung, Bearbeitungssperre, Archivierung und ZIP-Sicherung. Hinweise und Fortsetzung führen zum jeweiligen Lernfeld. Die vorhandenen zehn unabhängigen LF1-Bildwiederholungen bleiben erhalten; eine neue Werkbankantwort erzeugt keine erfundene Antwort auf eine Bildfrage.

Alle Geometrien und zusätzlichen kleinen SVG-Cover sind eigene lokale Medien. Neue Lernspielseiten, Spielcode und Cover gehören zum Offline-Bundle. Es werden keine Konten oder neuen Videoaufträge benötigt.

## Durchgeführte Abnahme

- Vollständige Regression: 150 Testdateien mit 1.862 bestandenen Tests. Nach der abschließenden Ergänzung der Verkehrsrückmeldung bestanden außerdem alle 52 gezielten Werkstatt-, Geometrie- und Oberflächentests.
- Alle neuen Lernzielverweise werden gegen das tatsächliche Curriculum geprüft. Für alle 132 Varianten bestehen Schema- und Musterlösungsprüfungen; alle neuen Versuche lassen sich nach drei Aufträgen unverändert aus dem gespeicherten Format lesen.
- Im Produktionsbrowser wurden in den drei LF1-Aufträgen jeweils sichtbare Szenenänderung, Pause, Fortsetzen, Wiederholen und unveränderte Abgabenzahlen geprüft. Alle drei Aufträge jedes der 17 neuen Spiele wurden mit tatsächlicher WebGL-Szene beantwortet und abgeschlossen.
- Die Werkbank wurde bei 390, 760 und 1.280 Pixeln, Hell/Dunkel und tatsächlich gewählten 130 Prozent Schrift geprüft. Eine Vorschau vor Abgabe blieb ohne Bewertung, ihre Hilfe wurde bei der ersten Abgabe beibehalten. Neuladen erhielt Antworten; ohne WebGL ließ sich der LF7-Auftrag vollständig lösen.
- Nach abgeschlossenem Service-Worker-Download wurde der Testserver tatsächlich beendet. LF10 und LF17 zeichneten ihre Szenen nach erneutem Öffnen aus dem Offline-Bundle, die begonnenen Zuordnungen blieben erhalten; ein ungecachter Kontrollabruf schlug erwartungsgemäß fehl.
- TypeScript, Lint und statischer Produktionsbuild/Export bestanden. Lint enthält nur die zwei bereits vorher vorhandenen Warnungen in anderen Dateien.

Tests auf echten Macs/iPhones und beobachtete Übungen mit Azubis stehen weiterhin separat aus. Veröffentlichung auf der Test-Website nutzt das vorhandene Upload-Skript und Salims Hosting-Anmeldung; ein GitHub-Push allein veröffentlicht die Website nicht.
