import { LEISTUNGEN, schulplan } from "./lf07Missionen";
import type { PraxisVariante, SpielAntwort, SpielPosition } from "./lernspieleTypen";
import { abweichung } from "./lf07Anriss";
import { bauzustand, rohrboegen, wandmass, type Rohrmontage } from "./lf07Montage";
export interface RinnenSituation {
  montage?: Rohrmontage;
  profil?: number;
  gefaelle: number;
  stutzen: number;
  rohr: number;
  laub: number;
  planStutzen?: number;
  planRohr?: number;
  planGefaelle?: number;
  lot?: number;
  oeffnung?: number;
  ueberlast?: boolean;
  sitz?: boolean;
  verbunden?: boolean;
  winkel?: number;
  halterachse?: number;
  material?: number;
  lage?: number;
  band?: number;
  tiefe?: number;
  flaeche?: number;
  zufluss?: number;
  halter?: boolean;
  rinne?: boolean;
  auslauf?: boolean;
  fallrohr?: boolean;
}
// Nur Modellkoordinaten. Die Eingaben bleiben mm (Höhendifferenz) und m (Rohr).
export const RINNEN_ROHRMASSSTAB = 0.4;
export const LAUBSTELLEN = [-2.3, -0.8, 0.7, 2.2];
// Im Werkstück liegen alle vier Laubstellen zwischen dem linken Ende
// und der Öffnung. Ältere Spiele behalten ihre festen Koordinaten.
export function laubstellen(s: RinnenSituation) {
  const lauf = (s.oeffnung ?? s.stutzen) + 3;
  return s.montage ? [.14,.38,.63,.88].map(teil => -3 + lauf * teil) : LAUBSTELLEN;
}
export const BOGEN: SpielPosition[] = [
  [0, -0.53, 0], [0, -0.56, 0.16], [0, -0.56, 0.48], [0, -0.65, 0.65],
];

export function rinnenSituation(v: PraxisVariante, antwort: SpielAntwort): RinnenSituation {
  const feld = (id: string) => v.felder.find(f => f.id === id);
  const wert = (id: string, standard: number) => {
    const f = feld(id);
    const raw = antwort.werte[id]?.trim();
    const n = Number(raw?.replace(",", "."));
    return f && raw && n >= f.min && n <= f.max ? n : f?.start ?? standard;
  };
  const plan = schulplan(v);
  if (plan) {
    const fehler = v.station === 7 ? plan.fehler : 0;
    const eingriff = wert("reparatur", 0);
    const leistung = LEISTUNGEN[wert("leistung", 0) - 1] ?? 0;
    const verbunden = wert("verbinden", 2) === 2 && (fehler !== 2 || eingriff === 3);
    return {
      ...(feld("ansetzen") || feld("bauteile") ? {
        montage: { angesetzt: wert("ansetzen",1)===1, teile: wert("bauteile",0), richtung: wert("versatz",2), mitRohr: v.station===6 },
        rinne: true, auslauf: wert("ausrichtung",2) === 2,
      } : {}),
      gefaelle: fehler === 1 && eingriff !== 2 ? -plan.fall : wert("gefaelle", plan.fall),
      stutzen: wert("stutzen", plan.achse), rohr: wert("rohr", plan.rohr),
      planStutzen: plan.achse, planRohr: plan.rohr, planGefaelle: plan.fall,
      oeffnung: plan.achse, lot: wert("lot", 0), verbunden,
      laub: fehler === 3 && eingriff !== 1 ? 2 : 0,
      ueberlast: v.station === 1 && leistung < 6 * plan.tiefe * plan.regen / 10000,
      winkel: wert("winkel", 0), sitz: wert("einlegen", 12) === 12,
      halterachse: wert("halterachse", plan.halter), material: wert("material", 3),
      lage: wert("lage", 2), band: wert("band", 0), tiefe: wert("tiefe", 0),
      flaeche: wert("flaeche", 0), zufluss: wert("zufluss", 0),
    };
  }
  const teile = feld("montage")
    ? montierbar(montageSchritte(antwort.werte.montage ?? ""))
    : [1, 2, 3, 4];
  return {
    gefaelle: wert("gefaelle", 20), stutzen: wert("stutzen", 2.5),
    rohr: wert("rohr", 2.35), laub: wert("laub", 0),
    planStutzen: feld("stutzen")?.zielVon, planRohr: feld("rohr")?.zielVon,
    planGefaelle: feld("gefaelle")?.zielVon,
    halter: teile.includes(1), rinne: teile.includes(2),
    auslauf: teile.includes(3), fallrohr: teile.includes(4),
  };
}

export function rinnenGeometrie(s: RinnenSituation) {
  const planX = s.planStutzen ?? 2.5;
  // Die Höhendifferenz gilt bis zur festen Planachse. Verschieben des
  // Stutzens verändert weder den Rinnenwinkel noch den Zielanschluss.
  const neigung = s.gefaelle * 0.003 / (planX + 3);
  const rand = (x: number) => 2.55 - (x + 3) * neigung;
  const wasser = (x: number) => rand(x) - 0.3;
  const massstab = s.montage ? .35 : RINNEN_ROHRMASSSTAB;
  const laenge = s.rohr * massstab;
  const [dx, versatz, z] = s.montage ? rohrboegen(s.montage.richtung,s.montage.schwenk,s.montage.ausladung).ende : BOGEN[BOGEN.length - 1];
  // Die offene Muffe liegt neben dem festen Bogen. Nur das Rohr und sein Griff
  // werden versetzt. Der Regen fällt weiterhin direkt vom Bogen zum Boden.
  const rohrStart: SpielPosition = [
    s.stutzen + (s.montage ? dx : 0) + (s.verbunden === false ? 0.48 : 0), rand(s.stutzen) + versatz, z,
  ];
  const drehung = (s.lot ?? 0) * Math.PI / 180;
  const ende: SpielPosition = [rohrStart[0] + Math.sin(drehung) * laenge,
    rohrStart[1] - Math.cos(drehung) * laenge, z];
  const marke: SpielPosition = [
    planX, 2.55 - (s.planGefaelle ?? s.gefaelle) * 0.003 + versatz
      - (s.planRohr ?? s.rohr) * massstab, s.montage ? -.42 : z,
  ];
  return { rand, wasser, neigung, laenge, rohrStart, ende, marke, drehung };
}

/** Coordinates belong to the illustrative model, not a hydraulic simulation. */
export function rinnenWasserweg(s: RinnenSituation): {
  punkte: SpielPosition[];
  fehler: string | null;
} {
  const { wasser: h, rand, ende, marke } = rinnenGeometrie(s);
  const dach: SpielPosition[] = [[-2.8, 3.27, -2.45], [-2.8, 2.67, -0.54], [-2.8, 2.65, -0.12]];
  if (s.profil===1 || s.profil===3) return {
    punkte: [...dach,[-2.8,.05,0]],
    fehler: s.profil===1 ? "Die Rinne ist zu kurz. Am Traufende fehlt ein Stück." : "Ein Kastenprofil liegt nicht in den halbrunden Haltern.",
  };
  if (s.rinne === false)
    return {
      punkte: [...dach, [-2.8, 2.6, 0], [-2.8, 0.05, 0.5]],
      fehler: "Die Rinne fehlt: Wasser fällt an der Traufe vorbei.",
    };
  if (s.halter === false) {
    const x = s.halterachse ?? -2.8;
    return {
      punkte: [...dach, [-2.8, h(-2.8), 0], [x, h(x), 0]],
      fehler: "Auflager ungesichert. Prüfe Rinnenhalter, Achse und Öffnung. Die Probe endet vor der Belastung.",
    };
  }
  if (s.ueberlast || s.winkel || s.sitz === false) {
    return {
      punkte: [...dach, [-2.8, h(-2.8), 0], [-2.8, rand(-2.8) + 0.06, 0.38], [-2.8, 0.05, 0.8]],
      fehler: s.ueberlast ? "Die verfügbare Leistung reicht für den Planregen nicht aus."
        : s.winkel ? "Das Profil ist verdreht. Prüfe die Öffnung."
        : "Der Verschluss greift erst nach dem Einlegen.",
    };
  }
  if (s.gefaelle < 0)
    return {
      punkte: [
        ...dach,
        [-2.8, h(-2.8), 0],
        [-3.1, h(-3.1), 0],
        [-3.3, 0.05, 0.4],
      ],
      fehler: "Das Gefälle führt vom vorgesehenen Auslauf weg.",
    };
  if (s.gefaelle === 0)
    return {
      punkte: [...dach, [-2.8, h(-2.8), 0], [-2.45, h(-2.45), 0]],
      fehler: "Die Rinne ist waagerecht. Das geplante Gefälle zum Stutzen fehlt.",
    };
  const xs = laubstellen(s);
  const index = xs.findIndex(
    (x, i) => (s.laub & (1 << i)) !== 0 && x <= (s.oeffnung ?? s.stutzen),
  );
  if (index >= 0) {
    const x = xs[index];
    return {
      punkte: [
        ...dach,
        [-2.8, h(-2.8), 0],
        [x, h(x) + 0.2, 0],
        [x, h(x) + 0.3, 0.5],
        [x, 0.05, 0.8],
      ],
      fehler: `Der Wasserweg ist an Stelle ${index + 1} behindert.`,
    };
  }
  const bau = bauzustand(s);
  if (s.montage?.schnitt !== undefined) {
    const x = s.stutzen;
    const bis = (ende: number): SpielPosition[] => [...dach, [-2.8,h(-2.8),0], [ende,h(ende),0]];
    if (s.montage.achseOffen || !s.montage.schnitt) return {
      punkte: bis(2.95), fehler: s.montage.achseOffen ? "Die Stutzenachse fehlt. Zeichne sie in Auftrag 6 an."
        : "Der Rinnenboden ist geschlossen. Stelle die Öffnung am Anriss her.",
    };
    if (s.montage.schnitt !== 3 || Math.abs(x - s.planStutzen!) > 1e-8) return {
      punkte: [...bis(x), [x,.05,0]],
      fehler: s.montage.schnitt === 1 ? "Die Startöffnung ist zu klein. Schneide die Kontur aus."
        : s.montage.schnitt === 2 ? "Die Schnittkante hat noch einen Grat. Entgrate sie vor der Montage."
        : "Die Stutzenöffnung liegt " + (100*Math.abs(x-s.planStutzen!)).toLocaleString("de-DE") + " cm " +
          (x < s.planStutzen! ? "links" : "rechts") + " der Planachse. Zeichne auf einem neuen Profil an.",
    };
  }
  if (s.montage && !bau.stutzen) {
    const x = s.oeffnung ?? s.stutzen;
    return { punkte: [...dach, [-2.8,h(-2.8),0], [x,h(x),0], [x,.05,0]],
      fehler: s.montage.achseOffen ? "Die Stutzenachse fehlt. Zeichne sie in Auftrag 6 an." : "Der Stutzen fehlt unter der Öffnung. Prüfe den Materialplatz." };
  }
  if (s.oeffnung !== undefined && Math.abs(s.stutzen - s.oeffnung) > 1e-8)
    return {
      punkte: [...dach, [-2.8, h(-2.8), 0], [s.oeffnung, h(s.oeffnung), 0], [s.oeffnung, 0.05, 0]],
      fehler: s.montage ? abweichung(s.stutzen, s.oeffnung) : "Der Stutzen sitzt neben der Rinnenöffnung. Prüfe die Bezugskante.",
    };
  const upper: SpielPosition[] = [
    ...dach,
    [-2.8, h(-2.8), 0],
    [s.stutzen, h(s.stutzen), 0],
    [s.stutzen, h(s.stutzen) - 0.18, 0],
  ];
  if (s.auslauf === false)
    return {
      punkte: [...upper, [s.stutzen, 0.05, 0]],
      fehler: s.montage ? "Der Stutzen zeigt seitlich am Rohrweg vorbei." : "Am Auslauf fehlt der Stutzen.",
    };
  if (s.montage && !s.montage.mitRohr) return {punkte: upper, fehler: null};
  const boegen = rohrboegen(s.montage?.richtung ?? 2,s.montage?.schwenk,s.montage?.ausladung);
  const weg = !s.montage ? BOGEN : !bau.oben ? [] : !bau.unten ? boegen.oben : [...boegen.oben, ...boegen.unten.slice(1)];
  const bogen = weg.map(([dx, dy, z]): SpielPosition =>
    [s.stutzen + dx, rand(s.stutzen) + dy, z]);
  if (s.montage && !bau.rohr) {
    const z = bogen.at(-1)?.[2] ?? 0;
    return { punkte: [...upper, ...bogen, [bogen.at(-1)?.[0] ?? s.stutzen,.05,z]],
      fehler: !bau.oben ? "Unter dem Stutzen fehlt der erste Rohrbogen."
        : !bau.unten ? "Der zweite Rohrbogen fehlt am Übergang." : "Das Fallrohr fehlt unter dem Bogenpaar." };
  }
  if (s.fallrohr === false || s.verbunden === false)
    return {
      punkte: [...upper, ...bogen, [bogen.at(-1)?.[0] ?? s.stutzen, 0.05, ende[2]]],
      fehler: "Vom Stutzen fehlt der angeschlossene Rohrweg.",
    };
  const punkte = [...upper, ...bogen, ende];
  if (s.montage?.ausladung !== undefined && (s.montage.schwenk || s.montage.ausladung !== 42)) {
    const mass = wandmass(s.montage.schwenk ?? 0,s.montage.ausladung);
    return {punkte: [...punkte,[ende[0],.05,ende[2]]],
      fehler: mass.frei < 0 ? "Die Schelle kollidiert mit der Wand. Verringere die Montagetiefe."
        : mass.x ? "Der Bogen ist seitlich ausgeschwenkt. Prüfe die Achsen in der Draufsicht."
        : "Die Montagetiefe stimmt nicht. Prüfe den Wandabstand in der Seitenansicht."};
  }
  if (s.montage && ende[2] !== marke[2]) return {
    punkte: [...punkte,[ende[0],.05,ende[2]]], fehler: "Das Bogenpaar lenkt das Rohr von der Wand weg. Prüfe den Versatz in der Seitenansicht.",
  };
  if (s.planRohr !== undefined && (Math.abs(ende[0]-marke[0]) > 1e-8 || Math.abs(s.rohr-s.planRohr) > 1e-8)) {
    const fehler = s.lot ? "Das Rohr steht schräg und verfehlt die Anschlussachse." : ende[0] !== marke[0]
      ? "Das Wasser tritt neben dem Anschluss aus. Prüfe den Abstand von der linken Bezugskante."
      : s.rohr < s.planRohr
        ? "Zwischen Rohr und Anschluss bleibt eine Lücke. Vergleiche die beiden Planhöhen."
        : "Das Rohr reicht über den Anschluss hinaus. Prüfe die senkrechte Länge.";
    return { punkte: [...punkte, [ende[0], 0.05, ende[2]]], fehler };
  }
  if (s.montage && !bau.schellen.every(Boolean)) return {
    punkte: [...upper,...bogen], fehler: "Fallrohr ungesichert. Kontrolliere die " + (!bau.schellen[0] ? "obere" : "untere") + " Schelle vor dem Belastungstest.",
  };
  return {
    punkte,
    fehler: s.planGefaelle !== undefined && s.gefaelle !== s.planGefaelle
      ? "Das Wasser läuft zum Stutzen, aber die Höhendifferenz weicht vom Plan ab."
      : null,
  };
}
export function montageSchritte(wert: string): number[] {
  const text = wert.trim();
  if (!/^[+]?\d+(?:[.,]0+)?$/.test(text)) return [];
  const code = String(Number(text.replace(",", ".")));
  return /^[1-4]{1,4}$/.test(code) && new Set(code).size === code.length
    ? code.split("").map(Number)
    : [];
}
export function montierbar(folge: number[]): number[] {
  const result: number[] = [];
  for (const n of folge) {
    if (n === 1 || result.includes(n - 1)) result.push(n);
  }
  return result;
}
