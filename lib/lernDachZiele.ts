import type { DachDeckung, DachForm } from "@/lib/dach3dTypen";

export interface LernDachZiel {
  form: DachForm;
  deckung: DachDeckung;
  detailId: string;
  beobachtung: string;
}

const sattel = (detailId: string, beobachtung: string): LernDachZiel =>
  ({ form: "steildach", deckung: "falzziegel", detailId, beobachtung });
const biber = (detailId: string, beobachtung: string): LernDachZiel =>
  ({ form: "steildach", deckung: "biber-doppel", detailId, beobachtung });
const walm = (detailId: string, beobachtung: string): LernDachZiel =>
  ({ form: "walmdach", deckung: "falzziegel", detailId, beobachtung });
const flach = (detailId: string, beobachtung: string): LernDachZiel =>
  ({ form: "flachdach", deckung: "warmdach", detailId, beobachtung });

// Eine Lektion kann mehrere Einheiten mit unterschiedlichen Lernzielen enthalten.
// Nur der angegebene Aspekt wird gezeigt. Bei Materialwechseln dient das
// Lehrdach ausschließlich zum Vergleich der Geometrie oder der Funktion.
export const EINHEITS_DETAILS: Readonly<Record<string, readonly LernDachZiel[]>> = {
  "lf01-l03-e01": [sattel("a03", "Welche Teile des Zugangs musst du vor der Nutzung prüfen?")],

  "lf02-l03-e01": [sattel("s02", "Verfolge den zweiten Wasserweg unter der Deckung bis zur Traufe.")],
  "lf02-l07-e01": [sattel("s02", "Wo verlässt Wasser die Zusatzebene an der Traufe?")],
  "lf02-l07-e02": [sattel("s09", "Wie wird die untere Ebene am Fenster weitergeführt?")],
  "lf02-l08-e01": [sattel("s04", "Erkenne das Randteil und prüfe seine Auflage."), sattel("s05", "Welche Aufgabe hat das Formteil oben am Dach?")],
  "lf02-l16-e01": [sattel("s11", "Vergleiche am Ziegeldach, wo Formteil und Durchführung zusammenpassen müssen.")],
  "lf02-l05-e02": [sattel("a03", "Unterscheide den vorgesehenen Zugang von den tragenden Befestigungen.")],
  "lf02-l05-e03": [sattel("a03", "Wo endet der Zugangsweg und welche weitere Sicherung musst du klären?")],
  "lf02-l17-e01": [flach("f02", "Welche Höhen und welche Strecke gehören in deine Gefällerechnung?")],
  "lf02-l18-e02": [walm("w01", "Zeige den Grat in der Dachfläche und vergleiche ihn mit seiner Projektion.")],

  "lf03-l05-e01": [flach("g02", "Verfolge die Dachlast bis zur Auflage. Welche Wandfunktion musst du vor einem Eingriff klären?")],

  "lf05-l04-e01": [sattel("g02", "Zeige den Lastweg vom Dachaufbau in die tragende Konstruktion.")],
  "lf05-l20-e01": [sattel("g02", "Welche Bauteile tragen die Deckunterlage? Ordne sie deinem Tragwerksplan zu.")],
  "lf05-l13-e01": [sattel("s10", "Wo unterbricht die Gaube das Hauptdach und welche Ebenen sind betroffen?")],
  "lf05-l21-e01": [walm("w02", "Zeige an der Traufecke die drei Richtungen des Dachs."), sattel("s04", "Vergleiche den Giebelrand mit dem Walmdach.")],

  "lf06-l01-e01": [sattel("g03", "Wo muss die Dämmung auch am Rand durchgehen?")],
  "lf06-l02-e01": [flach("g03", "Bestimme die Lage der Dämmung im Warmdach."), sattel("g03", "Vergleiche die Einbausituation im geneigten Dach.")],
  "lf06-l03-e01": [sattel("g06", "Folge dem Regenwasser. Welche Werkstoffe könnten nacheinander benetzt werden?")],
  "lf06-l04-e01": [sattel("g04", "Welche Ebene begrenzt die Luftströmung? Unterscheide diese Aufgabe von der Dämmwirkung.")],

  "lf07-k01-e02": [sattel("g06", "Wo endet der im Modell sichtbare Weg und wie soll das Wasser weitergeleitet werden?")],
  "lf07-k02-e01": [sattel("s03", "Wo hängt die Rinne und wie gelangt das Wasser zum Stutzen?")],
  "lf07-k02-e02": [sattel("s03", "Zeige die Dachseite und die freie Außenseite der Rinne. Wohin soll sie überlaufen?")],
  "lf07-k02-e03": [sattel("g06", "An welchen Übergängen musst du die Werkstoffpaarung prüfen?")],
  "lf07-k03-e02": [sattel("g06", "Grenze ab, welche Dachfläche in den betrachteten Ablauf entwässert.")],
  "lf07-k03-e03": [flach("f03", "Verfolge den Durchfluss vom Einlauf zur Leitung. Prüfe die Leistung mit den Daten der Aufgabe.")],
  "lf07-k04-e01": [flach("f02", "Zeige den Tiefpunkt und prüfe die Lage des Einlaufs.")],
  "lf07-k05-e01": [sattel("s03", "Trenne die Aufgaben von Halter, Rinne und Stutzen und begründe die Reihenfolge.")],
  "lf07-k05-e03": [sattel("s03", "Wo wird aus dem offenen Wasserweg eine Rohrleitung?")],

  "lf08-l05-e01": [walm("w04", "Wo entstehen Passstücke, die du zusätzlich zum Flächenbedarf berücksichtigen musst?")],
  "lf08-l09-e01": [biber("s02", "Verfolge Deckung und Zusatzebene an der Bibertraufe.")],
  "lf08-l14-e01": [sattel("s01", "Untersuche, wie die Auflage und die Überdeckungen benachbarter Ziegel zusammenwirken.")],
  "lf08-l16-e01": [biber("s01", "Wie viele Reihen liegen bei der Doppeldeckung je Latte auf? Vergleiche mit der Kronendeckung.")],
  "lf08-l17-e01": [biber("s01", "Was deckt bei der Doppeldeckung die Fugen ab? Vergleiche mit der Einfachdeckung.")],
  "lf08-l08-e01": [sattel("s05", "Verfolge die Lüftungsführung am oberen Abschluss."), sattel("s04", "Wie wird das freie Randteil gehalten?")],
  "lf08-l11-e01": [sattel("g02", "Unterscheide die Lattenrichtungen und erkläre, welche Lage die Ziegel trägt.")],
  "lf08-l18-e01": [sattel("g02", "Verfolge die Last von der Deckung durch die Unterkonstruktion.")],
  "lf08-l19-e01": [sattel("s02", "Welche Ebene unter den Ziegeln muss ebenfalls entwässern können?")],
  "lf08-l21-e01": [sattel("s02", "Trenne Luftzutritt und Wasserablauf an der Traufe."), sattel("a02", "Wohin wird die Last aus dem Schneefang weitergegeben?")],

  "lf09-l03-e01": [sattel("g02", "Vergleiche den Lastweg im Ziegeldach. Welche Deckunterlage verlangt dein Schieferauftrag?")],
  "lf09-l07-e01": [walm("w02", "Vergleiche am Ziegeldach die Lage von Gratfuß und Traufe mit deiner Schieferskizze.")],

  "lf10-l03-e01": [flach("g01", "Ordne den Schichten des Warmdachs ihre Aufgaben zu."), flach("f02", "Welche Höhen bestimmen den Weg zum Ablauf?")],
  "lf10-l05-e01": [flach("g06", "Wo kann sich bei einer Störung Wasser sammeln?")],
  "lf10-l06-e01": [flach("g01", "Verfolge die Schichten im Warmdach von innen nach außen.")],
  "lf10-l07-e01": [flach("g01", "Wo liegt die Dämmung im gezeigten Warmdach? Vergleiche mit dem Umkehrdach.")],
  "lf10-l02-e01": [flach("f01", "Zeige die Naht und kläre vor der Verfahrenswahl, welche Bahn vorliegt.")],
  "lf10-l08-e01": [flach("g01", "Welche Schichten liegen aneinander und welche Aufgabe hat die jeweilige Lage?")],
  "lf10-l12-e01": [flach("g05", "Verfolge den Lastweg der Befestigung bis in die tragende Unterlage.")],
  "lf10-l15-e01": [flach("f01", "Prüfe die Anordnung der Stöße. Das konkrete Nahtverfahren hängt vom System ab.")],
  "lf10-l16-e01": [flach("g03", "Wo liegt die Dämmebene und wie schließt sie am Rand an?")],
  "lf10-l17-e01": [flach("g02", "Unterscheide Tragschale und Untergrund für die nächste Schicht.")],
  "lf10-l13-e01": [flach("f01", "Wo wird aus der vollen Bahnbreite durch Überdeckung eine kleinere Nutzbreite?")],
  "lf10-l18-e01": [flach("g01", "Vergleiche den Warmdachaufbau mit deiner Skizze. Welche Schichten kämen für die Begrünung hinzu?")],

  "lf11-l15-e01": [sattel("g03", "Vergleiche am Dach, wo Wärmebrücken entstehen. Suche entsprechende Stellen im Fassadenschnitt.")],
  "lf11-l09-e01": [sattel("s04", "Verfolge die schräge Begrenzung des Giebels für dein Aufmaß.")],

  "lf12-l09-e01": [sattel("s05", "Vergleiche den Luftaustritt am Ziegelfirst mit der geplanten Lüftung am Metalldach.")],
  "lf12-l12-e01": [sattel("s02", "Trenne am Ziegelbeispiel die Wasserwege an der Traufe."), sattel("s05", "Welche Aufgabe hat die Lüftung am First bei deinem Aufbau?")],
  "lf12-l15-e01": [sattel("g04", "Vergleiche die Lage der Dampfbremse mit der Trennlage unter einer Metallschar.")],

  "lf13a-l01-e01": [walm("w01", "In welche Richtungen läuft Wasser am Grat?"), sattel("s06", "Zeige den Unterschied zum Wasserlauf in der Kehle.")],
  "lf13a-l02-e01": [sattel("s06", "Zeige beide zufließenden Dachflächen und den Verlauf der Kehlachse.")],
  "lf13a-l15-e01": [sattel("s06", "Ordne die dargestellte Kehle nach ihrer Lage am Hauptdach ein.")],
  "lf13a-l08-e01": [sattel("s06", "Zeige Unterlage und Auslauf der Kehle und benenne die zu prüfenden Materialübergänge.")],
  "lf13a-l12-e01": [sattel("s06", "Wo treffen die angrenzenden Ziegel auf den gesammelten Wasserweg?")],
  "lf13a-l16-e01": [biber("s06", "Verfolge am Biberbeispiel die Kehle bis zur Traufe und zeige den Kehlanfang.")],
  "lf13a-l17-e01": [biber("s06", "Welche Flächen leiten Wasser in die Kehle und wo tritt es aus?")],
  "lf13a-l18-e01": [biber("s07", "Wie führen die Anschlüsse der Biberdeckung an der Wand entlang?")],
  "lf13a-l03-e01": [sattel("s08", "Zeige die Bergseite und verfolge das Wasser beidseitig bis unter den Schornstein."), sattel("s11", "Welche Ebenen muss eine Rohrdurchführung schließen?")],
  "lf13a-l09-e01": [sattel("s08", "Ordne die Anschlüsse nach ihrer Lage zum First und zur Traufe.")],
  "lf13a-l04-e01": [sattel("s10", "Zeige die Dachlinien der Gaube."), sattel("a03", "Wie werden Lasten vom Laufrost in die Konstruktion geleitet?")],
  "lf13a-l20-e01": [sattel("s10", "Welche Übergänge musst du vor der Flächeneinteilung festlegen?")],
  "lf13a-l21-e01": [sattel("s10", "Welche Anschlüsse bleiben bei einer anderen Gaubenform notwendig?")],
  "lf13a-l06-e01": [walm("w04", "Zeige, welche Randstücke die Bestellmenge beeinflussen."), walm("w02", "Welche zusätzlichen Teile brauchst du an der Traufecke?")],
  "lf13a-l14-e01": [walm("w03", "Ordne die im Grundriss zusammentreffenden Linien dem räumlichen Knoten zu.")],
  "lf13a-l22-e01": [biber("s06", "Wo liegen die Bezugspunkte für die Länge der Kehle?")],
  "lf13a-l23-e01": [sattel("s06", "Zeige auf jeder Seite der Kehle die Fläche, zu der dein Winkel gehört.")],

  "lf13b-l09-e01": [walm("w01", "Vergleiche nur den Wasserlauf am Grat mit deinem Reetdach."), sattel("s06", "Warum sammelt sich auch bei Reet in der Kehle Wasser aus zwei Flächen?")],

  "lf14-l01-e01": [flach("f07", "Zeige die Bezugsebene, von der aus du die Anschlusshöhe prüfen würdest.")],
  "lf14-l02-e01": [flach("f03", "Erkenne den Übergang von der Abdichtung zum Ablauf."), flach("f08", "Verfolge die Unterbrechung der Abdichtung an der Rohrdurchführung.")],
  "lf14-l08-e01": [flach("f08", "Prüfe den Anschluss rund um die Lichtkuppel."), flach("f07", "Wo endet der Anschluss an der Tür?")],
  "lf14-l14-e01": [flach("f07", "Welche Schichten und Bezugskanten gehören in deinen Wandschnitt?")],
  "lf14-l15-e01": [flach("f05", "Verfolge Abdichtung und Abdeckung an der Attika."), flach("f06", "Wie unterscheidet sich der freie Rand von der Attika?")],
  "lf14-l05-e01": [flach("f03", "Beginne am regulären Ablauf."), flach("f04", "Wohin wird das Wasser bei Aufstau unabhängig weitergeleitet?")],
  "lf14-l07-e01": [flach("f09", "Wo nimmt das Detail Bewegung auf und wie bleibt die Abdichtung durchgehend?")],
  "lf14-l13-e01": [flach("f02", "Zeige Höhenunterschied und zugehörige waagerechte Strecke.")],
  "lf14-l17-e01": [flach("g01", "Ordne die Positionen der Leistungsbeschreibung den Schichten zu.")],

  "lf15-l01-e01": [flach("f05", "Wie führt die Abdeckung am oberen Gebäuderand das Wasser ab?")],
  "lf15-l04-e01": [sattel("s07", "Zeichne am Übergang von Dach und Wand beide wasserführenden Ebenen nach.")],
  "lf15-l09-e01": [sattel("s04", "Trenne die Länge des Ortgangs von der darunterliegenden Giebelfläche.")],
  "lf15-l07-e01": [sattel("s10", "Unterscheide Gaubenwange, Stirnseite und Dachfläche für das Aufmaß.")],
  "lf15-l08-e01": [sattel("s10", "Zeige Hauptdach und Gaubendach und ordne die jeweiligen Maße zu.")],

  "lf16-l02-e01": [sattel("a01", "Wo liegt die mechanische Befestigung? Grenze die Arbeit am Dach von Elektroarbeiten ab.")],
  "lf16-l03-e01": [sattel("a04", "Verfolge die geplante Verbindung von der Fangeinrichtung zur Ableitung.")],
  "lf16-l05-e01": [flach("a04", "Was soll der gezeigte Weg im Fall eines Einschlags leisten?")],
  "lf16-l06-e01": [sattel("a04", "Prüfe den Verlauf der Ableitung und erkläre, wo der Weg weitergehen muss.")],
  "lf16-l07-e01": [walm("a04", "Übertrage die sichtbaren Leitungsabschnitte in deinen Plan.")],
  "lf16-l11-e01": [flach("a04", "Welche Bauteile liegen im Bereich der geplanten Fangeinrichtung?")],
  "lf16-l12-e01": [walm("a04", "Zeige die Verbindungen und prüfe den durchgehenden Ableitweg.")],
  "lf16-l13-e01": [sattel("a04", "Ordne den geplanten Leitungsweg den Positionen deiner Materialliste zu.")],
  "lf16-l04-e01": [flach("a01", "Verfolge den Lastweg der Anlage bis zum tragenden Bauteil."), walm("a02", "Wo wird die Beanspruchung aus dem Schneefang aufgenommen?")],
  "lf16-l09-e01": [sattel("s09", "Welche Ebenen berührt das Dachfenster?"), sattel("a03", "Vergleiche die Aufgabe eines Laufrosts mit der des Fensters.")],
  "lf16-l15-e01": [sattel("a01", "Vergleiche die gezeigte Dachanbindung mit dem zweiten System aus der Aufgabe.")],
  "lf16-l16-e01": [walm("a01", "Prüfe, welche Dachfunktionen beim Nachrüsten zu erhalten sind."), walm("a04", "Welche Leitungswege musst du bei der Planung berücksichtigen?")],
  "lf16-l17-e01": [sattel("a02", "Zeige den Lastweg über den Halter."), sattel("s11", "Verfolge im Vergleich die Anschlüsse an einer Rohrdurchführung.")],

  "lf17-l02-e01": [sattel("g06", "Wo könnte Wasser eintreten und an welcher anderen Stelle sichtbar werden?")],
  "lf17-l06-e01": [sattel("s09", "Stelle für den Fensteranschluss eine kurze Liste sichtbarer Kontrollpunkte zusammen.")],
  "lf17-l04-e01": [sattel("a03", "Welche Fragen zum sicheren Zugang musst du vor einer Sofortmaßnahme klären?")],
  "lf17-l07-e01": [flach("f01", "Zeige mögliche Prüfstellen an Nähten und Stößen, bevor du eine Ursache festlegst.")],
  "lf17-l09-e01": [flach("f03", "Was kannst du am Einlauf prüfen? Wann reicht Reinigung allein nicht mehr aus?")],
  "lf17-l16-e01": [flach("f02", "Wo könnte Wasser stehen bleiben?"), flach("f09", "An welcher Stelle prüfst du den vorgesehenen Bewegungsraum?")],
  "lf17-l17-e01": [flach("g01", "Welche vorhandenen Schichten musst du vor einer Ergänzung beurteilen?")],
  "lf17-l10-e01": [flach("g01", "Ordne die neuen Schichten in einer begründeten Arbeitsfolge.")],
  "lf17-l11-e01": [flach("f05", "Wie verändert ein höherer Aufbau den Attikaanschluss?"), flach("f03", "Was musst du an der Einlaufhöhe erneut prüfen?")],
  "lf17-l15-e01": [flach("f06", "Zeige den Dachrand, den du für das Längenaufmaß getrennt erfassen musst.")],
  "lf17-l20-e01": [flach("g03", "Grenze die durchgehende Dämmschicht für deine Überschlagsrechnung ab.")],

  "anhang1-l02-e01": [sattel("g01", "Welche Schichten würdest du vor dem Rückbau getrennt erfassen und prüfen lassen?")],
  "anhang1-l09-e01": [sattel("s01", "Welche Funktion muss ein Ziegel auch bei erneuter Verwendung erfüllen?")],
  "anhang1-l10-e01": [walm("w04", "Wie kannst du die Passstücke planen, um Verschnitt zu vermeiden?")],

  "anhang2-l11-e01": [sattel("g01", "Ordne die Aufgaben der Schichten deinem Schnitt zu.")],
  "anhang2-l03-e01": [flach("g03", "Wo misst du die Dicke der Dämmschicht für deine Rechnung?")],
  "anhang2-l05-e01": [flach("g03", "Welche Anforderungen ergeben sich aus der Einbaulage im Warmdach?")],
  "anhang2-l14-e01": [sattel("g03", "Verfolge die Dämmebene am Steildach."), flach("g03", "Vergleiche ihre Lage im Warmdach.")],
  "anhang2-l13-e01": [sattel("g03", "Vergleiche Sparren und Gefach auf dem Weg von innen nach außen.")],
  "anhang2-l08-e01": [sattel("g04", "Wo könnte feuchte Raumluft bei einer Undichtheit in den kalten Bereich gelangen?")],
  "anhang2-l09-e01": [sattel("g04", "Ordne die Dampfbremse im Schnitt zu und erkläre den Unterschied zum luftdichten Anschluss.")],
  "anhang2-l15-e01": [sattel("s02", "Wo beginnt der geplante Luftweg?"), sattel("s05", "Wie wird er am oberen Dachabschluss fortgeführt?")],
  "anhang2-l20-e01": [sattel("g04", "Zeige am Randanschluss, wo Luft durch eine offene Fuge strömen könnte.")],

  "anhang3-l01-e01": [sattel("s03", "Markiere die Übergänge, an denen du die Werkstoffe der Entwässerung abgleichen musst.")],
  "anhang3-l05-e01": [sattel("g06", "Welche Metallteile könnten auch ohne direkten Kontakt über ablaufendes Wasser verbunden sein?")],
  "anhang3-l12-e01": [flach("f05", "Wo könnte sich Wasser an der Randabdeckung halten? Prüfe die Ableitung über die Kante.")],
};
