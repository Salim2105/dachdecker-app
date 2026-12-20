import type { SpielPosition } from "./lernspieleTypen";

/** Die räumliche Skizze verkürzt die Tiefe. Abgelesen wird in Planmetern. */
export function messstrecke(band: number, tiefe: number) {
  const start: SpielPosition = [-3, band === 2 ? 3.51 : 2.71, -.54];
  const ende: SpielPosition = band === 3 ? [3, 2.71, -.54] : [-3, 3.51, -2.72];
  const meter = band === 3 ? 6 : band === 2 ? tiefe : Math.hypot(tiefe, 3);
  return { start, ende, meter };
}

/** Ein auf den Bildschirm projiziertes Band hat keine gleichmäßige Skala.
 * z0 und z1 sind die positiven Abstände entlang der Kameraachse. */
export function bandAnteil(bild: number, z0: number, z1: number) {
  const t = Math.max(0, Math.min(1, bild));
  return t * z0 / ((1 - t) * z1 + t * z0);
}

export function bildAnteil(anteil: number, z0: number, z1: number) {
  return bandAnteil(anteil, z1, z0);
}
