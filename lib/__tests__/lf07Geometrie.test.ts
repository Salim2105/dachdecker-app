import { describe, expect, it } from "vitest";
import { PRAXIS_SPIELE } from "../lernspielePraxisInhalte";
import { rinnenGeometrie, rinnenSituation, rinnenWasserweg } from "../lernspieleRinne";
import type { PraxisFeld } from "../lernspieleTypen";

function regler(f?: PraxisFeld) {
  if (!f) return [undefined];
  return Array.from({ length: 1 + (f.max - f.min) / f.schritt }, (_, i) => f.min + i * f.schritt);
}

describe("LF7 · Planmaße und sichtbare Bauteile", () => {
  it("verschiebt nur das offene Rohr, der Auslauf bleibt über der Planachse", () => {
    const s = { gefaelle: 20, stutzen: 2, rohr: 3.5, laub: 0, verbunden: false,
      planStutzen: 2, planRohr: 3.5, planGefaelle: 20 };
    const offen = rinnenGeometrie(s);
    const dicht = rinnenGeometrie({ ...s, verbunden: true });
    expect(offen.rohrStart[0]).toBeCloseTo(s.stutzen + 0.48);
    expect(offen.ende[0]).toEqual(offen.rohrStart[0]);
    expect(offen.marke).toEqual(dicht.marke);
    expect(dicht.ende).toEqual(dicht.marke);
    expect(rinnenWasserweg(s).punkte.at(-1)).toEqual([s.stutzen, 0.05, dicht.ende[2]]);
  });

  it("prüft alle 160 Reglerkombinationen aus den vorhandenen Aufträgen", () => {
    const spiel = PRAXIS_SPIELE.find(s => s.id === "lf07-praxis")!;
    let anzahl = 0, vorherUnterBoden = 0, minimum = Infinity;
    for (const a of spiel.auftraege.slice(0, 2)) for (const v of a.varianten) {
      if (v.art !== "praxis") throw Error(v.id);
      const feld = (id: string) => v.felder.find(f => f.id === id);
      for (const g of regler(feld("gefaelle")))
        for (const st of regler(feld("stutzen")))
          for (const rohr of regler(feld("rohr"))) {
            const werte = { gefaelle: String(g), stutzen: String(st), rohr: String(rohr) };
            const s = rinnenSituation(v, { werte, auswahl: [], platzierung: {} });
            const m = rinnenGeometrie(s);
            const weg = rinnenWasserweg(s);
            anzahl++;
            if (1.9 - (s.stutzen + 3) * s.gefaelle / 200 - s.rohr * 0.45 < -1e-9) vorherUnterBoden++;
            minimum = Math.min(minimum, m.ende[1]);
            expect(m.ende[1]).toBeGreaterThan(0);
            expect(m.rand(-3) - m.rand(s.planStutzen ?? 2.5)).toBeCloseTo(s.gefaelle * 0.003);
            expect(m.rohrStart[1] - m.ende[1]).toBeCloseTo(s.rohr * 0.4);
            expect(weg.punkte.every(p => p[1] >= 0)).toBe(true);
            if (s.gefaelle > 0) expect(weg.punkte).toContainEqual(m.ende);
            const richtig = v.felder.filter(f => f.steuerung === "regler").every(f => Number(werte[f.id as keyof typeof werte]) === f.zielVon);
            expect(weg.fehler === null).toBe(richtig);
            if (v.station === 1) {
              expect(m.marke[1]).toBeCloseTo(0.64);
              if (richtig) expect(m.ende).toEqual(m.marke);
            }
          }
    }
    expect([anzahl, vorherUnterBoden]).toEqual([160, 36]);
    expect(minimum).toBeCloseTo(0.1);
  });
});
