# Lernvideos in der lokalen Mac-App

Die bestehende Mac-App **Dachdecker Neu** zeigt den Abschnitt **Lernvideos** in einem Lernfeld, sobald dort ein lokal importierter Katalog vorhanden ist. Die Lernvideos sind als private Vorschau mit ausstehender fachlicher Freigabe gekennzeichnet.

Der Kapitelwechsel, die Wiedergabeposition und die tatsächlich abgespielten Abschnitte werden getrennt gespeichert. Vorspulen allein schließt ein Kapitel nicht ab. Die Übersicht zeigt bearbeitete Kapitel und den Gesamtfortschritt. Die Wiedergabe verwendet die Videooriginale direkt aus dem Exportordner. Der Import erzeugt pro Video ein JPEG-Vorschaubild mit dem eingebauten FFmpeg-Encoder und bereitet passende VTT- oder SRT-Dateien oder vorhandene eingebettete deutsche Textuntertitel als WebVTT auf. Vorhandene WebP-Vorschaubilder aus früheren Importen bleiben lesbar. Bei einem Export ohne Untertitel zeigt der Player diesen Stand an.

## Lernfelder und zusätzliche Fächer

Die Kataloge liegen getrennt nach Bereich vor. LF13a und LF13b behalten ihre eigenen Einheiten. Die Seiten der Anhänge und WiSo nutzen dieselbe Zuordnung wie die Lernfelder. In Fachmathe, Deutsch und Englisch steht die Sammlung in der Themenübersicht. Während einer laufenden Prüfung wird kein Film in die Aufgabe eingeblendet. In „Prüfungen“ öffnet man die Sammlung bei den Musterfällen vor dem Start. Zeichnen führt vom Film zur Aufgabenauswahl.

| Bereich | Kennung | Beispiele für `einheitId` |
| --- | --- | --- |
| Lernfelder, Anhänge und WiSo | `lf01` bis `lf17` mit `lf13a` und `lf13b`, `anhang1` bis `anhang3`, `wiso` | Einheit aus dem jeweiligen Lernplan |
| Fachmathe | `mathe` | `pythagoras`, `prozent`, `aufbau-trig`, `flaecheneinheiten` |
| Baustellenenglisch | `englisch` | `masse`, `werkzeuge`, `nachfragen` |
| Deutsch fürs Handwerk | `deutsch` | `grenzwoerter`, `uebergabe` |
| Prüfungsvorbereitung | `pruefung` | `feldtraining`, `muster-a` |
| Zeichnen | `zeichnen` | `massstab` |

`node scripts/import-lernvideo.mjs /Pfad/zum/Export mathe` importiert beispielsweise einen Mathekatalog. Für Fachvideos darf `kapitelId` entfallen. `einheitId` muss zum Fach gehören, damit die App die Übung verlinkt. Aus dem Katalog werden keine frei wählbaren URLs übernommen. Der Import ersetzt den Katalog eines Bereichs, daher enthält der Export alle gewünschten Filme dieses Bereichs.

Die beiden fertigen Academy-Pakete A und B haben einen eigenen lokalen Import. Dieser speichert die geprüften MP4s, JPEGs und WebVTT-Dateien im privaten App-Ordner und benötigt kein FFmpeg auf dem Mac. Er bewahrt die bisherigen Kataloge unter `Sicherungen`. Der reguläre Import eigener Originale aus dem Exportordner bleibt separat verfügbar.

## Import und Zuordnung

Der Import benötigt Node.js und FFmpeg mit `ffprobe`. Für LF1 prüft er genau acht Videos, die Auflösung, die tatsächlichen Laufzeiten, die Dateigrößen und den freien Platz für die Vorschau. Die Suche schließt Unterordner ein und erkennt die Endungen MP4, M4V, MOV und WebM. Falls der eingestellte Ordner keine passenden Videos enthält, bietet das Mac-Skript eine Ordnerauswahl an. Die Titel und Beschreibungen stammen aus den Produktionsangaben oder den Videometadaten. Fehlt der Titel, wird der Originaldateiname ohne Endung angezeigt.

Für Reihenfolge, verbindliche Zuordnungen oder separate Untertitel ist im Exportordner eine optionale `lernvideo-kapitel.json` möglich. Dieser Eintrag zeigt das Format. Für LF1 enthält die Datei acht Einträge mit ihren tatsächlichen Dateinamen oder Pfaden relativ zum Exportordner.

```json
{
  "videos": [
    {
      "datei": "Originaldateiname.mp4",
      "titel": "Originaltitel",
      "beschreibung": "Beschreibung aus der Produktion",
      "kapitelId": "lf01-k01",
      "einheitId": "lf01-l02-e01",
      "untertitel": "Originaldateiname.de.vtt"
    }
  ]
}
```

Der Import schreibt die zentrale Konfiguration mit allen Videodaten unter `~/Library/Application Support/Dachdecker Neu/Lernvideos/<Lernfeld-ID>/katalog.json`. Für eindeutige LF1-Titel bietet die App bestehende Lerneinheiten an. Unklare Titel lassen sich im Player unter **Lerninhalt zuordnen** verbinden. Für künftige Lernfelder kann dieselbe Technik verwendet werden. Dazu den jeweiligen Exportordner und die Lernfeld-ID an den Import übergeben, zum Beispiel `node scripts/import-lernvideo.mjs /Pfad/zum/Export lf02`.

Die Medien liegen außerhalb von Git, `public` und dem statischen Export. Die Mac-App liefert sie über ihren vorhandenen Server auf der lokalen Loopback-Adresse und lädt Videodaten erst nach der Kapitelauswahl. Das App-Update verwendet dieselbe App und denselben Lernspeicher wie zuvor. Der statische Webexport enthält weder den Videokatalog noch die acht Videos, Vorschaubilder oder Untertitel.

## Prüfung

- Die bestehende Suite mit **1.893 Tests** ist bestanden. TypeScript, Lint und der statische Produktionsbuild sind bestanden. Lint meldet zwei bestehende Warnungen.
- Der Import wurde mit acht lokalen Testeinträgen aus einem vorhandenen Full-HD-Praxisvideo des Projekts geprüft. Der Import ermittelte 83,87 Sekunden je Testdatei, insgesamt 175,9 MiB sowie vorhandene Untertitel und schrieb acht Vorschaubilder.
- Chromium bei **390 und 1.280 Pixeln**. Vorschauen, Kapitelzuordnungen, Wiedergabe, Untertitel, Weiterschalten und gespeicherter Wiedereinstieg wurden geprüft. Auf Desktop wurden alle acht Testeinträge abgespielt. Bei **760 Pixeln** wurde der Abschluss nach vollständiger Wiedergabe mitsamt dauerhaftem Gesamtfortschritt geprüft.
- Die erweiterte Ordnersuche wurde mit acht Testdateien in verschachtelten Ordnern, drei Dateiendungen und einer Untertiteldatei neben dem Video geprüft. Ein leerer Ordner liefert die Rückmeldung für die lokale Ordnerauswahl.
- Der lokale Server lieferte Teilbereiche aller acht Videos. Direkte Anfragen ohne Herkunft aus der App sowie Anfragen an den Webexport lieferten keine private Datei.
- Die Produktionsdateien und das installierte Mac-Programm waren aus der Entwicklungsumgebung nicht erreichbar. Originaltitel, genaue Zuordnung, tatsächliche Größe, Untertitelbestand und Wiedergabe dieser acht Dateien müssen mit dem Import auf dem Mac bestätigt werden. Die Vollbildanfrage ließ sich im Browser ohne sichtbares Fenster nicht abschließen. Das native Vollbild bleibt auf dem Mac zu prüfen.

Für die erste Installation das mitgelieferte Skript aus dem Downloadordner im Mac-Terminal starten. Es prüft, ob der vorhandene Code aktualisierbar ist, importiert die Videos, verwendet das bestehende Installationsskript und öffnet anschließend LF1 in **Dachdecker Neu**.
