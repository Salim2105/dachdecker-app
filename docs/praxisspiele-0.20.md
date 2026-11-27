# Individuelle Praxisspiele 0.20.0

Die Werkbankserie aus 0.19 verwendete dieselben Funktionsplätze in allen Lernfeldern. Sie war kein ausreichendes individuelles Handwerkstraining. Die Hauptauswahl für LF2 bis LF17 enthält jetzt eigene Bauteile, Werkzeuge und Arbeitsabläufe. LF13a und LF13b bleiben getrennt. Die fünf bisherigen LF1-Spiele bleiben bestehen.

## Umfang

| Lernfeld | Eigenes Modell und drei Aufträge |
| --- | --- |
| LF2 | Ziegeldach: Latten einteilen, zwölf Ziegel einsetzen, Passstück anzeichnen und schneiden |
| LF3 | Mauerwerk: Fugenversatz, Mörtelbett mit Kelle, Wand und Lot vergleichen |
| LF4 | Beton: Abstandhalter und Bewehrung, Verdichtungsbereiche, Nachbehandlung |
| LF5 | Holz: Anriss, virtuell eingespanntes Werkstück sägen, Abstand zu nasser Fläche |
| LF6 | Putz: Untergrund vorbereiten, Fläche bearbeiten, Schichtdicke kontrollieren |
| LF7 | Dachrinne: Gefälle, Stutzen/Fallrohr ausrichten, Laubstau beseitigen |
| LF8 | Dämmung: Gefache füllen, Luftdichtheitsfugen schließen, Dämmstärke vergleichen |
| LF9 | Schiefer: Deckrichtung, Gebindesteigung, geschützter Befestigungspunkt |
| LF10 | Flüssigabdichtung: Grund vorbereiten, Vlies sättigen, Blasen und Decklage |
| LF11 | Fassade: Konsolen, Hinterlüftungsraum, Zu- und Abluft |
| LF12 | Metall: Kante aufstellen, Festbereich, Dehnweg |
| LF13a | Schornsteinanschluss: Schürze, Nocken, rückseitige Wasserführung |
| LF13b | Reet: Bunde sortieren, Decklage, Ausrichtung und Bindung |
| LF14 | Flachdach: Tiefpunkt/Ablauf, Manschette, Notwasserweg |
| LF15 | Fensterbank: Neigung, Endstücke, Tropfkante |
| LF16 | PV: Dachhaken nach Tragplan, Schienenabstand, Neigung im Sonnenmodell |
| LF17 | Wartung: Schäden finden, Teile ersetzen, Reinigung und Regenkontrolle |

Das sind 17 neue Spiele mit 51 Aufträgen und jeweils zwei festgelegten Aufgabenvarianten. Zusammen mit LF1 umfasst die Hauptauswahl 22 Spiele, 66 Aufträge und 132 Varianten. Alle neuen Vorschaubilder sind Aufnahmen der tatsächlichen App-Modelle.

## Ablauf und Bedienung

„Ausprobieren“ zeigt einen zwölfsekündigen Ablauf mit vier erklärten Arbeitsschritten. Pause, Weiter, Test wiederholen, Tempo und einzelne Schritte stehen bereit. Direkte Aktionen am Bauteil und nummerierte Schaltflächen bedienen denselben Antwortstand. Maße ändern die Bauteilgeometrie; Auswahlfelder setzen beziehungsweise entfernen echte Modellteile.

Die Ursache des sofort beendeten Ablaufs war die Zeitfunktion: Bei `prefers-reduced-motion` lieferte sie unmittelbar den Endwert 1. Jetzt bleibt die vollständige Laufzeit erhalten. Reduzierte Bewegung zeigt diskrete Posen; Kamerabewegungen bleiben reduziert. Auch die alten LF1-Abläufe verwenden die korrigierte Zeitfunktion.

Ohne WebGL erscheint eine ausdrücklich statische Modellansicht mit Bildbeschreibung, Werkzeugen und steuerbaren Erklärungsschritten. Diese Ersatzansicht behauptet keine laufende 3D-Animation.

## Lernstand und alte Versuche

- Neue Spiele haben eigene IDs wie `lf02-praxis`; frühere `lf02-werkbank`-Versuche werden nicht überschrieben.
- Vorhandene alte Versuche erscheinen im Lernfeldkatalog unter „Früheren Werkbankversuch ansehen“. Alte Direktlinks bleiben gültig.
- Die Aufgabendefinition und Variante werden bei Beginn eingefroren. Antworten, Abgaben, Hilfen und aktuelle Aufgabe verwenden weiterhin den bestehenden IndexedDB-Lernspeicher und die Bearbeitungssperre.
- Unveränderte Antworten werden beim erneuten Abspielen nicht nochmals bewertet. „Diese Übung wiederholen“ archiviert den vorherigen Versuch vor dem Wechsel zur anderen Variante.
- Ausprobieren vor der Abgabe bleibt als Hilfe dokumentiert. Erkunden zählt nicht als selbstständiger Erfolgsnachweis.
- Vollständige Sicherungen enthalten die neuen Spielstände über die bestehenden Lernspeicherschlüssel. Wieder herunterladbare öffentliche Modellansichten gehören zum Offline-Paket.

## Aussagekraft der Modelle

Es sind eigene, stilisierte Schulmodelle mit ausdrücklich gegebenen Übungsmaßen. Ein Beispielwert ist keine allgemeine Produktvorgabe. Schichtdicken, Abstände und Bewegungen sind teilweise überhöht, damit sie am Handy erkennbar bleiben. Wasser- und Wärmepunkte veranschaulichen Zusammenhänge; sie sind keine numerische Strömungs- oder Wärmebrückenberechnung. Sichtbare Werkzeuge zeigen den Lernablauf und ersetzen keine reale Maschinenunterweisung.

Die neue Bedienung und die unterscheidbaren Modelle beheben die konkreten Probleme der bisherigen Spiele. Eine schulische Eignung oder bessere Lernergebnisse lassen sich daraus allein noch nicht ableiten. Die Erprobung mit Lernenden sowie auf einem echten Mac und iPhone bleibt gesondert zu dokumentieren.

## Durchgeführte Prüfungen am 26./27. November 2026

- Vollständige bestehende Vitest-Suite bestanden; ergänzte Prüfungen für Aufgabenvarianten, Fehlwerte, Zeitsteuerung und ZIP-Wiederherstellung zusätzlich bestanden.
- Alle 51 neuen Aufträge im Produktionsbrowser über ihre tatsächlichen Bedienelemente gelöst. Zwei manuell angewählte Zwischenstände je Auftrag erzeugen unterschiedliche Ansichten der 3D-Szene. Jede Abgabe bleibt einmal gespeichert.
- Reduzierte Bewegung im Browser über die Systemeinstellung aktiviert: vollständiger zeitlicher Ablauf, manuelle Schritte vor dem ersten Start, Pause, Fortsetzen und erneutes Abspielen geprüft. Auch der bestehende LF1-Verkehrstest springt nicht mehr sofort ans Ende.
- Neustart erhält Antwortentwurf und ausgewählten Auftrag; nummerierte Modellfelder lassen sich über die Tastatur bedienen.
- Browseransichten mit 390, 760 und 1.280 Pixeln, jeweils hell/dunkel und tatsächlicher App-Schriftgröße 130 Prozent geprüft. Zusätzlich unterschiedliche Hoch- und Flachmodelle von LF3, LF7, LF10 und LF16 in schmaler Ansicht geprüft. Keine erkannten abgeschnittenen Bedienelemente.
- Testserver tatsächlich beendet und einen unbekannten Kontrollaufruf fehlschlagen lassen: LF2 und LF17 anschließend offline neu geladen, gespeicherte Entwürfe unverändert wiederhergestellt und Abläufe gestartet.
- WebGL absichtlich deaktiviert: Ersatzansicht geladen, Werkzeuge nur einmal vorhanden, Erklärungsschritte bedienbar, keine verlorenen Eingaben.
- Inhalts- und Medienprüfungen, TypeScript, Lint ohne Fehler, Produktionsbuild und statischer Offline-Export bestanden. Zwei bereits vorhandene Lint-Warnungen in `public/_worker.js` und `scripts/repariere-umlaute.mjs` bleiben bestehen.

Die Browserprüfungen wurden in Chromium unter Linux ausgeführt. Sie sind keine Tests auf einem echten iPhone oder Mac und keine beobachteten Lernendentests.

## Modellansichten

![Sechs tatsächliche Modellansichten aus der App](images/praxisspiele-0.20.jpg)

[Kurze Bildschirmaufnahme aus LF2](images/lf02-ablauf-0.20.mp4). Sie zeigt den tatsächlichen Ablauf im Produktionsbrowser; es ist kein vorgerendertes Lehrvideo.

[Prüfprotokolle](qa/praxisspiele-0.20.json) enthalten die Ergebnisse der automatisierten Browserprüfungen.
