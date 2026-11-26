import type { BildAufgabe } from "@/lib/bildtraining";
import { LERNSPIELE } from "@/lib/lernspieleInhalte";
import type { SpielArt } from "@/lib/lernspieleTypen";

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]!));
const text = (x: number, y: number, s: string, size = 18) => `<text x="${x}" y="${y}" font-size="${size}" fill="currentColor">${esc(s)}</text>`;
const line = (x1: number, y1: number, x2: number, y2: number, color = "currentColor", width = 3) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}"/>`;
const mark = (x: number, y: number, n: number) => `<circle cx="${x}" cy="${y}" r="16" fill="#fff3d6" stroke="#65513b" stroke-width="2"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="18" fill="#302a23">${n}</text>`;
const frame = (titel: string, body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 340" role="img" aria-label="${esc(titel)}"><title>${esc(titel)}</title><g font-family="sans-serif" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;

interface SpielBildText {
  art: SpielArt; slug: string; titel: string; situation: string; beschreibung: string;
  zeichnung: string; bereiche: [number, number][]; optionen: [string, boolean][]; erklaerung: string;
}

/** Independent, fixed school cases: these are never answers to the 3D missions. */
const REDAKTION: SpielBildText[] = [
  {
    art: "baustelle", slug: "wege", titel: "Den Personenweg freihalten",
    situation: "Der gelb umrandete Streifen ist der weiterhin benötigte Personenweg. Palette 1 steht darin. Fläche 2 ist im Schulplan als geeignete freie Lagerfläche freigegeben. Was passt?",
    beschreibung: "Draufsicht eines Schulplans: Ein gelb umrandeter Personenweg führt von links nach rechts. Die mit 1 bezeichnete Palette steht mitten auf diesem Weg. Oberhalb liegt eine freie, blau umrandete Lagerfläche mit Nummer 2.",
    zeichnung: '<rect x="45" y="210" width="550" height="65" fill="#fff0b5" stroke="#967300" stroke-width="3"/><rect x="190" y="212" width="100" height="61" fill="#b58b60" stroke="#67503d" stroke-width="3"/><rect x="385" y="65" width="195" height="110" fill="#dcf0ed" stroke="#286f78" stroke-width="3"/>' + text(55,310,"Personenweg") + text(400,105,"Lagerfläche"), bereiche: [[240,242],[480,145]],
    optionen: [["Palette 1 auf die freigegebene Lagerfläche 2 umsetzen lassen.",true],["Anschließend prüfen, ob der Personenweg wieder frei ist.",true],["Die Palette auf dem Weg lassen, weil der restliche Platz als Lager frei ist.",false]],
    erklaerung: "Der Schulplan legt Weg und Lager getrennt fest. Die Palette gehört auf die geeignete Lagerfläche; danach wird der benötigte Weg erneut kontrolliert.",
  },
  {
    art: "baustelle", slug: "lieferung", titel: "Eine Lieferung passend einplanen",
    situation: "Eine Lieferung ist angekündigt. Zone 1 ist laut Schulplan als Ladezone freigegeben, Zufahrt und Personenweg müssen frei bleiben. In Zone 2 auf dem Personenweg wäre zwar Platz. Welche Planung passt?",
    beschreibung: "Ein Fahrzeug steht links vor einer mit Pfeil markierten Zufahrt zur freien Ladezone 1. Unten verläuft ein eigener gelb markierter Personenweg mit Nummer 2. Der Personenweg ist von der Ladezone getrennt.",
    zeichnung: '<rect x="50" y="85" width="110" height="65" fill="#b8c7ce" stroke="currentColor" stroke-width="3"/><circle cx="75" cy="158" r="12" fill="#65513b"/><circle cx="140" cy="158" r="12"/><rect x="355" y="55" width="235" height="135" fill="#dcf0ed" stroke="#286f78" stroke-width="3"/><path d="M175 115h145m-15-12 15 12-15 12" fill="none" stroke="#286f78" stroke-width="4"/><rect x="45" y="235" width="550" height="65" fill="#fff0b5" stroke="#967300" stroke-width="3"/>' + text(370,90,"Ladezone") + text(65,275,"Personenweg"), bereiche: [[470,145],[540,265]],
    optionen: [["Lieferung und Entladen für die freigegebene Zone 1 abstimmen.",true],["Zufahrt und Personenweg bei der Planung freihalten.",true],["Die Lieferung ohne Abstimmung in Zone 2 auf dem Personenweg abstellen.",false]],
    erklaerung: "Eine freie Fläche ist nicht automatisch eine Ladezone. Die hier freigegebene Zone und die weiterhin benötigten Wege bestimmen die Planung des Schulfalls.",
  },
  {
    art: "sicherheit", slug: "kabel", titel: "Eine Stolperstelle erkennen",
    situation: "Im Schulfall liegt Kabel 1 lose quer über dem benötigten Fußweg. Für diese Leitung und den Weg ist eine passende Kabelbrücke vorgesehen. Bereich 2 ist ein ordentlich eingerichtetes Lager außerhalb des Wegs. Welche Aussagen passen?",
    beschreibung: "Ein heller Fußweg verläuft waagerecht. Eine dunkle geschwungene Leitung liegt bei Nummer 1 quer über dem Weg. Oberhalb steht bei Nummer 2 eine Palette innerhalb einer abgegrenzten Lagerfläche außerhalb des Fußwegs.",
    zeichnung: '<rect x="45" y="210" width="550" height="65" fill="#fff0b5" stroke="#967300" stroke-width="3"/><path d="M280 150q-55 45 0 70t0 75" fill="none" stroke="#554841" stroke-width="7"/><rect x="425" y="60" width="145" height="110" fill="#dcf0ed" stroke="#286f78" stroke-width="3"/><rect x="455" y="85" width="85" height="60" fill="#b58b60" stroke="#67503d" stroke-width="3"/>' + text(60,310,"benötigter Fußweg"), bereiche: [[310,240],[500,115]],
    optionen: [["Kabel 1 ist in dieser Lage eine Stolperstelle.",true],["Die vorgesehene passende Kabelbrücke einsetzen lassen und den Weg kontrollieren.",true],["Bereich 2 ist allein deshalb eine Gefahr, weil dort eine Palette steht.",false]],
    erklaerung: "Gefährlich ist im dargestellten Fall die lose Leitung auf dem benötigten Weg. Das abgegrenzte, ordentliche Lager liegt außerhalb des Wegs. Die Maßnahme gilt für die ausdrücklich vorgegebene Leitung und Kabelbrücke.",
  },
  {
    art: "sicherheit", slug: "kante", titel: "An einer offenen Kante reagieren",
    situation: "Bereich 1 ist eine offene Arbeitskante ohne Seitenschutz. Der Arbeitsplan verlangt dort Seitenschutz; die Arbeit an diesem Abschnitt hat noch nicht begonnen. Bereich 2 zeigt den bereits vollständig gesicherten Nachbarabschnitt. Was ist zu tun?",
    beschreibung: "Zwei Abschnitte einer waagerechten Arbeitskante: Links ist bei Nummer 1 eine rot markierte offene Kante ohne Geländer eingezeichnet. Rechts stehen bei Nummer 2 mehrere Pfosten mit durchgehenden Holmen und Bordbrett als vollständig gesicherter Nachbarabschnitt.",
    zeichnung: '<rect x="55" y="205" width="530" height="65" fill="#e8ddc7" stroke="currentColor" stroke-width="3"/>' + line(65,205,295,205,"#ac4c35",5) + '<path d="M65 205h230" fill="none" stroke="#fff3d6" stroke-width="2" stroke-dasharray="12 12"/>' + line(330,105,580,105,"#286f78",5) + line(330,155,580,155,"#286f78",5) + line(330,195,580,195,"#286f78",12) + [330,455,580].map(x=>line(x,90,x,220,"#286f78",5)).join("") + text(70,305,"offener Abschnitt") + text(340,305,"gesicherter Abschnitt"), bereiche: [[180,170],[460,155]],
    optionen: [["Die Arbeit an Abschnitt 1 erst nach Herstellung des vorgesehenen Seitenschutzes beginnen.",true],["Den fehlenden Schutz melden und die Sicherung nach Arbeitsplan herstellen lassen.",true],["Der Seitenschutz an Abschnitt 2 schützt automatisch auch die offene Kante 1.",false]],
    erklaerung: "Der Schutz muss am betroffenen Abschnitt vorhanden sein. Ein gesicherter Nachbarabschnitt beseitigt die offene Kante nicht. Die konkrete Sicherung richtet sich hier nach dem angegebenen Arbeitsplan.",
  },
  {
    art: "plan", slug: "realmass", titel: "Vom Plan zum Realmaß",
    situation: "Die ausdrücklich eingetragene Planlänge 1 beträgt 8 cm bei Maßstab 1:50. Gesucht ist die reale Länge in Metern. Welche Aussagen stimmen?",
    beschreibung: "Ein rechteckiger Baukörper im Plan. Unter seiner waagerechten Kante steht die mit Nummer 1 markierte Maßlinie mit der Angabe Planlänge 8 cm. Darüber steht Maßstab 1:50; die Zeichnung muss nicht auf dem Bildschirm nachgemessen werden.",
    zeichnung: '<rect x="120" y="100" width="400" height="115" fill="#e5eff3" stroke="currentColor" stroke-width="3"/>' + line(120,255,520,255,"#286f78") + line(120,240,120,270) + line(520,240,520,270) + text(160,55,"Maßstab 1:50") + text(180,315,"Planlänge: 8 cm"), bereiche: [[320,255]],
    optionen: [["8 cm × 50 ergeben 400 cm in Wirklichkeit.",true],["Die reale Länge beträgt 4 m.",true],["Die reale Länge beträgt 400 m.",false]],
    erklaerung: "Beim Maßstab 1:50 entspricht 1 cm im Plan 50 cm in Wirklichkeit. 8 × 50 = 400 cm; 400 cm sind 4 m. Verwende die eingetragene Maßzahl statt eines Bildschirmmaßes.",
  },
  {
    art: "plan", slug: "planmass", titel: "Vom Realmaß zur Planlänge",
    situation: "Der Schulplan soll die reale Kante 1 von 6 m im Maßstab 1:100 zeigen. Gesucht ist die Planlänge in Zentimetern. Was ist richtig?",
    beschreibung: "Die Skizze zeigt einen rechteckigen Baukörper mit der Kante 1. Neben der Maßlinie steht reale Länge 6 m, darüber geplanter Maßstab 1:100. Die zu zeichnende Planlänge ist noch als Fragezeichen angegeben.",
    zeichnung: '<rect x="120" y="100" width="400" height="115" fill="#e5eff3" stroke="currentColor" stroke-width="3"/>' + line(120,255,520,255,"#286f78") + line(120,240,120,270) + line(520,240,520,270) + text(140,55,"Geplant: Maßstab 1:100") + text(145,315,"Reale Länge: 6 m · Planlänge: ?"), bereiche: [[320,255]],
    optionen: [["Vor dem Teilen rechne ich 6 m in 600 cm um.",true],["600 cm ÷ 100 ergeben 6 cm im Plan.",true],["Ich zeichne die Kante im Plan 6 m lang.",false]],
    erklaerung: "Realmaß und Planmaß werden zuerst in dieselbe Einheit gebracht. 6 m = 600 cm. Bei 1:100 beträgt die Planlänge 600 ÷ 100 = 6 cm.",
  },
  {
    art: "winkel", slug: "kontrolle", titel: "Einen rechten Winkel kontrollieren",
    situation: "Im Schulmodell liegen A und B 3 m auseinander. Der Punkt C liegt 4 m von A und 5 m von B entfernt, alle drei Maße wurden geprüft. Winkel 1 liegt bei A. Welche Aussagen stimmen?",
    beschreibung: "Ein Dreieck mit A unten links, B unten rechts und C oben links. Die Strecke A–B ist mit 3 m, A–C mit 4 m und B–C mit 5 m beschriftet. Nummer 1 bezeichnet den zu prüfenden Winkel bei A. Die Skizze ist nicht maßstäblich.",
    zeichnung: '<path d="M170 250H490L170 70Z" fill="#e5eff3" stroke="currentColor" stroke-width="3"/>' + text(140,280,"A") + text(500,280,"B") + text(140,60,"C") + text(300,285,"3 m") + text(100,165,"4 m") + text(340,145,"5 m") + text(120,325,"Schulmodell · nicht maßstäblich",16), bereiche: [[205,220]],
    optionen: [["Die Kontrolle 3² + 4² = 5² geht auf.",true],["Die geprüften Maße zeigen einen rechten Winkel bei A.",true],["Die schräge Seite müsste für einen rechten Winkel 7 m lang sein.",false]],
    erklaerung: "3² + 4² = 9 + 16 = 25 = 5². Bei diesen drei geprüften Seitenlängen liegt der rechte Winkel zwischen der 3-m- und der 4-m-Seite bei A. Seitenlängen werden dafür nicht einfach addiert.",
  },
  {
    art: "winkel", slug: "seite", titel: "Die vorgegebene Seite beachten",
    situation: "A liegt links, B liegt rechts. Gesucht ist C ausdrücklich oberhalb der Grundlinie A–B: 4 m von A und 5 m von B entfernt. Kandidat 1 liegt oberhalb, Kandidat 2 spiegelbildlich unterhalb; beide erfüllen die beiden Längen. Was passt?",
    beschreibung: "Eine waagerechte Grundlinie führt von A links nach B rechts und ist mit 3 m bezeichnet. Kandidat 1 liegt 4 m oberhalb von A. Kandidat 2 liegt 4 m unterhalb von A. Gestrichelte Verbindungen zu B sind jeweils mit 5 m bezeichnet. Nur die obere Seite ist laut Auftrag vorgesehen. Die Skizze ist nicht maßstäblich.",
    zeichnung: line(170,170,490,170) + '<path d="M170 65V275M170 65L490 170L170 275" fill="none" stroke="#286f78" stroke-width="3" stroke-dasharray="7 6"/>' + text(140,180,"A") + text(500,180,"B") + text(305,195,"3 m") + text(90,115,"4 m") + text(90,240,"4 m") + text(325,100,"5 m") + text(325,265,"5 m") + text(245,30,"gesucht: oberhalb",16), bereiche: [[170,65],[170,275]],
    optionen: [["Kandidat 1 erfüllt die Längen und die vorgegebene Seite.",true],["Kandidat 2 erfüllt zwar die Längen, liegt aber auf der falschen Seite.",true],["Die beiden Längen allein machen Kandidat 2 zur passenden Platzierung.",false]],
    erklaerung: "Spiegelpunkte können dieselben Abstände zu A und B besitzen. Deshalb gehört die ausdrücklich vorgegebene Seite zur Prüfung der Platzierung.",
  },
  {
    art: "kran", slug: "tabelle", titel: "Die passende Tabellenzeile lesen",
    situation: "Nur für diese Tabellenübung: Bei 8 m Radius beträgt die zulässige Gesamtlast 1200 kg, bei 12 m nur 800 kg. Die Gesamtlast einschließlich Lastaufnahmemittel beträgt 900 kg, der Zielradius 12 m. Welche Aussagen stimmen?",
    beschreibung: "Eine Schultabelle enthält die Spalten Radius und maximale Gesamtlast. Zeile 1: 8 m und 1200 kg. Zeile 2: 12 m und 800 kg. Daneben steht der Auftrag mit Zielradius 12 m und Gesamtlast einschließlich Lastaufnahmemittel 900 kg.",
    zeichnung: '<rect x="55" y="60" width="310" height="205" fill="#e5eff3" stroke="currentColor" stroke-width="3"/>' + line(55,115,365,115) + line(55,190,365,190) + line(185,60,185,265) + text(70,95,"Radius") + text(200,95,"max. kg") + text(80,160,"8 m") + text(220,160,"1200") + text(80,235,"12 m") + text(220,235,"800") + text(410,115,"Ziel: 12 m") + text(410,160,"Last: 900 kg") + text(70,310,"Nur Schultabelle · keine Kranfreigabe",16), bereiche: [[335,150],[335,225]],
    optionen: [["Für den Zielradius ist Zeile 2 mit 800 kg maßgeblich.",true],["900 kg überschreiten die in dieser Zeile erlaubten 800 kg.",true],["Die 1200 kg aus Zeile 1 erlauben diese Last auch bei 12 m Radius.",false]],
    erklaerung: "Es zählt die Zeile des angegebenen Zielradius. 900 kg sind mehr als 800 kg; diese Tabellenprüfung ist nicht bestanden. Die Übung ersetzt weder die reale Traglasttabelle noch die Prüfung der übrigen Einsatzbedingungen.",
  },
  {
    art: "kran", slug: "fehlende-last", titel: "Fehlende Lastangaben erkennen",
    situation: "In dieser Tabellenübung ist der Zielradius 8 m bekannt. Zeile 1 erlaubt dort höchstens 1200 kg Gesamtlast. Die Gesamtlast einschließlich Lastaufnahmemittel ist aber unbekannt. Was folgt daraus?",
    beschreibung: "Eine Schultabelle nennt bei Nummer 1 für 8 m Radius maximal 1200 kg Gesamtlast. Rechts steht bei Nummer 2 der Auftrag: Zielradius 8 m, Gesamtlast einschließlich Lastaufnahmemittel unbekannt. Ein Fragezeichen hebt die fehlende Masse hervor.",
    zeichnung: '<rect x="55" y="80" width="310" height="150" fill="#e5eff3" stroke="currentColor" stroke-width="3"/>' + line(55,135,365,135) + line(185,80,185,230) + text(70,115,"Radius") + text(200,115,"max. kg") + text(80,185,"8 m") + text(220,185,"1200") + text(410,100,"Ziel: 8 m") + text(410,190,"Last: ? kg") + text(70,305,"Gesamtlast schließt Lastaufnahmemittel ein",16), bereiche: [[335,180],[470,240]],
    optionen: [["Die Gesamtlast muss vor einem Vergleich mit 1200 kg geklärt werden.",true],["Mit den vorliegenden Angaben lässt sich die Tabellenprüfung noch nicht abschließen.",true],["Die unbekannte Last darf ohne weitere Angaben mit 0 kg angesetzt werden.",false]],
    erklaerung: "Eine zulässige Höchstlast sagt noch nichts über die tatsächliche Gesamtlast aus. Die fehlende Angabe wird geklärt; sie wird weder geschätzt noch als null behandelt. Auch eine bestandene Schulprüfung wäre keine reale Kranfreigabe.",
  },
];

export const LERNSPIEL_WIEDERHOLUNGEN: BildAufgabe[] = REDAKTION.map(r => {
  const spiel = LERNSPIELE.find(s => s.id === `lf01-${r.art}`);
  if (!spiel) throw new Error(`Lernspiel für Bild-Wiederholung fehlt: ${r.art}`);
  const id = `spiel-${spiel.id}-${r.slug}`;
  return {
    id, version: 1, projektId: "ziegeldach", art: "massnahme", titel: r.titel,
    lernziel: spiel.lernziel, lernzielIds: [...spiel.einheitIds], lfIds: [spiel.lfId], minuten: 1,
    svg: frame(r.titel, r.zeichnung + r.bereiche.map(([x,y],i)=>mark(x,y,i+1)).join("")),
    bildbeschreibung: r.beschreibung, bildbereiche: r.bereiche.map(([x,y],i)=>({id:`bereich-${i+1}`,nummer:i+1,x,y})),
    aktivitaet: { id: `${id}-auswahl`, version: 1, typ: "baustellenfall", titel: r.titel,
      auftrag: "Wähle alle passenden Aussagen.", situation: r.situation,
      optionen: r.optionen.map(([text,korrekt],i)=>({id:`o${i+1}`,text,korrekt})), erklaerung: r.erklaerung },
  } satisfies BildAufgabe;
});

export function getLernspielWiederholung(id: string): BildAufgabe | undefined {
  return LERNSPIEL_WIEDERHOLUNGEN.find(a => a.id === id);
}
export function lernspielWiederholungRoute(id: string): string | undefined {
  const index = LERNSPIEL_WIEDERHOLUNGEN.findIndex(a => a.id === id);
  return index < 0 ? undefined : `/lernen/lf01/spiele#lf01-${REDAKTION[index].art}`;
}
