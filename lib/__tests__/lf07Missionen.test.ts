import { describe, expect, it } from "vitest";
import { REGENWERKSTATT as kurs } from "../lf07Missionen";
import { getLernspiel, lernspieleFuer } from "../lernspieleInhalte";
import { bewerteSpielAntwort, neueSpielAntwort, spielMusterAntwort, validSpielDefinition } from "../lernspieleLogik";
import { neuerLernspielStand, parseLernspielStand, pruefeSpielAuftrag, naechsterSpielAuftrag, rueckgaengigSpielAntwort } from "../lernspieleStand";
import { rinnenGeometrie, rinnenSituation, rinnenWasserweg } from "../lernspieleRinne";

describe("LF7 · Vom Aufmaß zur Regenprobe", () => {
  it("ergänzt den bisherigen Katalog, ohne die alten Aufgaben zu ersetzen", () => {
    expect(lernspieleFuer("lf07")).toEqual([getLernspiel("lf07-praxis"), kurs]);
    expect(validSpielDefinition(kurs)).toBe(true);
    expect(kurs.auftraege.flatMap(a => a.varianten)).toHaveLength(24);
    expect(() => neuerLernspielStand(getLernspiel("lf07-praxis")!, 2)).toThrow();
  });
  it.each([0,1,2] as const)("speichert und prüft Plan %i mit allen acht Missionen", index => {
    let stand = neuerLernspielStand(kurs, index);
    for (const a of kurs.auftraege) {
      const v = a.varianten[index];
      if (v.art !== "praxis") throw Error(v.id);
      const antwort = spielMusterAntwort(v);
      expect(bewerteSpielAntwort(v, neueSpielAntwort(v)).richtig).toBe(false);
      if (v.station === 7) {
        const problem = rinnenWasserweg(rinnenSituation(v, neueSpielAntwort(v)));
        expect(problem.fehler).toContain(["Gefälle","Rohrweg","behindert"][index]);
        const falsch = structuredClone(antwort);
        falsch.werte.diagnose = String((index + 1) % 3 + 1);
        expect(bewerteSpielAntwort(v, falsch).richtig).toBe(false);
      }
      const s = rinnenSituation(v, antwort);
      const m = rinnenGeometrie(s);
      expect(m.ende).toEqual(m.marke);
      expect(rinnenWasserweg(s).fehler).toBeNull();
      stand = pruefeSpielAuftrag(rueckgaengigSpielAntwort(stand, antwort));
      expect(stand.abgaben[a.id][0].ergebnis.richtig).toBe(true);
      stand = naechsterSpielAuftrag(stand);
      expect(parseLernspielStand(JSON.stringify(stand))).toEqual(stand);
    }
    expect(stand.abgeschlossenAm).not.toBeNull();
  });
});
