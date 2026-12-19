import { describe, expect, it } from "vitest";
import { getCurriculum } from "./curriculum";
import {
  abgabe,
  gueltigerEinstieg,
  leseMission,
  missionen,
  missionsKey,
  modelle,
  startMission,
} from "./spielpfad";
import { bewerteAktivitaet } from "./aktivitaeten";
import { lernspieleFuer } from "./lernspieleInhalte";
describe("Spielpfad", () => {
  it("bindet alle Einheiten der 18 Bereiche an validierte Missionen", () => {
    const keys = new Set<string>();
    let kapitel = 0;
    expect(Object.keys(modelle)).toHaveLength(18);
    for (const lf of Object.keys(modelle)) {
      expect(lernspieleFuer(lf).length).toBeGreaterThan(0);
      const kurs = getCurriculum(lf)!;
      kapitel += kurs.kapitel.length;
      const alle = missionen(lf);
      expect(alle).toHaveLength(kurs.kapitel.flatMap((k) => k.einheiten).length);
      for (const e of alle) {
        expect(gueltigerEinstieg(lf, "mission-" + e.id)).toBe(true);
        const s = startMission(e),
          a = e.aktivitaet,
          r = s.antwort;
        expect(bewerteAktivitaet(a, r).richtig).toBe(false);
        if (a.typ === "zuordnen") r.zuordnung = Object.fromEntries(a.paare.map((p) => [p.id, p.id]));
        else if (a.typ === "reihenfolge") r.reihenfolge = a.schritte.map((x) => x.id);
        else r.auswahl = a.optionen.filter((o) => o.korrekt).map((o) => o.id);
        const neu = abgabe(e, { ...s, tipp: true, erklaerung: "Eigene Notiz" });
        expect(neu.abgeschlossen, e.id).toBe(true);
        expect(leseMission(e, JSON.stringify(neu))).toEqual(neu);
        expect(abgabe(e, neu)).toBe(neu);
        keys.add(missionsKey(e));
      }
    }
    expect(kapitel).toBe(86);
    expect(keys.size).toBe(347);
  });
  it("weist ungültige Verweise und defekte Stände zurück", () => {
    const e = missionen("lf13a")[0];
    expect(gueltigerEinstieg("lf13b", "mission-" + e.id)).toBe(false);
    expect(gueltigerEinstieg("wiso", "werkplatz")).toBe(false);
    expect(leseMission(e, "unlesbar")).toBeNull();
  });
});
