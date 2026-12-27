import type { SpielPosition } from "./lernspieleTypen";

export interface Rohrmontage {
  angesetzt: boolean;
  achseOffen?: boolean;
  schnitt?: number;
  schwenk?: number;
  ausladung?: number;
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
  const stutzen = traeger && !!m?.angesetzt && !m.achseOffen && (m.schnitt ?? 3) === 3;
  const bereit = stutzen && !!s.auslauf;
  const teile = bereit && m?.mitRohr ? m.teile : 0;
  const oben = (teile & 1) === 1;
  const unten = (teile & 3) === 3;
  const rohr = (teile & 7) === 7;
  return { traeger, stutzen, bereit, oben, unten, rohr, schellen: [
    rohr && !!(teile & 8), rohr && !!(teile & 16),
  ] };
}

// 100 Modelleinheiten pro Szeneneinheit. Der Schellenring bestimmt
// die Einbauhülle. Die Wandplatte selbst darf die Wand berühren.
export const WAND = 70;
export const RING = 12.8;
export function wandmass(winkel: number, tiefe: number) {
  const rad = winkel * Math.PI / 180;
  const x = tiefe * Math.sin(rad);
  const z = -tiefe * Math.cos(rad);
  return { x, z, achse: WAND + z, frei: WAND + z - RING };
}

// Im Bereich −120° bis +120° liegt das Maximum des Kosinus am
// Punkt des Schwenkwegs, der 0 am nächsten ist. Auch Sprünge über
// den gesamten Regler dürfen die Wand nicht durchqueren.
export function schwenkFrei(von: number, bis: number, tiefe: number) {
  const kritisch = von * bis <= 0 ? 0 : Math.min(Math.abs(von), Math.abs(bis));
  return wandmass(kritisch, tiefe).frei >= 0;
}

// Die beiden Krümmungen bleiben gleich. Die gerade Strecke zwischen
// den Bögen nimmt den verstellbaren Versatz im Schulmodell auf.
export function rohrboegen(richtung: number, winkel = 0, tiefe = 42) {
  const { x, z } = wandmass(winkel, tiefe);
  const punkt = (y: number, weg: number): SpielPosition => [
    x / 100 * (weg / tiefe), y, (richtung === 1 ? -z : z) / 100 * (weg / tiefe),
  ];
  const oben = [
    punkt(-.48,0), punkt(-.54,0), punkt(-.58,2.5), punkt(-.61,8), punkt(-.65,tiefe/2),
  ];
  const unten = [
    oben[4], punkt(-.69,tiefe-8), punkt(-.72,tiefe-2.5), punkt(-.76,tiefe), punkt(-.82,tiefe),
  ];
  return { oben, unten, ende: unten[4] };
}
