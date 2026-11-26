import { describe, expect, it } from "vitest";
import { getCurriculum } from "@/lib/curriculum";
import { getLernspiel, lernspieleFuer, LERNSPIELE as ALLE_SPIELE } from "@/lib/lernspieleInhalte";
import { bewerteSpielAntwort, neueSpielAntwort, spielAntwortVollstaendig, spielMusterAntwort, validSpielDefinition } from "@/lib/lernspieleLogik";

const LERNSPIELE = ALLE_SPIELE.filter(s=>s.lfId === "lf01");
const varianten = LERNSPIELE.flatMap(s => s.auftraege.flatMap(a => a.varianten));

describe("LF1-Lernspielinhalte", () => {
  it("liefert fünf vollständige Spiele mit drei Aufträgen und je zwei Varianten", () => {
    expect(LERNSPIELE.map(s => s.id)).toEqual(["lf01-baustelle", "lf01-sicherheit", "lf01-plan", "lf01-winkel", "lf01-kran"]);
    expect(varianten).toHaveLength(30);
    expect(new Set(varianten.map(v => v.id)).size).toBe(30);
    expect(lernspieleFuer("lf01")).toEqual(LERNSPIELE);
    expect(lernspieleFuer("lf02")).toHaveLength(1);
    expect(getLernspiel("unbekannt")).toBeUndefined();
    const einheitIds = new Set(getCurriculum("lf01")!.kapitel.flatMap(k => k.einheiten.map(e => e.id)));
    for (const spiel of LERNSPIELE) {
      expect(getLernspiel(spiel.id)).toBe(spiel);
      expect(validSpielDefinition(spiel), spiel.id).toBe(true);
      expect(spiel.auftraege).toHaveLength(3);
      expect(spiel.lernziel.startsWith("Du ")).toBe(true);
      expect(spiel.minuten).toBeGreaterThanOrEqual(8);
      expect(spiel.einheitIds.every(id => einheitIds.has(id))).toBe(true);
      for (const a of spiel.auftraege) {
        expect(a.varianten).toHaveLength(2);
        expect(a.lernziel.startsWith("Du ")).toBe(true);
        expect(a.varianten[0]).not.toEqual(a.varianten[1]);
      }
    }
  });

  it.each(varianten)("$id besitzt überprüfbare Schuldaten, Hinweise und eine erreichbare vollständige Lösung", v => {
    expect(v.gegeben.length).toBeGreaterThanOrEqual(3);
    for (const t of [v.titel, v.auftrag, v.hinweis, v.erklaerung, v.modellgrenze, ...v.gegeben]) expect(t.trim().length).toBeGreaterThan(8);
    expect(v.modellgrenze).toMatch(/Schul|Schuldaten/);
    const muster = spielMusterAntwort(v);
    expect(spielAntwortVollstaendig(v, muster)).toBe(true);
    const ergebnis = bewerteSpielAntwort(v, muster);
    expect(ergebnis.richtig).toBe(true);
    expect(ergebnis.erreicht).toBe(ergebnis.moeglich);
    expect(ergebnis.kriterien.every(k => k.id && k.titel && k.erklaerung && k.richtig)).toBe(true);
    expect(new Set(ergebnis.kriterien.map(k => k.id)).size).toBe(ergebnis.moeglich);
    const start = neueSpielAntwort(v);
    expect(spielAntwortVollstaendig(v, start)).toBe(false);
    expect(bewerteSpielAntwort(v, start).richtig).toBe(false);
    expect(start).not.toEqual(muster);
  });

  it("hält alle Layoutziele in der Szene und akzeptierte Flächen außerhalb von Haus und Wegen", () => {
    for (const v of varianten) {
      if (v.art !== "baustelle") continue;
      expect(v.ziele.find(z => z.id === "a")?.position).toEqual([-4, 0, 1]);
      expect(v.ziele.find(z => z.id === "b")?.position).toEqual([-4, 0, 6.5]);
      expect(v.ziele.find(z => z.id === "c")?.position).toEqual([-8, 0, 1]);
      for (const z of v.ziele) {
        expect(z.label).toMatch(/^[A-F]$/);
        expect(z.label).not.toMatch(/richtig|frei|geeignet|✓/i);
        expect(z.position[0]).toBeGreaterThanOrEqual(-10);
        expect(z.position[0]).toBeLessThanOrEqual(10);
        expect(z.position[1]).toBe(0);
        expect(Math.abs(z.position[2])).toBeLessThanOrEqual(8);
      }
      for (const o of v.objekte) {
        expect(o.gueltigeZiele.length).toBeGreaterThanOrEqual(2);
        for (const id of o.gueltigeZiele) {
          const [x, , z] = v.ziele.find(ziel => ziel.id === id)!.position;
          expect(x === -8 || z === 6.5).toBe(false);
          expect(x >= 1 && x <= 7 && z >= -4.5 && z <= 0.5).toBe(false);
        }
      }
    }
  });

  it("beschreibt ungefährliche Distraktoren und vollständige Schutzmaßnahmen", () => {
    for (const v of varianten) {
      if (v.art !== "sicherheit") continue;
      expect(v.bereiche.filter(b => b.gefaehrlich)).toHaveLength(2);
      expect(v.bereiche.filter(b => !b.gefaehrlich)).toHaveLength(1);
      for (const b of v.bereiche) {
        expect(b.erklaerung.length).toBeGreaterThan(30);
        expect(b.massnahmen.some(m => m.geeignet)).toBe(true);
        expect(b.massnahmen.some(m => !m.geeignet)).toBe(true);
      }
      expect(v.gegeben.join(" ")).toMatch(/Schulfall/);
    }
  });

  it("enthält keine allgemeine Hebefreigabe oder übertragene Verkehrsregeln", () => {
    const texte = JSON.stringify(LERNSPIELE);
    expect(texte).not.toMatch(/150\s*m|Schranken|Personenkran/);
    for (const v of varianten.filter(v => v.art === "kran")) {
      expect(v.gegeben.join(" ")).toMatch(/einschließlich Lastaufnahmemittel/);
      expect(v.modellgrenze).toMatch(/keine Herstellerdaten/);
      expect(v.gegeben.join(" ")).toMatch(/nicht interpoliert/);
    }
  });

  it("weist beschädigte Fach- und Metadaten in gespeicherten Definitionen zurück", () => {
    const kopie = (id: string) => structuredClone(getLernspiel(id)!);
    const leer = kopie("lf01-plan"); leer.auftraege[0].varianten[0].modellgrenze = "";
    expect(validSpielDefinition(leer)).toBe(false);
    const falsch = kopie("lf01-plan");
    const plan = falsch.auftraege[0].varianten[0]; if (plan.art === "plan") plan.realLaengeM = 999;
    expect(validSpielDefinition(falsch)).toBe(false);
    const weg = kopie("lf01-baustelle");
    const layout = weg.auftraege[0].varianten[0]; if (layout.art === "baustelle") layout.objekte[0].gueltigeZiele = ["b"];
    expect(validSpielDefinition(weg)).toBe(false);
    const doppelt = kopie("lf01-kran"); doppelt.auftraege[1].varianten[0].id = doppelt.auftraege[0].varianten[0].id;
    expect(validSpielDefinition(doppelt)).toBe(false);
    const fehlend = kopie("lf01-sicherheit"); fehlend.auftraege.pop();
    expect(validSpielDefinition(fehlend)).toBe(false);
    const unsicher = kopie("lf01-plan"); unsicher.auftraege[0].id = "__proto__";
    expect(validSpielDefinition(unsicher)).toBe(false);
    const fremdfeld = { ...kopie("lf01-plan"), mesh: { type: "Mesh" } };
    expect(validSpielDefinition(fremdfeld)).toBe(false);
    const fremdNested = kopie("lf01-kran");
    Object.assign(fremdNested.auftraege[0].varianten[0], { callback: () => {} });
    expect(validSpielDefinition(fremdNested)).toBe(false);
    const luecke = kopie("lf01-kran"); delete luecke.auftraege[1];
    expect(validSpielDefinition(luecke)).toBe(false);
    for (const wert of [null, [], {}, "lf01-plan"]) expect(validSpielDefinition(wert)).toBe(false);
  });
});
