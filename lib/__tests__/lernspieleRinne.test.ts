import { describe, it, expect } from "vitest";
import {
  montageSchritte,
  montierbar,
  rinnenWasserweg,
} from "../lernspieleRinne";
describe("tatsächlicher Wasserweg und Montageabhängigkeiten", () => {
  const setup = { gefaelle: 20, stutzen: 2.5, rohr: 2.35, laub: 0 };
  it.each([0, 1, 2, 3])(
    "verlegt den Rückstau zur tatsächlichen Laubstelle %i",
    (i) => {
      const r = rinnenWasserweg({ ...setup, laub: 1 << i });
      expect(r.fehler).toContain(`Stelle ${i + 1}`);
      expect(r.punkte.at(-1)?.[0]).toBe([-2.3, -0.8, 0.7, 2.2][i]);
    },
  );
  it("richtet den Rohrweg nach der eingegebenen Position und Länge aus", () => {
    const a = rinnenWasserweg({ ...setup, stutzen: -0.5, rohr: 1.5 });
    const b = rinnenWasserweg({ ...setup, stutzen: 1.5, rohr: 3 });
    expect(a.punkte.at(-1)?.[0]).toBe(-0.5);
    expect(b.punkte.at(-1)?.[0]).toBe(1.5);
    expect(a.punkte.at(-1)?.[1]).not.toBe(b.punkte.at(-1)?.[1]);
    // Correct 3 m pipe ends at the visible connection above the ground.
    expect(b.punkte.at(-1)?.[1]).toBeCloseTo(1.9 - 0.06 * 4.5 / 5.5 - 3 * 0.4);
  });
  it("verhindert schwebende Montage und führt Wasser an der fehlenden Verbindung aus", () => {
    expect(montierbar([4, 2, 1, 3])).toEqual([1]);
    expect(montierbar([1, 2, 3, 4])).toEqual([1, 2, 3, 4]);
    expect(rinnenWasserweg({ ...setup, fallrohr: false }).fehler).toContain(
      "Rohrweg",
    );
    expect(rinnenWasserweg({ ...setup, auslauf: false }).fehler).toContain(
      "Stutzen",
    );
    expect(montageSchritte("1224")).toEqual([]);
    expect(montageSchritte("12")).toEqual([1, 2]);
    expect(montageSchritte(" 1234,0 ")).toEqual([1, 2, 3, 4]);
    expect(montageSchritte("1e0")).toEqual([]);
    expect(montageSchritte("0")).toEqual([]);
  });
});
