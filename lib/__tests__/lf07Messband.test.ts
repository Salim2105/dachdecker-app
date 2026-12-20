import { expect, it } from "vitest";
import { bandAnteil, bildAnteil, messstrecke } from "../lf07Messband";
import { PLAENE } from "../lf07Missionen";

it.each(PLAENE)("misst die drei Richtungen an der $ort getrennt in Planmetern", ({ tiefe }) => {
  const schraeg = messstrecke(1, tiefe);
  const plan = messstrecke(2, tiefe);
  const traufe = messstrecke(3, tiefe);
  expect(schraeg.start).toEqual(traufe.start);
  expect(schraeg.ende).toEqual(plan.ende);
  expect(plan.start[1]).toBe(plan.ende[1]);
  expect(schraeg.start[1]).toBeLessThan(schraeg.ende[1]);
  expect(traufe.start[2]).toBe(traufe.ende[2]);
  expect(traufe.meter).toBe(6);
  expect(plan.meter).toBe(tiefe);
  expect(schraeg.meter).toBeCloseTo(Math.sqrt(tiefe**2 + 9), 8);
});

it("misst auch bei perspektivischer Verkürzung vom bisherigen Griffpunkt aus", () => {
  expect(bandAnteil(.5, 2, 4)).toBeCloseTo(1 / 3);
  for (const z0 of [2, 5, 27]) for (const z1 of [2, 5, 27]) {
    expect(bandAnteil(-1, z0, z1)).toBe(0);
    expect(bandAnteil(2, z0, z1)).toBe(1);
    for (const anteil of [0, .1, .52, .9, 1]) {
      expect(bandAnteil(bildAnteil(anteil, z0, z1), z0, z1)).toBeCloseTo(anteil, 8);
    }
  }
});
