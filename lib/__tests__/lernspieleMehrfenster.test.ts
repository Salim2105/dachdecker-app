import { IDBFactory } from "fake-indexeddb";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/** Resetting the module registry gives each simulated tab its own storage cache;
 * both connections still use the same real fake-indexeddb database.
 */
async function tab() {
  vi.resetModules();
  const storage = await import("@/lib/lernSpeicher");
  await storage.initializeStorage();
  return {
    storage,
    stand: await import("@/lib/lernspieleStand"),
    logik: await import("@/lib/lernspieleLogik"),
    inhalte: await import("@/lib/lernspieleInhalte"),
    nachweise: await import("@/lib/lernspieleNachweise"),
    diagnose: await import("@/lib/lerndiagnose"),
  };
}
type Tab = Awaited<ReturnType<typeof tab>>;
async function abgeben(t: Tab, id: string) {
  let s = t.stand.neuerLernspielStand(t.inhalte.getLernspiel(id)!);
  s = t.stand.spielHilfe(s, "hinweis");
  const auftrag = s.definition.auftraege[0];
  s = t.stand.rueckgaengigSpielAntwort(s, t.logik.spielMusterAntwort(auftrag.varianten[0]));
  s = t.stand.pruefeSpielAuftrag(s);
  t.stand.speichereLernspielStand(s);
  await t.storage.flushStorage();
  t.nachweise.syncLernspielNachweise(s);
  await t.storage.flushStorage();
  return s;
}

beforeEach(() => {
  vi.resetModules();
  localStorage.clear();
  vi.stubGlobal("indexedDB", new IDBFactory());
});
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe("Lernspiele mit unabhängigen Fenster-Caches", () => {
  it("lädt vor der Bearbeitung den inzwischen gespeicherten Versuch einschließlich Erstabgabe und Hilfen", async () => {
    const a = await tab(), b = await tab();
    const vorher = await abgeben(a, "lf01-plan");
    // This is the stale catalog cache that used to create an empty replacement.
    expect(b.stand.ladeLernspielStand("lf01-plan")).toBeNull();
    await b.storage.refreshStorage();
    const geladen = b.stand.ladeLernspielStand("lf01-plan")!;
    expect(geladen).toEqual(vorher);
    const weiter = b.stand.aendereSpielAntwort(geladen, {typ:"wert", feld:"wert", wert:"123"});
    b.stand.speichereLernspielStand(weiter);
    await b.storage.flushStorage();
    const frisch = await tab(), dauerhaft = frisch.stand.ladeLernspielStand("lf01-plan")!;
    expect(dauerhaft.id).toBe(vorher.id);
    expect(dauerhaft.abgaben).toEqual(vorher.abgaben);
    expect(dauerhaft.hilfen).toEqual(vorher.hilfen);
    expect(dauerhaft.antworten["plan-1"].werte.wert).toBe("123");
  });

  it("erhält bei Abgaben aus zwei veralteten Fenstern beide Auswertungen und Dedupe-Listen", async () => {
    const a = await tab(), b = await tab();
    const diagnose = '[{"version":42,"notiz":"unverändert behalten"}]';
    a.storage.appStorage.setItem(a.diagnose.DIAGNOSE_KEY, diagnose);
    await a.storage.flushStorage();
    const erster = await abgeben(a, "lf01-baustelle"), zweiter = await abgeben(b, "lf01-plan");
    const frisch = await tab();
    expect(frisch.storage.appStorage.getItem(frisch.diagnose.DIAGNOSE_KEY)).toBe(diagnose);
    const signale = frisch.diagnose.ladeLernsignale();
    expect(signale).toHaveLength(2);
    expect(new Set(signale.map(s=>s.id))).toEqual(new Set([
      `lernspiel:${erster.abgaben["baustelle-1"][0].id}`,
      `lernspiel:${zweiter.abgaben["plan-1"][0].id}`,
    ]));
    for (const spielId of ["lf01-baustelle", "lf01-plan"]) {
      const journal = frisch.diagnose.parseLernspielSignalSpeicher(frisch.storage.appStorage.getItem(frisch.diagnose.lernspielSignaleKey(spielId)))!;
      expect(journal.ids).toHaveLength(1);
      expect(journal.signale).toHaveLength(1);
      frisch.nachweise.syncLernspielNachweise(frisch.stand.ladeLernspielStand(spielId)!);
    }
    expect(frisch.diagnose.ladeLernsignale()).toEqual(signale);
    expect(frisch.storage.appStorage.getItem(frisch.nachweise.LERNSPIEL_NACHWEISE_SYNC_KEY)).toBeNull();
  });

  it("bewahrt auch einen zwischenzeitlich gespeicherten zukünftigen Spielstand", async () => {
    const a = await tab(), b = await tab();
    const raw = '{"version":42,"notiz":"neueres Gerät"}', key = a.stand.spielStandKey("lf01-plan");
    a.storage.appStorage.setItem(key, raw);
    await a.storage.flushStorage();
    await b.storage.refreshStorage();
    expect(()=>b.stand.ladeLernspielStand("lf01-plan")).toThrow(/bleibt erhalten/);
    expect(()=>b.stand.speichereLernspielStand(b.stand.neuerLernspielStand(b.inhalte.getLernspiel("lf01-plan")!))).toThrow(/bleibt erhalten/);
    expect(b.storage.appStorage.getItem(key)).toBe(raw);
  });
});
