import type { SpielAntwort, SpielVariante } from "@/lib/lernspieleTypen";

/** Same decimal syntax as the answer checker; never changes a valid input's value. */
export function spielZahl(text: string | undefined, fallback: number): number {
  const value = text?.trim() ?? "";
  if (!/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(value)) return fallback;
  const result = Number(value.replace(",", "."));
  return Number.isFinite(result) ? result : fallback;
}

export interface SpielGrenzen {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

/** Extreme drafts stay in the answer; only their drawing is suspended. */
export const SPIEL_ZEICHENGRENZE = 1000;

export function spielGeometrie(variante: SpielVariante, antwort: SpielAntwort) {
  const laenge = spielZahl(antwort.werte.laenge, 3.5);
  const radius = spielZahl(antwort.werte.radius, 2);
  const x = spielZahl(antwort.werte.x, variante.art === "winkel" ? variante.startPunkt[0] : 1);
  const y = spielZahl(antwort.werte.y, variante.art === "winkel" ? variante.startPunkt[1] : 1);
  const aktuell = variante.art === "winkel" ? [x, y] : variante.art === "plan" ? [laenge] : variante.art === "kran" ? [radius] : [];
  const uebergross = aktuell.some(value => Math.abs(value) > SPIEL_ZEICHENGRENZE);
  const unphysikalisch = (variante.art === "plan" && laenge <= 0) || (variante.art === "kran" && radius <= 0);
  const darstellbar = !uebergross && !unphysikalisch;
  const hinweis = uebergross
    ? "Dein Wert liegt außerhalb des darstellbaren Bereichs (bis 1000 m). Die Eingabe bleibt erhalten."
    : unphysikalisch
      ? `Für das Modell muss ${variante.art === "kran" ? "der Radius" : "die Länge"} größer als 0 m sein. Deine Eingabe bleibt erhalten.`
      : null;
  const grenzen: SpielGrenzen = { minX: -10, maxX: 10, minZ: -8, maxZ: 8 };

  if (darstellbar) {
    if (variante.art === "plan") grenzen.minX = Math.min(grenzen.minX, 1 - laenge - 1);
    if (variante.art === "winkel") {
      // Focus the actual triangle; the larger clickable board remains available by zooming.
      grenzen.minX = Math.min(-2, x - 2);
      grenzen.maxX = Math.max(variante.basisM + 2, x + 2);
      grenzen.minZ = Math.min(-3, -y - 2);
      grenzen.maxZ = Math.max(3, -y + 2);
    }
    if (variante.art === "kran") {
      // The arm runs along world +x; fit its entire 20-m reach and longer drafts.
      grenzen.minX = -7;
      grenzen.maxX = -4 + Math.max(20, radius);
      grenzen.minZ = -6;
      grenzen.maxZ = 3;
    }
  }

  return {
    laenge, radius, x, y, darstellbar, hinweis, grenzen,
    mittelpunkt: [(grenzen.minX + grenzen.maxX) / 2, (grenzen.minZ + grenzen.maxZ) / 2] as [number, number],
    spannweite: Math.max(grenzen.maxX - grenzen.minX, grenzen.maxZ - grenzen.minZ),
  };
}
