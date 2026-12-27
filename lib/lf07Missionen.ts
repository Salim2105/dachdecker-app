import type { LernspielDefinition, PraxisFeld, PraxisVariante } from "./lernspieleTypen";

// Eigene Pläne für eine 6 m breite Traufe. Die Planwerte sind keine Herstellerangaben.
export const PLAENE = [
  { ort: "Remise", tiefe: 8, regen: 300, achse: 1.5, fall: 18, rohr: 3, halter: -1.6, fehler: 1 },
  { ort: "Werkhalle", tiefe: 10, regen: 350, achse: 2, fall: 20, rohr: 3.5, halter: 0.6, fehler: 2 },
  { ort: "Lager", tiefe: 12, regen: 400, achse: 1, fall: 12, rohr: 2.5, halter: -0.5, fehler: 3 },
];
export const LEISTUNGEN = [1.7, 2.7, 4.1];

export function schulplan(v: PraxisVariante) {
  return v.id.startsWith("lf07-regen-") ? PLAENE[Number(v.id.slice(-1)) - 1] : undefined;
}

const de = (n: number) => n.toLocaleString("de-DE");
function mass(id: string, label: string, einheit: string, min: number, max: number,
  schritt: number, ziel: number, erklaerung: string, start = min): PraxisFeld {
  return { id, label, einheit, min, max, schritt, start, zielVon: ziel, zielBis: ziel,
    erklaerung, steuerung: "regler", spalten: 1 };
}
function wahl(id: string, label: string, optionen: string[], ziel: number, grund: string): PraxisFeld {
  return { ...mass(id, label, "", 0, optionen.length, 1, ziel, grund), optionen, steuerung: "auswahl" };
}

const titel = ["Dach aufmessen", "Zufluss bemessen", "Halter setzen", "Gefälle einstellen",
  "Rinne einlegen", "Stutzen platzieren", "Fallrohr anschließen", "Regenprobe"];
const ziele = [
  "Die wirksame Fläche bei senkrechtem Regen bestimmen.",
  "Die Leistung des gesamten Wasserwegs mit dem berechneten Zufluss vergleichen.",
  "Die Rinne am geplanten Befestigungspunkt tragen.",
  "Die Höhendifferenz entlang der Fließstrecke berechnen.",
  "Die vorbereitete Rinne im Steckmodell ausrichten und sichern.",
  "Eine Achse vom Plan an die Traufe übertragen.",
  "Eine lotrechte Verbindung zur Anschlussmarke herstellen.",
  "Einen Fehler am Wasserweg erkennen und die Reparatur überprüfen.",
];

function aufgaben(plan: typeof PLAENE[number], index: number): PraxisVariante[] {
  const { ort, tiefe, regen, achse, fall, rohr, halter, fehler } = plan;
  const flaeche = tiefe * 6, q = Number((flaeche * regen / 10000).toFixed(2));
  const weg = achse + 3;
  const transferBreite = [5, 8, 7][index];
  const transferTiefe = [10, 7, 5][index];
  const transferRegen = [320, 250, 360][index];
  const transfer = transferBreite * transferTiefe * transferRegen / 10000;
  const frage = (text: string, richtig: string, falsch: [string, string], grund: string) => {
    const optionen = [...falsch];
    const pos = (index + text.length) % 3;
    optionen.splice(pos, 0, richtig);
    return wahl("begruendung", text, optionen, pos + 1, grund);
  };
  function mission(station: PraxisVariante["station"], auftrag: string, daten: string,
    hinweis: string, felder: PraxisFeld[], phasen: string[]): PraxisVariante {
    const erklaerung = felder.map(f => f.erklaerung).join(" ");
    return {
      id: `lf07-regen-${station + 1}-${index + 1}`, modell: "lf07", art: "praxis", station,
      titel: ort + " · " + titel[station], auftrag, gegeben: [daten], hinweis, erklaerung,
      verstehen: ziele[station] + " " + hinweis, felder, dauer: 9,
      schritte: phasen.map((titel, i) => ({ titel, erklaerung: i === 3 ? "Vergleiche das Ergebnis am Modell mit deinem Plan." : ziele[station] })),
      modellgrenze: "Vereinfachtes Schulmodell mit verkürzter Dachtiefe und Rohrlänge sowie überhöhtem Gefälle. Die Abfolge gilt für dieses Steckmodell. Für reale Anlagen gelten Planung, Fachregeln und Systemvorgaben.",
    };
  }
  const fehlertexte = ["Gefälle läuft zurück", "Verbindung zum Rohr fehlt", "Laub sperrt den Wasserweg"];
  return [
    mission(0, "Wähle die Messrichtung am Dach. Bestimme die waagerechte Tiefe und die wirksame Fläche.",
      `Traufe 6 m. Im Grundriss reicht das Dach von Achse 1 m bis Achse ${tiefe + 1} m. Die geneigte Länge beträgt ${de(Math.hypot(tiefe, 3))} m. Der Regen fällt senkrecht.`,
      "Blicke von oben auf das Dach. Bilde zuerst die Differenz der Achsmaße.",
      [wahl("band", "Maßband anlegen", ["Entlang der Ziegel", "Waagerecht quer zur Traufe", "Parallel zur Traufe"], 2,
        "Bei senkrechtem Regen zählt der waagerechte Grundriss. Die schräge Länge würde die Fläche vergrößern."),
       mass("tiefe", "Waagerechte Tiefe", "m", 0, 15, 0.5, tiefe, `Die Differenz der Achsmaße beträgt ${tiefe} m.`),
       mass("flaeche", "Wirksame Fläche", "m²", 0, 100, 1, flaeche, `6 m × ${tiefe} m ergeben ${flaeche} m².`),
       frage("Warum diese Fläche?", "Senkrechter Regen trifft die waagerechte Projektion", ["Die geneigte Länge ist immer maßgebend", "Nur die Breite der Rinne zählt"], "Entscheidend ist der Grundriss der hier beregneten Fläche.")],
      ["Bezugskante finden", "Band ausziehen", "Projektion vergleichen", "Fläche kontrollieren"]),
    mission(1, "Berechne den Zufluss. Wähle das kleinste Übungsset mit ausreichender Leistung.",
      `Unabhängige Kontrollrechnung mit der Planfläche ${flaeche} m², Regenspende ${regen} l/(s·ha), Abflussbeiwert 1,0. Die Werte der Sets beziehen sich auf den gesamten Modellweg.`,
      "Ein Hektar hat 10 000 m². Multipliziere Fläche, Regenspende und Beiwert und rechne die Fläche in Hektar um.",
      [mass("hektar", "Wirksame Planfläche in Hektar", "ha", 0, 0.02, 0.0001, flaeche / 10000, "Ein Hektar entspricht 10 000 Quadratmetern."),
       mass("zufluss", "Regenwasserzufluss", "l/s", 0, 6, 0.01, q, `${flaeche} × ${regen} × 1 ÷ 10 000 ergibt ${de(q)} l/s.`),
       wahl("leistung", "Entwässerungsset", LEISTUNGEN.map(n => de(n) + " l/s"), LEISTUNGEN.findIndex(n => n >= q) + 1,
         "Ein zu kleines Set überlastet die Rinne. Ein größeres als nötig erfüllt den Auswahlauftrag nicht."),
       frage("Was begrenzt die Leistung?", "Die engste Leistungsgrenze im Wasserweg", ["Die Anzahl der Halter", "Allein die Fallrohrlänge"], "Rinne, Stutzen und Rohr müssen jeweils den Zufluss bewältigen.")],
      ["Regen setzt ein", "Wasser sammelt sich", "Engpass beobachten", "Leistung bewerten"]),
    mission(2, "Wähle das tragende Teil. Schiebe es zur freien Befestigung und richte die Aufnahme aus.",
      `Linke Kante bei x = −3 m. Freier Befestigungspunkt ${de(halter + 3)} m rechts davon. Die Aufnahme muss das Rinnenprofil von unten umschließen.`,
      "Miss ab der linken Kante in positiver x-Richtung. Überlege, welches Teil Lasten in die Traufbohle überträgt.",
      [wahl("material", "Materialplatz", ["Rohrschelle", "Ablaufstutzen", "Rinnenhalter"], 3, "Nur der Halter stützt an dieser Stelle die Rinne."),
       mass("halterachse", "Halterachse", "m", -2.7, 2.8, 0.1, halter, `−3 m plus Planabstand ergibt ${de(halter)} m.`, 0),
       wahl("lage", "Öffnung der Aufnahme", ["Nach unten", "Nach oben"], 2, "Die Rinne liegt in der nach oben offenen Aufnahme.")],
      ["Material ansehen", "Befestigung finden", "Aufnahme ausrichten", "Auflager prüfen"]),
    mission(3, "Berechne die Höhendifferenz und stelle das Rinnenende ein.",
      `Vom Hochpunkt bis zur Stutzenachse sind es ${de(weg)} m. Der Hochpunkt liegt bei 2,55 m. Der Plan verlangt auf dieser Strecke ${de(fall / weg)} mm je Meter.`,
      "Multipliziere die Strecke bis zur Achse mit der Absenkung je Meter. Prüfe das Vorzeichen.",
      [mass("gefaelle", "Höhenunterschied zum Stutzen", "mm", -20, 60, 1, fall, `${de(weg)} m × ${de(fall / weg)} mm/m ergeben ${fall} mm Absenkung.`, -8),
       mass("zielhoehe", "Höhe am Stutzen über Bezug", "m", 2.49, 2.57, .001, (2550-fall)/1000, "Ziehe die Absenkung in Metern von der Höhe des Hochpunkts ab."),
       frage("Wo liegt der Tiefpunkt der Messstrecke?", "Am Stutzen", ["Am Hochpunkt", "Immer genau in der Mitte"], "Das geplante Gefälle führt vom Hochpunkt zur Öffnung.")],
      ["Hochpunkt prüfen", "Rinne verfolgen", "Fließrichtung prüfen", "Planmaß vergleichen"]),
    mission(4, "Drehe die vorbereitete Rinne, setze sie in die Halter und sichere sie in der vorgesehenen Reihenfolge.",
      `Die 6 m lange Traufe erhält ein durchgehendes halbrundes Profil mit beweglicher Lagerung. Die Öffnung im Profil liegt im Plan ${de(weg)} m von links. Kontrolliere zuerst die Lage der Halter. Der Verschluss greift erst nach dem Einlegen.`,
      "Prüfe, welche Seite Regen aufnehmen kann und ob die Rinne vor dem Sichern aufliegt.",
      [mass("winkel", "Drehung um die Längsachse", "°", -180, 180, 45, 0, "Die Öffnung der halbrunden Rinne muss oben liegen.", [90, -90, 180][index]),
       { ...mass("einlegen", "Montage am Steckmodell", "", 0, 21, 1, 12, "Zuerst einlegen, dann den Verschluss sichern."), steuerung: "folge", optionen: ["Rinne einlegen", "Verschluss sichern"] },
       wahl("profil", "Zuschnitt für die Traufe", ["Halbrund · 5 m", "Halbrund · 6 m", "Kastenprofil · 6 m"], 2, "Form und Länge müssen zu den halbrunden Haltern und der gesamten Traufe passen."),
       wahl("bewegung", "Längenausdehnung", ["Längsbewegung nach Systemvorgabe ermöglichen", "Jeden Halter starr mit dem Blech verbinden"], 1, "Temperaturänderungen verändern die Länge. Die vorgesehene Beweglichkeit muss erhalten bleiben."),
       frage("Was ist vor dem Einlegen zu prüfen?", "Tragfähige und ausgerichtete Halter", ["Ob das Fallrohr die Rinne trägt", "Ob die Rinne bereits gefüllt ist"], "Die Halter bestimmen Lage und Gefälle der Rinne.")],
      ["Profil ansehen", "Einlegen", "Verschluss kontrollieren", "Sitz bewerten"]),
    mission(5, "Bestimme die Stutzenachse aus dem rechten Randabstand. Zeichne an, schneide die Öffnung aus und entgrate die Kante. Setze den Stutzen unter die Öffnung.",
      `Rechte Kante x = +3 m. Die geplante Öffnung liegt ${de(3 - achse)} m links der Kante.`,
      "Vom rechten Rand aus nimmt der x-Wert nach links ab.",
      [mass("stutzen", "Stutzenposition", "m", -2, 2, 0.5, achse, `3 m minus Randabstand ergibt x = ${de(achse)} m.`, 0),
       mass("schnitt", "Rinnenöffnung herstellen", "", 0, 3, 1, 3, "Nach dem Anzeichnen die Startöffnung herstellen, entlang der Kontur schneiden und die Kante entgraten."),
       wahl("ausrichtung", "Auslauf ausrichten", ["Seitlich vom Bogen weg", "Nach unten zum Rohrbogen"], 2,
         "Am Schulmodell muss der Auslauf senkrecht nach unten zum Bogen zeigen."),
       { ...mass("ansetzen", "Stutzen am Profil befestigen", "", 0, 1, 1, 1, "Setze das Formstück am eingestellten Ort ein. Kontrolliere den Sitz direkt unter der Öffnung."), steuerung: "schalter" },
       frage("Wozu dient der Stutzen?", "Er verbindet Rinnenöffnung und Rohrweg", ["Er ersetzt einen Rinnenhalter", "Er erzeugt das Gefälle"], "Nur unter der Öffnung kann er das gesammelte Wasser aufnehmen.")],
      ["Rand finden", "Achse messen", "Öffnung anfahren", "Übergang prüfen"]),
    mission(6, "Stelle den Versatz in der Draufsicht ein. Montiere zwei Bögen, das lotrechte Fallrohr und beide Schellen. Prüfe Muffe und Anschluss.",
      `Unterkante Stutzen bei ${de(rohr + 0.9)} m. Das Bogenpaar überbrückt 40 cm Höhe und führt zur Wand. Anschluss bei 0,50 m. Die Steckmaße sind berücksichtigt. Draufsicht im Schulmodell: Stutzenachse 70, Anschlussachse 28 Modelleinheiten vor der Wand. Der Anschluss liegt direkt hinter dem Stutzen. Schließe beide Schellen.`,
      "Bestimme zuerst die Höhe unter dem Bogenpaar. Ziehe davon die Anschlusshöhe ab. Prüfe die Achsen auch von der Seite.",
      [mass("schwenk", "Schwenkwinkel", "°", -120, 120, 1, 0, "Richte beide Bögen ohne seitlichen Versatz auf die Anschlussachse aus.", [35,-40,30][index]),
       mass("ausladung", "Montagetiefe", "ME", 25, 65, 1, 42, "Ziehe den Wandabstand des Anschlusses vom Wandabstand des Stutzens ab.", [32,48,36][index]),
       mass("rohr", "Fallrohrlänge im Modell", "m", 1, 4, 0.5, rohr, `Die Höhendifferenz ergibt ${de(rohr)} m.`),
       mass("lot", "Abweichung vom Lot", "°", -15, 15, 5, 0, "Ein schräges Rohr verfehlt die unter dem Bogen liegende Anschlussachse.", [10,-10,15][index]),
       wahl("verbinden", "Rohrende am Bogen", ["Offen lassen", "Muffe verbinden"], 2, "Ohne geschlossene Verbindung läuft Wasser am Rohr vorbei."),
       { ...mass("bauteile", "Rohrweg montieren", "", 0, 31, 1, 31, "Bringe beide Bögen und das Rohr an. Sichere das Rohr mit beiden Schellen."), steuerung: "maske" }],
      ["Bogen prüfen", "Lot verfolgen", "Länge vergleichen", "Anschluss kontrollieren"]),
    mission(7, "Starte die Regenprobe, finde den Fehler und wähle eine passende Reparatur. Prüfe den Wasserweg erneut.",
      "Prüfe zuerst deine Anlage. Schalte dann den zusätzlichen Störfall ein. Beobachte die Fließrichtung und die erste Stelle, an der der Wasserweg abbricht.",
      "Beginne an der Dachfläche. Beobachte, ob das Wasser den Stutzen und anschließend den Rohranschluss erreicht.",
      [wahl("diagnose", "Fehlerbild", fehlertexte, fehler, "Im Ausgangszustand gilt hier „" + fehlertexte[fehler - 1] + "“."),
       wahl("reparatur", "Eingriff", ["Laub entfernen", "Gefälle nach Plan ausrichten", "Rohrverbindung schließen"], [2,3,1][index], "Der Eingriff muss die erste Unterbrechung im Wasserweg beheben."),
       mass("transfer", `Neues Dach · ${transferBreite} m × ${transferTiefe} m Grundriss, ${transferRegen} l/(s·ha), Beiwert 1,0. Wie groß ist der Zufluss?`, "l/s", 0, 6, .01, transfer, "Multipliziere Grundfläche, Regenspende und Beiwert und teile durch 10 000."),
       frage("Welcher Wasserweg muss durchgängig sein?", "Dach → Rinne → Stutzen → Rohr → Anschluss", ["Dach → Halter → Rohr", "Rinne → Schelle → Anschluss"], "Halter und Schellen befestigen die Anlage. Sie führen kein Regenwasser.")],
      ["Regen beobachten", "Rinnenlauf prüfen", "Übergang verfolgen", "Austritt kontrollieren"]),
  ];
}

const varianten = PLAENE.map(aufgaben);
export const REGENWERKSTATT: LernspielDefinition = {
  id: "lf07-regen", version: 5, lfId: "lf07", art: "praxis",
  titel: "Vom Aufmaß zur Regenprobe", minuten: 45,
  kurz: "Acht Missionen an einer Traufe. Bei jeder Wiederholung wechselst du zum nächsten der drei Baupläne.",
  lernziel: "Du vermisst das Dach, dimensionierst den Wasserweg und prüfst deine Montage am Modell.",
  // Zuerst ein Nachweisziel je Mission, dann ergänzende Einstiege aus dem Kurs.
  einheitIds: ["03-e02","03-e03","01-e01","05-e01","05-e02","01-e02","05-e03","06-e03","03-e01","02-e01"].map(k => "lf07-k" + k),
  auftraege: titel.map((titel, i) => ({
    id: "lf07-regen-" + (i + 1), titel, lernziel: ziele[i],
    varianten: varianten.map(v => v[i]),
  })),
};
