import type { SpielVariante } from "./lernspieleTypen";

// Die rechte Endkappe liegt im 6-m-Schulmodell bei x = +3 m.
// Das Band misst von rechts nach links. Intern ganze Dezimeter, auch bei x = 0.
export const BAND_DM = 60;
export const KANTE_DM = BAND_DM / 2;

export function mitRinnenband(v: SpielVariante) {
  return v.art === "praxis" && v.modell === "lf07" && v.station === 5 &&
    v.felder.some(f => f.id === "ansetzen") && v.felder.some(f => f.id === "stutzen");
}

export function anrissX(dm: number): number | null {
  if (!Number.isInteger(dm) || dm < 10 || dm > 50) return null;
  return (KANTE_DM - dm) / 10;
}

export function meter(n: number) {
  return n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 3 }) + " m";
}

export function abweichung(ist: number, soll: number) {
  const differenz = ist - soll;
  if (Math.abs(differenz) <= 1e-8) return null;
  const cm = Math.abs(differenz * 100);
  const betrag = cm < .1 ? "weniger als 1 mm" : cm.toLocaleString("de-DE", {maximumFractionDigits: 1}) + " cm";
  return "Der Stutzen sitzt " + betrag + (differenz < 0 ? " links" : " rechts") +
    " von der Rinnenöffnung. Das Wasser fällt am Stutzen vorbei. Miss erneut von der rechten Kante.";
}

type Punkt = { x: number; y: number };
export type Bandpunkt = Punkt & { dm: number };

// Bei schrägem Blick sind die projizierten Teilstriche unterschiedlich weit
// auseinander. Deswegen keine feste Umrechnung von Pixeln in Meter verwenden.
export function teilstrich(skala: Bandpunkt[], hand: Punkt) {
  let abstand = Infinity;
  let dm: number | null = null;
  for (const p of skala) {
    const d = (hand.x - p.x) ** 2 + (hand.y - p.y) ** 2;
    if (d < abstand) {
      abstand = d;
      dm = p.dm;
    }
  }
  return dm;
}

export type Rinnenband = {
  dm: number;
  einstellen: (dm: number | ((vorher: number) => number)) => void;
};
