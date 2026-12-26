import type { SpielPosition } from "./lernspieleTypen";

export interface Rohrmontage {
  angesetzt: boolean;
  achseOffen?: boolean;
  teile: number;
  richtung: number;
  mitRohr: boolean;
}
export const ANSCHLUSS = [
  ["Oberen Bogen einsetzen", "Oberen Bogen abnehmen"],
  ["Unteren Bogen einsetzen", "Unteren Bogen abnehmen"],
  ["Fallrohr einhängen", "Fallrohr aushängen"],
  ["Obere Schelle schließen", "Obere Schelle abnehmen"],
  ["Untere Schelle schließen", "Untere Schelle abnehmen"],
] as const;

// 1 und 2 sind die Bögen, 4 das Rohr, 8 und 16 die beiden Schellen.
// Beim Ausbau bleiben abhängige Teile zusammen auf der Ablage erreichbar.
export function teilWechsel(teile: number, index: number) {
  const bit = 1 << index;
  if (teile & bit) return index < 3 ? teile & (bit - 1) : teile & ~bit;
  const braucht = (1 << Math.min(index, 3)) - 1;
  return (teile & braucht) === braucht ? teile | bit : teile;
}

export function bauzustand(s: { montage?: Rohrmontage; rinne?: boolean; winkel?: number; sitz?: boolean; profil?: number; auslauf?: boolean }) {
  const m = s.montage;
  const traeger = (!s.profil || s.profil===2) && !!s.rinne && !s.winkel && !!s.sitz;
  const stutzen = traeger && !!m?.angesetzt && !m.achseOffen;
  const bereit = stutzen && !!s.auslauf;
  const teile = bereit && m?.mitRohr ? m.teile : 0;
  const oben = (teile & 1) === 1;
  const unten = (teile & 3) === 3;
  const rohr = (teile & 7) === 7;
  return { traeger, stutzen, bereit, oben, unten, rohr, schellen: [
    rohr && !!(teile & 8), rohr && !!(teile & 16),
  ] };
}

// Mittellinien im verkürzten Modell. Renderpfad und Wasser verwenden dieselben Punkte.
export function rohrboegen(richtung: number) {
  const z = richtung === 1 ? 1 : -1;
  const oben: SpielPosition[] = [
    [0,-.48,0], [0,-.54,0], [0,-.58,z*.025], [0,-.61,z*.08], [0,-.65,z*.21],
  ];
  const unten: SpielPosition[] = [
    oben[4], [0,-.69,z*.34], [0,-.72,z*.395], [0,-.76,z*.42], [0,-.82,z*.42],
  ];
  return { oben, unten, ende: unten[4] };
}
