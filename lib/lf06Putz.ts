import type { SpielAntwort } from "./lernspieleTypen";

// Nummerierung wie auf der Bedienkarte, von oben links nach unten rechts.
// Vier Schadstellen liegen jeweils in einem der zwölf Arbeitsfelder.
export const SCHADSTELLEN = [0, 3, 8, 11] as const;
export const GANZE_WAND = 4095;
export const feldnummern = (maske: number) => SCHADSTELLEN.flatMap((i, j) => maske & (1 << j) ? [i + 1] : []);

export function unterPutz(putz: number) {
  return SCHADSTELLEN.reduce<number>((wert, i, j) => putz & (1 << i) ? wert | (1 << j) : wert, 0);
}

export function anhaften(vorher: number, nachher: number, haftgrund: number, sauber: number) {
  // Nur frisch belegte Felder erhalten den aktuellen Untergrund. Eine spätere
  // Korrektur an der Wand repariert keine schon überdeckte lose Stelle.
  return (haftgrund & unterPutz(nachher)) | (sauber & unterPutz(nachher & ~vorher));
}

export function losenPutzEntfernen(putz: number, haftgrund: number) {
  return SCHADSTELLEN.reduce<number>((wert, i, j) => haftgrund & (1 << j) ? wert : wert & ~(1 << i), putz);
}

export function putzAktion(alt: SpielAntwort, neu: SpielAntwort, feld: string, sauber: number) {
  const w = alt.werte, n = neu.werte;
  if (feld === "haftgrund") return alt;
  if (feld === "haftprobe") {
    if (Number(w.putz) !== GANZE_WAND || n.haftprobe !== "1") return alt;
  }
  if (feld === "putz") {
    const maske = Number(n.putz);
    if (!Number.isInteger(maske) || maske < 0 || maske > GANZE_WAND) return alt;
    if (maske !== Number(w.putz)) {
      n.haftgrund = String(anhaften(Number(w.putz), maske, Number(w.haftgrund), sauber));
      n.haftprobe = "0";
    }
  }
  return neu;
}

export type Wandpunkt = { x: number; y: number };
export function wandfeld({x, y}: Wandpunkt) {
  if (x < -2.64 || x >= 2.64 || y < .08 || y >= 3.92) return -1;
  return 4 * (2 - Math.floor((y - .08) / 1.28)) + Math.floor((x + 2.64) / 1.32);
}

export function kellenzug(maske: number, von: Wandpunkt, bis: Wandpunkt, abnehmen: boolean) {
  const dx = bis.x - von.x, dy = bis.y - von.y;
  const schritte = Math.max(1, Math.ceil(Math.hypot(dx, dy) / .08));
  for (let i = 0; i <= schritte; i++) {
    const feld = wandfeld({x: von.x + dx * i / schritte, y: von.y + dy * i / schritte});
    if (feld >= 0) maske = abnehmen ? maske & ~(1 << feld) : maske | (1 << feld);
  }
  return maske;
}
