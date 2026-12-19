import { REGENWERKSTATT } from "@/lib/lf07Missionen";
import { PRAXIS_SPIELE } from "@/lib/lernspielePraxisInhalte";
import { WERKSTATT_SPIELE } from "@/lib/lernspieleWerkstattInhalte";
import type {
  BaustellenVariante, KranVariante, LernspielDefinition, PlanVariante,
  SicherheitsVariante, SpielAuftrag, SpielGefahr, SpielObjekt, SpielVariante,
  WinkelVariante,
} from "@/lib/lernspieleTypen";

// Eigenständig formulierte Schuldaten. Die Modellgrenzen gehören zur Aufgabe,
// damit aus einer richtigen Spielantwort keine Freigabe für eine Baustelle wird.
const layoutZiele: BaustellenVariante["ziele"] = [
  { id: "a", label: "A", position: [-4, 0, 1], beschreibung: "Markierung auf der westlichen befestigten Fläche." },
  { id: "b", label: "B", position: [-4, 0, 6.5], beschreibung: "Markierung auf dem durchgehenden Personenweg." },
  { id: "c", label: "C", position: [-8, 0, 1], beschreibung: "Markierung auf der durchgehenden Fahrspur." },
  { id: "d", label: "D", position: [-4, 0, -3], beschreibung: "Markierung auf der nordwestlichen befestigten Fläche." },
  { id: "e", label: "E", position: [0, 0, 3.8], beschreibung: "Markierung auf der befestigten Fläche vor dem Haus." },
  { id: "f", label: "F", position: [5, 0, 3.8], beschreibung: "Markierung auf der östlichen befestigten Fläche vor dem Haus." },
];

function baustelle(id: string, titel: string, objekte: [string, SpielObjekt["modell"]][], getrennt = false): BaustellenVariante {
  return {
    id, art: "baustelle", titel,
    auftrag: "Ordne beide Einrichtungen begründet auf zwei verschiedenen markierten Flächen an. Halte die beiden Verkehrswege frei.",
    gegeben: [
      "Schulbaustelle: Das Haus bleibt fest an seinem Platz. Die Fahrspur links und der Personenweg vorne werden weiterhin gebraucht.",
      getrennt
        ? "Die beiden westlichen befestigten Flächen sind als Materiallager vorgesehen. Die beiden befestigten Flächen vor dem Haus sind als Aufenthaltsbereich freigegeben. Der Bauwagen gehört in den Aufenthaltsbereich."
        : "Alle vier befestigten markierten Flächen außerhalb der Verkehrswege sind für die beiden Einrichtungen freigegeben und vom vorgesehenen Materialtransport erreichbar.",
      "Jede Fläche nimmt genau eine Einrichtung auf. Die gezeigten Startpositionen sind noch keine eingerichteten Standplätze.",
    ],
    hinweis: "Verfolge den Materialweg und den Personenweg. Eine kurze Strecke rechtfertigt keine blockierte Zufahrt. Prüfe anschließend, ob sich die Einrichtungen eine Fläche teilen.",
    erklaerung: getrennt
      ? "Material liegt im dafür vorgesehenen westlichen Lagerbereich; der Bauwagen steht im freigegebenen Aufenthaltsbereich. Beide Verkehrswege und jede zweite belegte Fläche bleiben frei."
      : "Mehrere Anordnungen sind richtig: Beide Einrichtungen stehen auf unterschiedlichen freigegebenen Flächen. Personenweg und Fahrspur bleiben vollständig frei.",
    modellgrenze: "Die Flächenfreigaben und ihre Erreichbarkeit sind vorgegebene Schuldaten. Tragfähigkeit, Abstände, Kranbetrieb und Verkehrsführung müssen im echten Baustelleneinrichtungsplan gesondert geprüft werden.",
    ziele: layoutZiele.map(z => ({ ...z, position: [...z.position] })),
    objekte: objekte.map(([label, modell], i) => ({
      id: `objekt-${i + 1}`, label, modell, start: [i === 0 ? -4 : -1, 0, -6.3],
      gueltigeZiele: getrennt ? (modell === "bauwagen" ? ["e", "f"] : ["a", "d"]) : ["a", "d", "e", "f"],
    })),
  };
}

type GefahrenDaten = [label: string, modell: SpielGefahr["modell"], massnahme: string, ablenkung: string, begruendung: string];
function sicherheit(id: string, titel: string, gefahren: [GefahrenDaten, GefahrenDaten], sicher: string): SicherheitsVariante {
  const bereiche: SpielGefahr[] = gefahren.map(([label, modell, massnahme, ablenkung, begruendung], i) => ({
    id: `bereich-${i + 1}`, label, modell, position: i === 0 ? [-3, 0, 6.5] : [-7, 0, 2],
    gefaehrlich: true, erklaerung: begruendung,
    massnahmen: i === 0
      ? [{ id: "m1", text: ablenkung, geeignet: false }, { id: "m2", text: massnahme, geeignet: true }, { id: "m3", text: "Unverändert weiterarbeiten und nur vorsichtiger sein.", geeignet: false }]
      : [{ id: "m1", text: massnahme, geeignet: true }, { id: "m2", text: "Nur ein Warnwort zurufen und die Situation unverändert lassen.", geeignet: false }, { id: "m3", text: ablenkung, geeignet: false }],
  }));
  bereiche.push({
    id: "bereich-3", label: sicher, modell: "lager", position: [-3, 0, -3], gefaehrlich: false,
    erklaerung: "In der beschriebenen Situation ist diese Einrichtung ordnungsgemäß eingerichtet. Sie ist kein zusätzlicher Gefahrenfund dieser Aufgabe.",
    massnahmen: [
      { id: "m1", text: "Die ordnungsgemäße Einrichtung als Gefahr markieren und entfernen.", geeignet: false },
      { id: "m2", text: "Die beschriebene ordnungsgemäße Einrichtung beibehalten.", geeignet: true },
    ],
  });
  return {
    id, art: "sicherheit", titel,
    auftrag: "Markiere alle beschriebenen Gefahren. Wähle für jeden markierten Bereich eine Maßnahme, die im Schulfall die Ursache wirksam beseitigt oder sichert.",
    gegeben: ["Schulfall: Die unten beschriebenen Zustände sind vollständig bekannt; die genannten Schutzmittel und Ersatzflächen sind verfügbar.", ...gefahren.map(g => g[0]), sicher],
    hinweis: "Prüfe nach STOP zuerst die Gefahrenstelle und eine wirksame technische oder organisatorische Lösung. Ein ordentlicher Bereich muss nicht vorsorglich als Gefahr ausgewählt werden.",
    erklaerung: "Die Gefahrenauswahl und die Maßnahmen werden getrennt geprüft. Eine Warnung allein beseitigt weder ein Hindernis noch eine ungesicherte Öffnung. Eine bereits ordnungsgemäße Einrichtung ist hier kein Gefahrenfund.",
    modellgrenze: "Die Beurteilung gilt für die ausdrücklich beschriebenen Schuldaten. Sie ersetzt keine Gefährdungsbeurteilung, Unterweisung oder Auswahl von Schutzmaßnahmen für eine echte Baustelle.",
    bereiche,
  };
}

function plan(id: string, titel: string, massstab: number, zeichnungCm: number, gesucht: PlanVariante["gesucht"]): PlanVariante {
  const realLaengeM = zeichnungCm * massstab / 100;
  return {
    id, art: "plan", titel, massstab, zeichnungCm, realLaengeM, gesucht, toleranz: 0.01,
    auftrag: gesucht === "real"
      ? "Berechne die wirkliche Länge in m. Wähle die passende Einheit und stelle den Baukörper auf seine reale Länge in m ein."
      : "Berechne die Zeichnungslänge in cm. Wähle die passende Einheit und stelle den Baukörper auf seine reale Länge in m ein.",
    gegeben: [`Schulzeichnung im Maßstab 1:${massstab}.`, gesucht === "real" ? `Die Strecke in der Zeichnung ist ${zahlText(zeichnungCm)} cm lang.` : `Die wirkliche Strecke ist ${zahlText(realLaengeM)} m lang.`, "Der 3D-Baukörper zeigt immer die wirkliche Länge in m, nicht die Zentimeterlänge auf dem Papier. Eingabetoleranz: 0,01 in der jeweils gefragten Einheit."],
    hinweis: "Rechne zuerst in dieselbe Einheit um. Wirklichkeit = Zeichnung × Maßstabszahl; für die Zeichnung teilst du die wirkliche Länge durch die Maßstabszahl.",
    erklaerung: `${zahlText(zeichnungCm)} cm × ${massstab} = ${zahlText(realLaengeM * 100)} cm = ${zahlText(realLaengeM)} m. Die Rechnung, die gefragte Einheit und die reale Baukörperlänge müssen zusammenpassen.`,
    modellgrenze: "Die Strecken und der Maßstab sind Schuldaten einer unverzerrten Zeichnung. Eine 3D-Darstellung ist kein Aufmaß und keine Ausführungszeichnung.",
  };
}

function winkel(id: string, titel: string, basisM: number, hoeheM: number, seite: 1 | -1): WinkelVariante {
  return {
    id, art: "winkel", titel, basisM, hoeheM, seite, toleranzM: 0.05, startPunkt: [1, seite],
    auftrag: "Stecke den dritten Punkt C so ab, dass der rechte Winkel bei A liegt. Gib die Kontrolllänge BC und ihre Einheit an.",
    gegeben: [
      `Schulmessfeld in m: A = (0 | 0), B = (${zahlText(basisM)} | 0). AB ist die festgelegte Basis.`,
      `AC soll ${zahlText(hoeheM)} m lang sein. C muss auf der ${seite === 1 ? "positiven" : "negativen"} y-Seite der Basis liegen.`,
      "Die Kontrolllänge ist die Strecke von B nach C. Für Punktlage und Kontrolllänge gilt eine Toleranz von 0,05 m.",
    ],
    hinweis: "Der rechte Winkel liegt zwischen AB und AC. C liegt senkrecht über oder unter A, nicht über B. Prüfe BC mit dem Satz des Pythagoras.",
    erklaerung: `C = (0 | ${zahlText(seite * hoeheM)}) m. BC = √(${zahlText(basisM)}² + ${zahlText(hoeheM)}²) = ${zahlText(Math.hypot(basisM, hoeheM))} m. Die richtige Diagonale allein genügt ohne die richtige Punktlage nicht.`,
    modellgrenze: "Das ebene Schulmessfeld hat eindeutige Bezugspunkte. Im Gelände sind zusätzlich Messgeräte, Fluchtung, Untergrund und die Genauigkeit des Absteckverfahrens zu prüfen.",
  };
}

function kran(id: string, titel: string, lastKg: number | null, zielRadiusM: number): KranVariante {
  const tabelle = [{ radiusM: 4, maxKg: 1600 }, { radiusM: 8, maxKg: 1200 }, { radiusM: 12, maxKg: 800 }];
  const zeile = tabelle.find(z => z.radiusM === zielRadiusM);
  const entscheidung = lastKg === null || !zeile ? "klären" : lastKg <= zeile.maxKg ? "nach den Schuldaten heben" : "nicht heben";
  return {
    id, art: "kran", titel, lastKg, zielRadiusM, tabelle,
    auftrag: "Stelle die Laufkatze auf die geforderte Ausladung. Entscheide anschließend anhand der vollständigen Schuldaten: heben, nicht heben oder klären.",
    gegeben: [
      `Geforderte Ausladung von der Drehachse zur Last: ${zahlText(zielRadiusM)} m.`,
      lastKg === null ? "Die Gesamtlast einschließlich Lastaufnahmemittel ist noch unbekannt." : `Gesamtlast einschließlich Lastaufnahmemittel: ${zahlText(lastKg)} kg.`,
      "Schul-Traglasttabelle: 4 m → 1600 kg; 8 m → 1200 kg; 12 m → 800 kg. Alle übrigen Einsatzbedingungen gelten in diesem Rechenmodell als erfüllt.",
      "Nur eine exakt passende Tabellenzeile ist auswertbar. Zwischenwerte werden nicht interpoliert. Fehlende Lastdaten oder eine fehlende Radiuszeile müssen geklärt werden.",
    ],
    hinweis: "Lies die Tabelle für die geforderte Ausladung, nicht für eine bequemere nähere Position. Eine unbekannte Gesamtlast ist keine Last von null Kilogramm.",
    erklaerung: `Für diesen Schulfall lautet die Entscheidung: ${entscheidung}. ${lastKg === null ? "Ohne bekannte Gesamtlast ist kein Vergleich möglich." : !zeile ? "Für die geforderte Ausladung fehlt eine Tabellenzeile; eine Schätzung ersetzt sie nicht." : `${zahlText(lastKg)} kg ${lastKg <= zeile.maxKg ? "≤" : ">"} ${zahlText(zeile.maxKg)} kg bei ${zahlText(zielRadiusM)} m.`}`,
    modellgrenze: "Frei erfundene Schul-Traglasttabelle, keine Herstellerdaten. „Heben“ bestätigt ausschließlich diesen Tabellenvergleich. Ein echter Hub braucht die gültigen Einsatzangaben, Prüfungen und zuständigen Personen.",
  };
}

function zahlText(n: number): string { return String(Number(n.toFixed(6))).replace(".", ","); }
function auftrag(id: string, titel: string, lernziel: string, a: SpielVariante, b: SpielVariante): SpielAuftrag {
  return { id, titel, lernziel, varianten: [a, b] };
}

const LF1_SPIELE: LernspielDefinition[] = [
  {
    id: "lf01-baustelle", version: 1, lfId: "lf01", art: "baustelle", titel: "Baustelle im Team einrichten", kurz: "Material und Einrichtungen bewegen, sichere Wege freihalten.",
    lernziel: "Du kannst Materialfluss und Personenwege im Baustelleneinrichtungsplan gemeinsam prüfen.", minuten: 10,
    einheitIds: ["lf01-l02-e01", "lf01-l08-e01"],
    auftraege: [
      auftrag("baustelle-1", "Zwei Lieferungen unterbringen", "Du belegst freigegebene Flächen ohne Verkehrswege oder andere Einrichtungen zu blockieren.", baustelle("baustelle-1-a", "Ziegel und Dämmstoff", [["Ziegelpalette", "palette"], ["Dämmstoffpalette", "palette"]]), baustelle("baustelle-1-b", "Holz und Anschlussmaterial", [["Holzpalette", "palette"], ["Materialwagen", "wagen"]])),
      auftrag("baustelle-2", "Arbeitsmittel erreichbar anordnen", "Du erkennst mehrere sichere Anordnungen und vermeidest Doppelbelegungen.", baustelle("baustelle-2-a", "Werkzeug und Material", [["Werkzeugwagen", "wagen"], ["Materialpalette", "palette"]]), baustelle("baustelle-2-b", "Zwei Wagen", [["Transportwagen", "wagen"], ["Werkzeugwagen", "wagen"]])),
      auftrag("baustelle-3", "Lager und Aufenthalt trennen", "Du ordnest Einrichtungen den im Plan vorgesehenen Nutzungsbereichen zu.", baustelle("baustelle-3-a", "Bauwagen und Ziegel", [["Bauwagen", "bauwagen"], ["Ziegelpalette", "palette"]], true), baustelle("baustelle-3-b", "Holzlager und Bauwagen", [["Holzpalette", "palette"], ["Bauwagen", "bauwagen"]], true)),
    ],
  },
  {
    id: "lf01-sicherheit", version: 1, lfId: "lf01", art: "sicherheit", titel: "Gefahren erkennen und sichern", kurz: "Die Gefahrenstelle finden und eine wirksame Maßnahme auswählen.",
    lernziel: "Du kannst beschriebene Gefahren von ordnungsgemäßen Bereichen unterscheiden und passende Schutzmaßnahmen begründen.", minuten: 12,
    einheitIds: ["lf01-l03-e01", "lf01-l08-e01"],
    auftraege: [
      auftrag("sicherheit-1", "Verkehrswege nutzbar halten", "Du beseitigst Stolperstellen und Hindernisse an ihrer Ursache.",
        sicherheit("sicherheit-1-a", "Anlieferung am Personenweg", [
          ["Ein loses Kabel liegt quer über dem weiter benötigten Personenweg.", "kabel", "Das Kabel in der bereitgestellten geeigneten Kabelbrücke führen und den Übergang kontrollieren.", "Den Personenweg ohne abgestimmten Ersatzweg dauerhaft sperren.", "Die Kabelbrücke schützt und ordnet die Leitung am weiter nutzbaren Übergang."],
          ["Eine Palette versperrt denselben Personenweg.", "palette", "Die Palette auf eine freigegebene Lagerfläche umsetzen und den Weg freihalten.", "Die Palette auffällig anmalen und im Weg stehen lassen.", "Das Umsetzen beseitigt das Hindernis und erhält den benötigten Weg."],
        ], "Das Materiallager steht geordnet auf einer freigegebenen Fläche außerhalb der Wege."),
        sicherheit("sicherheit-1-b", "Zugang zur Werkstatt", [
          ["Eine lose Leitung verläuft im benötigten Zugang.", "kabel", "Die Leitung nach der vorgesehenen geschützten Kabelführung außerhalb des Zugangs verlegen.", "Nur festere Schuhe anziehen und die Leitung liegen lassen.", "Eine geschützte Kabelführung beseitigt die Stolperstelle im Zugang."],
          ["Ein Materialwagen blockiert den benötigten Ausgang.", "palette", "Den Wagen auf den verfügbaren Stellplatz umsetzen und den Ausgang freimachen.", "Den Ausgang als Lagerplatz umbenennen.", "Der Ausgang muss seine vorgesehene Funktion behalten."],
        ], "Die Werkzeuge sind im vorgesehenen Schrank gesichert und geordnet verstaut.")),
      auftrag("sicherheit-2", "Offene Bereiche wirksam sichern", "Du bevorzugst die im Schulfall vorgesehene technische Sicherung vor bloßen Warnungen.",
        sicherheit("sicherheit-2-a", "Offene Arbeitskante", [
          ["Am vorgesehenen Arbeitsbereich fehlt der geplante Seitenschutz vollständig.", "rand", "Die Arbeit dort stoppen und den vorgesehenen geeigneten Seitenschutz herstellen und prüfen lassen.", "Nur einen Auffanggurt holen und ohne weitere Planung weiterarbeiten.", "Der vorgesehene technische Schutz muss vor der Arbeit am offenen Bereich wirksam sein."],
          ["Eine lose Materialpalette steht auf dem Personenweg.", "palette", "Die Palette auf die freigegebene Lagerfläche umsetzen.", "Die Palette nur mit einem Warnzettel versehen.", "Eine Warnung stellt den freien Weg nicht wieder her."],
        ], "Am Nachbarabschnitt ist der vorgesehene Seitenschutz vollständig montiert und geprüft."),
        sicherheit("sicherheit-2-b", "Öffnung im Arbeitsboden", [
          ["Eine Bodenöffnung im benötigten Arbeitsbereich ist ungesichert.", "rand", "Den Bereich bis zur Sicherung nicht nutzen und die vorgesehene tragfähige, gegen Verschieben gesicherte Abdeckung herstellen lassen.", "Eine lose dünne Folie über die Öffnung legen.", "Die vorgegebene geeignete Abdeckung sichert die Öffnung; eine Folie trägt keine Person."],
          ["Eine lose Zuleitung kreuzt den benötigten Fußweg.", "kabel", "Die Leitung durch die bereitgestellte geeignete Kabelbrücke führen.", "Nur über das Kabel springen.", "Die technische Führung verringert die Gefahr am Übergang für alle Nutzenden."],
        ], "Die benachbarte Öffnung besitzt bereits die vorgesehene befestigte und geprüfte Abdeckung.")),
      auftrag("sicherheit-3", "Lieferung und Ablauf abstimmen", "Du erhältst benötigte Wege und klärst ungesicherte Arbeit vor dem Beginn.",
        sicherheit("sicherheit-3-a", "Die Lieferung kommt zu früh", [
          ["Eine Lieferung soll auf dem weiter benötigten Personenweg abgestellt werden, weil die Ladezone noch belegt ist.", "palette", "Lieferzeit und freigegebene Ladezone neu abstimmen; den Personenweg freihalten.", "Die Lieferung möglichst schnell auf dem Personenweg stapeln.", "Eine abgestimmte freie Ladezone verhindert, dass die Anlieferung den Personenweg ersetzt."],
          ["Im nächsten Arbeitsabschnitt fehlt der vorgesehene Seitenschutz an der offenen Kante.", "rand", "Die Arbeit dort zurückstellen und den vorgesehenen geeigneten Seitenschutz herstellen und prüfen lassen.", "Die fehlende Sicherung wegen des engen Zeitplans hinnehmen.", "Zeitdruck ersetzt die wirksame vorgesehene Sicherung nicht."],
        ], "Der bereits freigegebene Aufenthaltsbereich liegt außerhalb von Materialweg und Arbeitsbereich."),
        sicherheit("sicherheit-3-b", "Fahrspur und Zugang", [
          ["Abgestelltes Material blockiert die freigegebene und weiter benötigte Fahrspur.", "palette", "Das Material auf die verfügbare freigegebene Lagerfläche umsetzen und die Fahrspur kontrollieren.", "Fahrzeuge ohne abgestimmte Verkehrsführung auf den Personenweg schicken.", "Die vorgesehene Fahrspur wird wieder nutzbar; neue gefährliche Kreuzungen werden vermieden."],
          ["Eine lose Leitung liegt im weiter benötigten Zugang.", "kabel", "Die Leitung nach der vorgesehenen geschützten Kabelführung verlegen.", "Die Leitung liegen lassen und nur einen Helm tragen.", "Die geordnete geschützte Leitungsführung wirkt an der Stolperstelle."],
        ], "Die freie Lagerfläche ist tragfähig und für das angelieferte Material freigegeben.")),
    ],
  },
  {
    id: "lf01-plan", version: 1, lfId: "lf01", art: "plan", titel: "Vom Plan zum Baukörper", kurz: "Maßstab rechnen, Einheit wählen und die reale Länge einstellen.",
    lernziel: "Du kannst Zeichnungsmaße und wirkliche Längen mit demselben Maßstab ineinander umrechnen.", minuten: 10,
    einheitIds: ["lf01-l05-e01", "lf01-l11-e01"],
    auftraege: [
      auftrag("plan-1", "Wirkliche Länge finden", "Du rechnest Planmaße in Meter der Wirklichkeit um.", plan("plan-1-a", "Wand bei 1:50", 50, 12, "real"), plan("plan-1-b", "Gebäudeseite bei 1:100", 100, 7.5, "real")),
      auftrag("plan-2", "Zeichnungslänge finden", "Du rechnest Meter der Wirklichkeit in Zentimeter auf dem Plan um.", plan("plan-2-a", "Werkstatt bei 1:50", 50, 8, "zeichnung"), plan("plan-2-b", "Lager bei 1:125", 125, 8, "zeichnung")),
      auftrag("plan-3", "Plan und Modell gemeinsam prüfen", "Du kontrollierst Rechnung, Einheit und reale Modelllänge unabhängig voneinander.", plan("plan-3-a", "Detail bei 1:25", 25, 18, "real"), plan("plan-3-b", "Anbau bei 1:100", 100, 6.25, "zeichnung")),
    ],
  },
  {
    id: "lf01-winkel", version: 1, lfId: "lf01", art: "winkel", titel: "Rechten Winkel abstecken", kurz: "Punkt C bewegen und die Kontrolllänge eines 3:4:5-Dreiecks prüfen.",
    lernziel: "Du kannst einen rechten Winkel an einem festgelegten Ausgangspunkt mit einer Kontrolllänge abstecken.", minuten: 12,
    einheitIds: ["lf01-l09-e01"],
    auftraege: [
      auftrag("winkel-1", "Ausgangspunkt und Seite beachten", "Du setzt den rechten Winkel bei A auf der vorgegebenen Seite ab.", winkel("winkel-1-a", "3:4:5 oberhalb der Basis", 3, 4, 1), winkel("winkel-1-b", "3:4:5 unterhalb der Basis", 3, 4, -1)),
      auftrag("winkel-2", "Anteile gemeinsam skalieren", "Du erkennst den rechten Winkel auch bei vertauschten oder verkleinerten Katheten.", winkel("winkel-2-a", "4:3:5 auf der Messfläche", 4, 3, 1), winkel("winkel-2-b", "Halbes 3:4:5-Dreieck", 1.5, 2, -1)),
      auftrag("winkel-3", "Punkt und Gegenprobe verbinden", "Du prüfst die Lage von C und die Hypotenuse beim größeren Messdreieck.", winkel("winkel-3-a", "Anderthalbfaches Messdreieck", 4.5, 6, 1), winkel("winkel-3-b", "Längere Basis, andere Seite", 6, 4.5, -1)),
    ],
  },
  {
    id: "lf01-kran", version: 1, lfId: "lf01", art: "kran", titel: "Ausladung und Traglast prüfen", kurz: "Die Laufkatze einstellen und eine Schul-Traglasttabelle vollständig lesen.",
    lernziel: "Du kannst eine bekannte Gesamtlast an der geforderten Ausladung prüfen und fehlende Einsatzangaben erkennen.", minuten: 12,
    einheitIds: ["lf01-l10-e01", "lf01-l08-e01"],
    auftraege: [
      auftrag("kran-1", "Passende Tabellenzeile verwenden", "Du vergleichst Last und zulässige Traglast genau an der geforderten Ausladung.", kran("kran-1-a", "Material bei 8 m", 1000, 8), kran("kran-1-b", "Zu schwere Last bei 12 m", 900, 12)),
      auftrag("kran-2", "Grenzlast und fehlende Masse", "Du unterscheidest eine eingeschlossene Traglastgrenze von einer unbekannten Gesamtlast.", kran("kran-2-a", "Genau an der Schul-Tabellengrenze", 800, 12), kran("kran-2-b", "Masse noch unbekannt", null, 8)),
      auftrag("kran-3", "Grenzen der Angaben erkennen", "Du klärst nicht abgedeckte Ausladungen ohne Schätzung oder Interpolation.", kran("kran-3-a", "Außerhalb der Schul-Tabelle", 500, 16), kran("kran-3-b", "Zwischen zwei Tabellenzeilen", 700, 10)),
    ],
  },
];

export const LERNSPIELE = [...LF1_SPIELE, ...PRAXIS_SPIELE];
export const SPIELKATALOG = [...LERNSPIELE, REGENWERKSTATT];
export const ARCHIV_SPIELE = WERKSTATT_SPIELE;

export function getLernspiel(id: string): LernspielDefinition | undefined { return SPIELKATALOG.find(s => s.id === id) ?? ARCHIV_SPIELE.find(s=>s.id===id); }
export function lernspieleFuer(lfId: string): LernspielDefinition[] { return SPIELKATALOG.filter(s => s.lfId === lfId); }
