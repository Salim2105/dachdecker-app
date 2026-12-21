import { Blob as NodeBlob } from "node:buffer";
import { IDBFactory } from "fake-indexeddb";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LERNSPIELE, SPIELKATALOG } from "@/lib/lernspieleInhalte";
import { spielMusterAntwort } from "@/lib/lernspieleLogik";
import {
  aendereSpielAntwort, ladeLernspielStand, naechsterSpielAuftrag, neuerLernspielStand, parseLernspielStand,
  pruefeSpielAuftrag, rueckgaengigSpielAntwort, setzeSpielAuftrag, speichereLernspielStand,
  spielArchivKey, spielHilfe, spielStandKey, wiederholeLernspiel,
} from "@/lib/lernspieleStand";
import type { LernspielStand } from "@/lib/lernspieleTypen";
import { appStorage } from "@/lib/lernSpeicher";
import * as lernSpeicher from "@/lib/lernSpeicher";

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));
const plan = () => LERNSPIELE.find(s => s.art === "plan")!;
function loesen(s: LernspielStand, now = s.aktualisiertAm + 1): LernspielStand {
  const auftrag = s.definition.auftraege[s.auftragIndex];
  return rueckgaengigSpielAntwort(s, spielMusterAntwort(auftrag.varianten[s.variante]), now);
}
function falsch(s: LernspielStand): LernspielStand {
  const ausgefuellt = loesen(s), id = ausgefuellt.definition.auftraege[ausgefuellt.auftragIndex].id;
  const feld = Object.keys(ausgefuellt.antworten[id].werte)[0];
  return aendereSpielAntwort(ausgefuellt, { typ: "wert", feld, wert: "12345" }, ausgefuellt.aktualisiertAm + 1);
}
function abschliessen(s: LernspielStand): LernspielStand {
  let neu = s;
  for (let index = 0; index < s.definition.auftraege.length; index++) {
    neu = setzeSpielAuftrag(neu, index, neu.aktualisiertAm + 1);
    neu = pruefeSpielAuftrag(loesen(neu), neu.aktualisiertAm + 2);
  }
  return naechsterSpielAuftrag(neu, neu.aktualisiertAm + 1);
}

beforeEach(() => appStorage.clear());
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe("persistenter Lernspielstand", () => {
  it.each(LERNSPIELE.flatMap(def => ([0, 1] as const).map(variante => ({ def, variante }))))("lädt $def.id in Variante $variante unverändert", ({ def, variante }) => {
    const quelle = clone(def), s = neuerLernspielStand(quelle, variante, 1000);
    quelle.titel = "Später überarbeiteter Titel";
    expect(s.definition.titel).toBe(def.titel);
    expect(Object.keys(s.antworten)).toEqual(def.auftraege.map(a => a.id));
    expect(spielStandKey(def.id)).toBe(`lernspiel-stand-${def.id}-v1`);
    speichereLernspielStand(s);
    expect(ladeLernspielStand(def.id)).toEqual(s);
    expect(ladeLernspielStand(def.id)!.definition.auftraege.map(a => a.varianten[variante])).toEqual(s.definition.auftraege.map(a => a.varianten[variante]));
  });

  it.each(["kein JSON", '{"version":2,"antworten":{"notiz":"behalten"}}'])("erhält unlesbare oder zukünftige Fassungen: %s", raw => {
    const def = plan(), key = spielStandKey(def.id);
    appStorage.setItem(key, raw);
    expect(parseLernspielStand(raw)).toBeNull();
    expect(() => ladeLernspielStand(def.id)).toThrow(/bleibt erhalten/);
    expect(() => speichereLernspielStand(neuerLernspielStand(def, 0, 1000))).toThrow(/bleibt erhalten/);
    expect(appStorage.getItem(key)).toBe(raw);
  });

  it("verwirft fremde Antwort- und Hilfe-IDs sowie gefälschte Ergebnisse", () => {
    const s = pruefeSpielAuftrag(loesen(neuerLernspielStand(plan(), 0, 1000)), 1100);
    const id = s.definition.auftraege[0].id;
    for (const patch of [
      { antworten: { ...s.antworten, fremd: clone(s.antworten[id]) } },
      { hilfen: { fremd: ["hinweis"] } },
      { abgaben: { [id]: null } },
      { auftragIndex: 3 },
      { variante: "0" },
      { szene: { type: "Scene", geometries: [{ type: "BoxGeometry" }] } },
    ]) expect(parseLernspielStand(JSON.stringify({ ...s, ...patch }))).toBeNull();
    const manipuliert = clone(s);
    manipuliert.abgaben[id][0].ergebnis.erreicht += 1;
    expect(parseLernspielStand(JSON.stringify(manipuliert))).toBeNull();
  });

  it("weist veraltete Revisionen und nachträglich geänderte Aufgaben zurück", () => {
    const s = neuerLernspielStand(plan(), 0, 1000);
    speichereLernspielStand(s);
    const neu = spielHilfe(s, "hinweis", 1100);
    speichereLernspielStand(neu);
    expect(() => speichereLernspielStand({ ...s, auftragIndex: 1 })).toThrow(/neuerer/);
    const andereVariante = { ...neu, revision: neu.revision + 1, variante: 1 as const };
    expect(() => speichereLernspielStand(andereVariante)).toThrow(/Variante/);
    const geaendert = clone(neu); geaendert.revision++; geaendert.definition.titel += " korrigiert";
    expect(() => speichereLernspielStand(geaendert)).toThrow(/unverändert/);
    expect(ladeLernspielStand(plan().id)).toEqual(neu);
  });

  it("erhält die erste Abgabe bei Korrektur, Rückgängig und wiederholtem Prüfen", () => {
    let s = falsch(neuerLernspielStand(plan(), 0, 1000));
    const id = s.definition.auftraege[0].id;
    s = pruefeSpielAuftrag(s, 1100);
    expect(s.abgaben[id][0].ergebnis.richtig).toBe(false);
    const erste = clone(s.abgaben[id][0]);
    speichereLernspielStand(s);
    expect(pruefeSpielAuftrag(s, 1150)).toEqual(s);
    s = spielHilfe(s, "erklaerung", 1200);
    expect(pruefeSpielAuftrag(s, 1250).abgaben[id]).toEqual([erste]);
    s = pruefeSpielAuftrag(loesen(s, 1300), 1400);
    expect(s.abgaben[id]).toHaveLength(2);
    expect(s.abgaben[id][0]).toEqual(erste);
    expect(s.abgaben[id][1]).toMatchObject({ nachErklaerung: true, hilfen: ["erklaerung"], ergebnis: { richtig: true } });
    speichereLernspielStand(s);
    const ersetzteErste = clone(s); ersetzteErste.revision++;
    ersetzteErste.abgaben[id][0].am += 1;
    expect(() => speichereLernspielStand(ersetzteErste)).toThrow(/erste Antwort|früheren Abgaben/);
    const ohneHilfen = clone(s); ohneHilfen.revision++; ohneHilfen.hilfen[id] = [];
    expect(() => speichereLernspielStand(ohneHilfen)).toThrow();
    const rueckgaengig = rueckgaengigSpielAntwort(s, erste.antwort, 1500);
    expect(rueckgaengig.abgaben).toEqual(s.abgaben);
    expect(rueckgaengig.hilfen).toEqual(s.hilfen);
    expect(() => rueckgaengigSpielAntwort(s, { platzierung: {}, auswahl: ["fremd"], werte: {} })).toThrow(/ungültig/);
    expect(ladeLernspielStand(plan().id)).toEqual(s);
  });

  it("dokumentiert Hilfen je Auftrag und lässt sie nach einer späteren Korrektur nicht entfernen", () => {
    let s = neuerLernspielStand(plan(), 0, 1000);
    s = spielHilfe(s, "hinweis", 1100);
    s = pruefeSpielAuftrag(loesen(s), 1200);
    const id = s.definition.auftraege[0].id;
    expect(s.abgaben[id][0]).toMatchObject({ hilfen: ["hinweis"], nachErklaerung: false });
    speichereLernspielStand(s);
    const geloescht = clone(s); geloescht.revision++; geloescht.hilfen[id] = []; geloescht.abgaben[id][0].hilfen = [];
    expect(() => speichereLernspielStand(geloescht)).toThrow(/Hilfen/);
    s = setzeSpielAuftrag(s, 1, 1300);
    s = pruefeSpielAuftrag(loesen(s), 1400);
    expect(s.abgaben[s.definition.auftraege[1].id][0].hilfen).toEqual([]);
    expect(s.hilfen[id]).toEqual(["hinweis"]);
  });

  it("erhält Entwürfe beim Auftragswechsel und schließt nur nach drei aktuellen Prüfungen ab", () => {
    let s = neuerLernspielStand(plan(), 0, 1000);
    expect(() => naechsterSpielAuftrag(s, 1100)).toThrow(/Prüfe/);
    s = loesen(s);
    const ersteAntwort = clone(s.antworten[s.definition.auftraege[0].id]);
    s = setzeSpielAuftrag(s, 2, 1100);
    s = pruefeSpielAuftrag(loesen(s), 1200);
    expect(() => naechsterSpielAuftrag(s, 1300)).toThrow(/alle drei/);
    s = setzeSpielAuftrag(s, 0, 1400);
    expect(s.antworten[s.definition.auftraege[0].id]).toEqual(ersteAntwort);
    expect(() => setzeSpielAuftrag(s, -1)).toThrow(/unbekannt/);
    expect(() => setzeSpielAuftrag(s, 3)).toThrow(/unbekannt/);
    s = abschliessen(s);
    expect(s.abgeschlossenAm).not.toBeNull();
    expect(parseLernspielStand(JSON.stringify(s))).toEqual(s);
    expect(naechsterSpielAuftrag(s, s.aktualisiertAm + 1)).toEqual(s);
    expect(falsch(s).abgeschlossenAm).toBeNull();
  });
});

describe("Lernspiel wiederholen", () => {
  it("archiviert die alte Fassung vor dem ausdrücklichen Wechsel auf neue Aufgaben", async () => {
    const aktuell = LERNSPIELE.find(s => s.id === "lf02-praxis")!;
    const alteDefinition = clone(aktuell);
    alteDefinition.version = 1;
    alteDefinition.einheitIds = ["lf02-l06-e01", "lf02-l01-e01", "lf02-l08-e01"];
    for (const a of alteDefinition.auftraege) delete a.einheitId;
    const s=neuerLernspielStand(alteDefinition,0,1000);
    speichereLernspielStand(s);
    const neu = await wiederholeLernspiel(s, aktuell);
    expect(neu.definition).toEqual(aktuell);
    expect(appStorage.getItem(spielArchivKey(s))).toBe(JSON.stringify(s));
    expect(parseLernspielStand(JSON.stringify(neu))).toEqual(neu);
    expect(neu.nachErklaerung).toBe(true);
  });

  it("wartet auf das vollständige Archiv und wechselt anschließend zwischen beiden Varianten", async () => {
    const s = abschliessen(spielHilfe(neuerLernspielStand(plan(), 0, 1000), "hinweis", 1100));
    speichereLernspielStand(s);
    const vorher = JSON.stringify(s), key = spielStandKey(plan().id);
    appStorage.setItem("lernwerkstatt-private-notiz", "Unveränderte Notiz");
    let archivFertig!: () => void;
    const flush = vi.spyOn(lernSpeicher, "flushStorage").mockResolvedValueOnce().mockImplementationOnce(() => new Promise<void>(resolve => { archivFertig = resolve; }));
    const wiederholung = wiederholeLernspiel(s);
    await vi.waitFor(() => expect(flush).toHaveBeenCalledTimes(2));
    expect(appStorage.getItem(key)).toBe(vorher);
    expect(appStorage.getItem(spielArchivKey(s))).toBe(vorher);
    archivFertig();
    const neu = await wiederholung;
    expect(neu).toMatchObject({ variante: 1, auftragIndex: 0, abgeschlossenAm: null, nachErklaerung: true, abgaben: {}, hilfen: {} });
    expect(neu.id).not.toBe(s.id);
    expect(neu.definition).toEqual(s.definition);
    expect(ladeLernspielStand(plan().id)).toEqual(neu);
    expect(appStorage.getItem(spielArchivKey(s))).toBe(vorher);
    const mitAbgabe = pruefeSpielAuftrag(loesen(neu));
    expect(mitAbgabe.abgaben[mitAbgabe.definition.auftraege[0].id][0].nachErklaerung).toBe(true);
    const zweiter = await wiederholeLernspiel(mitAbgabe);
    expect(zweiter.variante).toBe(0);
    expect(appStorage.getItem(spielArchivKey(mitAbgabe))).toBe(JSON.stringify(mitAbgabe));
    expect(appStorage.getItem("lernwerkstatt-private-notiz")).toBe("Unveränderte Notiz");
  });

  it.each([1, 2, 3])("erhält den bisherigen Stand bei einem Flushfehler in Schritt %s", async schritt => {
    const s = abschliessen(neuerLernspielStand(plan(), 0, 1000));
    speichereLernspielStand(s);
    const vorher = JSON.stringify(s), flush = vi.spyOn(lernSpeicher, "flushStorage");
    for (let i = 1; i < schritt; i++) flush.mockResolvedValueOnce();
    flush.mockRejectedValueOnce(new Error("Speicher voll"));
    await expect(wiederholeLernspiel(s)).rejects.toThrow("Speicher voll");
    expect(ladeLernspielStand(plan().id)).toEqual(s);
    expect(appStorage.getItem(spielStandKey(plan().id))).toBe(vorher);
    if (schritt > 1) expect(appStorage.getItem(spielArchivKey(s))).toBe(vorher);
  });

  it("erhält den bisherigen Stand bei einem synchronen Schreibfehler", async () => {
    const s = neuerLernspielStand(plan(), 0, 1000);
    speichereLernspielStand(s);
    const set = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new DOMException("Speicher voll", "QuotaExceededError"); });
    await expect(wiederholeLernspiel(s)).rejects.toThrow();
    set.mockRestore();
    expect(ladeLernspielStand(plan().id)).toEqual(s);
    await lernSpeicher.initializeStorage();
  });

  it("überschreibt weder einen vorhandenen Archivversuch noch einen neueren Bearbeitungsstand", async () => {
    const s = neuerLernspielStand(plan(), 0, 1000);
    speichereLernspielStand(s);
    appStorage.setItem(spielArchivKey(s), "Bisheriges Archiv");
    await expect(wiederholeLernspiel(s)).rejects.toThrow(/Archivstand bleibt unverändert/);
    expect(ladeLernspielStand(plan().id)).toEqual(s);
    appStorage.removeItem(spielArchivKey(s));
    let archivFertig!: () => void;
    vi.spyOn(lernSpeicher, "flushStorage").mockResolvedValueOnce().mockImplementationOnce(() => new Promise<void>(resolve => { archivFertig = resolve; }));
    const wiederholung = wiederholeLernspiel(s);
    await vi.waitFor(() => expect(archivFertig).toBeDefined());
    const neuer = spielHilfe(s, "hinweis", 1100); speichereLernspielStand(neuer);
    archivFertig();
    await expect(wiederholung).rejects.toThrow(/neuerer Lernspielstand/);
    expect(ladeLernspielStand(plan().id)).toEqual(neuer);
  });

  it("archiviert eine nach einem Speicherfehler weiterbearbeitete Revision zusätzlich", async () => {
    const s = neuerLernspielStand(plan(), 0, 1000);
    speichereLernspielStand(s);
    const flush = vi.spyOn(lernSpeicher, "flushStorage").mockResolvedValueOnce().mockRejectedValueOnce(new Error("Archiv noch nicht gespeichert"));
    await expect(wiederholeLernspiel(s)).rejects.toThrow(/Archiv noch nicht gespeichert/);
    flush.mockRestore();
    const weiter = spielHilfe(s, "hinweis", 1100);
    speichereLernspielStand(weiter);
    await wiederholeLernspiel(weiter);
    expect(appStorage.getItem(spielArchivKey(s))).toBe(JSON.stringify(s));
    expect(appStorage.getItem(spielArchivKey(weiter))).toBe(JSON.stringify(weiter));
  });
});

describe("Lernspiel in der privaten ZIP-Sicherung", () => {
  it.each(["plan", "praxis", "lf07-praxis", "lf07-regen"] as const)("stellt $0 mit aktuellem und archiviertem Versuch vollständig wieder her", async art => {
    vi.resetModules();
    localStorage.clear();
    vi.stubGlobal("indexedDB", new IDBFactory()); vi.stubGlobal("Blob", NodeBlob);
    const storage = await import("@/lib/lernSpeicher"), stand = await import("@/lib/lernspieleStand"), backup = await import("@/lib/backup");
    await storage.initializeStorage();
    const definition = SPIELKATALOG.find(spiel => spiel.art === art || spiel.id === art)!;
    const s = abschliessen(spielHilfe(neuerLernspielStand(definition, art === "lf07-regen" ? 1 : 0, 1000), "hinweis", 1100));
    stand.speichereLernspielStand(s);
    const neu = await stand.wiederholeLernspiel(s);
    if (art === "lf07-regen") expect(neu.variante).toBe(2);
    const daten = JSON.stringify(neu), archivDaten = JSON.stringify(s);
    storage.appStorage.setItem("lernwerkstatt-notiz", "Alte Notiz bleibt erhalten.");
    const zukunft = '{"version":2,"notiz":"Fassung aus einer neueren App"}';
    storage.appStorage.setItem(stand.spielStandKey("zukunft"), zukunft);
    const publicMedia = vi.fn(() => { throw new Error("Öffentliche Medien gehören nicht ins private Archiv."); });
    vi.stubGlobal("caches", { open: publicMedia });
    const zip = backup.pruefeArchiv(await backup.exportiereArchiv())!;
    expect(zip.daten[stand.spielStandKey(definition.id)]).toBe(daten);
    expect(zip.daten[stand.spielArchivKey(s)]).toBe(archivDaten);
    expect(zip.dateien.size).toBe(0);
    storage.appStorage.clear(); await storage.flushStorage();
    await backup.importiereArchiv(zip);
    expect(stand.ladeLernspielStand(definition.id)).toEqual(neu);
    expect(stand.parseLernspielStand(storage.appStorage.getItem(stand.spielArchivKey(s)))).toEqual(s);
    expect(storage.appStorage.getItem("lernwerkstatt-notiz")).toBe("Alte Notiz bleibt erhalten.");
    expect(() => stand.ladeLernspielStand("zukunft")).toThrow(/bleibt erhalten/);
    expect(storage.appStorage.getItem(stand.spielStandKey("zukunft"))).toBe(zukunft);
    expect(publicMedia).not.toHaveBeenCalled();
  });
});
