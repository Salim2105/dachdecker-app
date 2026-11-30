import type { SpielPosition } from "./lernspieleTypen";
export interface RinnenSituation {
  gefaelle: number;
  stutzen: number;
  rohr: number;
  laub: number;
  halter?: boolean;
  rinne?: boolean;
  auslauf?: boolean;
  fallrohr?: boolean;
}
// The vertical pipe is compressed so its connection remains above the plinth.
export const RINNEN_ROHRMASSSTAB = 0.45;
/** Coordinates belong to the illustrative model, not a hydraulic simulation. */
export function rinnenWasserweg(s: RinnenSituation): {
  punkte: SpielPosition[];
  fehler: string | null;
} {
  const h = (x: number) => 2.25 - ((x + 3) * s.gefaelle) / 200;
  const start: SpielPosition = [-2.8, 3.6, -2.1];
  if (s.rinne === false)
    return {
      punkte: [start, [-2.8, 2.6, 0], [-2.8, 0.05, 0.5]],
      fehler: "Die Rinne fehlt: Wasser fällt an der Traufe vorbei.",
    };
  if (s.halter === false)
    return {
      punkte: [start, [-2.8, h(-2.8), 0], [-2.8, 0.05, 1]],
      fehler:
        "Ohne Halter ist die Rinne nicht in der geplanten Lage gesichert.",
    };
  if (s.gefaelle < 0)
    return {
      punkte: [
        start,
        [-2.8, h(-2.8), 0],
        [-3.1, h(-3.1), 0],
        [-3.3, 0.05, 0.4],
      ],
      fehler: "Das Gefälle führt vom vorgesehenen Auslauf weg.",
    };
  const xs = [-2.3, -0.8, 0.7, 2.2];
  const index = xs.findIndex(
    (x, i) => (s.laub & (1 << i)) !== 0 && x <= s.stutzen,
  );
  if (index >= 0) {
    const x = xs[index];
    return {
      punkte: [
        start,
        [-2.8, h(-2.8), 0],
        [x, h(x) + 0.2, 0],
        [x, h(x) + 0.3, 0.5],
        [x, 0.05, 0.8],
      ],
      fehler: `Der Wasserweg ist an Stelle ${index + 1} behindert.`,
    };
  }
  const upper: SpielPosition[] = [
    start,
    [-2.8, h(-2.8), 0],
    [s.stutzen, h(s.stutzen), 0],
    [s.stutzen, h(s.stutzen) - 0.18, 0],
  ];
  if (s.auslauf === false)
    return {
      punkte: [...upper, [s.stutzen, 0.05, 0]],
      fehler: "Am Auslauf fehlt der Stutzen.",
    };
  if (s.fallrohr === false)
    return {
      punkte: [...upper, [s.stutzen, 0.05, 0.6]],
      fehler: "Vom Stutzen fehlt der angeschlossene Rohrweg.",
    };
  const ende: SpielPosition = [
    s.stutzen,
    h(s.stutzen) - 0.35 - s.rohr * RINNEN_ROHRMASSSTAB,
    0.65,
  ];
  return {
    punkte: [...upper, [s.stutzen, h(s.stutzen) - 0.35, 0.65], ende],
    fehler: null,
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
