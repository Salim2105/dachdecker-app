import { beforeEach, describe, expect, it, vi } from "vitest";
import { REGENWERKSTATT } from "@/lib/lf07Missionen";
import { LERNSPIELE } from "@/lib/lernspieleInhalte";
import { spielMusterAntwort } from "@/lib/lernspieleLogik";
import { LERNSPIEL_NACHWEISE_SYNC_KEY, syncLernspielNachweise } from "@/lib/lernspieleNachweise";
import { setzeSpielAuftrag, neuerLernspielStand, pruefeSpielAuftrag, rueckgaengigSpielAntwort, spielHilfe } from "@/lib/lernspieleStand";
import type { LernspielStand } from "@/lib/lernspieleTypen";
import { appStorage } from "@/lib/lernSpeicher";
import { DIAGNOSE_KEY, ladeLernsignale, lernspielSignaleKey, speichereLernsignaleEinmal } from "@/lib/lerndiagnose";
import { ladeKompetenzNachweise } from "@/lib/kompetenzNachweise";
import { ladeFortschritt } from "@/lib/progress";
import { loadReviewRecords } from "@/lib/review";

const now = Date.UTC(2026,10,24,12);
const plan = LERNSPIELE.find(s => s.art === "plan")!;
function ausfuellen(s: LernspielStand): LernspielStand {
  const variante = s.definition.auftraege[s.auftragIndex].varianten[s.variante];
  return rueckgaengigSpielAntwort(s, spielMusterAntwort(variante), s.aktualisiertAm + 1);
}
function abgeben(s: LernspielStand): LernspielStand { return pruefeSpielAuftrag(s,s.aktualisiertAm + 1); }
beforeEach(() => { vi.restoreAllMocks(); appStorage.clear(); });

describe("Lernspiel-Abgaben ehrlich und einmalig auswerten", () => {
  it("wertet Anschauen, Hilfen und unbestätigte Entwürfe nicht als Antwort", () => {
    let s = neuerLernspielStand(plan,0,now);
    syncLernspielNachweise(s);
    s = ausfuellen(spielHilfe(s,"hinweis",now+10));
    syncLernspielNachweise(s);
    expect(ladeLernsignale()).toEqual([]);
    expect(appStorage.getItem(LERNSPIEL_NACHWEISE_SYNC_KEY)).toBeNull();
  });

  it("übernimmt jede tatsächlich abgegebene Variante mit ihrer eigenen ID und Zeit", () => {
    for (const spiel of LERNSPIELE) for (const variante of [0,1] as const) {
      const s = abgeben(ausfuellen(neuerLernspielStand(spiel,variante,now)));
      const auftrag = s.definition.auftraege[0], abgabe = s.abgaben[auftrag.id][0];
      syncLernspielNachweise(s);
      const signal = ladeLernsignale().find(x => x.id === `lernspiel:${abgabe.id}`)!;
      expect(signal).toMatchObject({ quelle:"projekt", aufgabeId:auftrag.varianten[variante].id,
        lernzielId:spiel.einheitIds[0], am:abgabe.am, richtig:true, hilfen:[], route:`/lernen/${spiel.lfId}/spiele#${spiel.id}` });
      expect(signal.thema).toContain("Lernspiel:");
    }
    expect(ladeLernsignale()).toHaveLength(LERNSPIELE.length * 2);
    expect(ladeFortschritt()).toEqual({});
    expect(ladeKompetenzNachweise()).toEqual([]);
    expect(loadReviewRecords()).toEqual({});
  });

  it("hält Neustart und Resynchronisierung ohne zusätzliche Signale aus", () => {
    const s = abgeben(ausfuellen(neuerLernspielStand(plan,0,now)));
    syncLernspielNachweise(s);
    const vorher = ladeLernsignale(), marker = appStorage.getItem(lernspielSignaleKey(plan.id));
    syncLernspielNachweise(JSON.parse(JSON.stringify(s)));
    expect(ladeLernsignale()).toEqual(vorher);
    expect(appStorage.getItem(lernspielSignaleKey(plan.id))).toBe(marker);
  });

  it("übernimmt die Hilfen genau zum Abgabezeitpunkt und markiert eine geöffnete Erklärung", () => {
    const s = abgeben(ausfuellen(spielHilfe(spielHilfe(neuerLernspielStand(plan,0,now),"hinweis",now+1),"erklaerung",now+2)));
    syncLernspielNachweise(s);
    expect(ladeLernsignale()[0].hilfen).toEqual(["hinweis","erklaerung","direkt-nach-erklaerung"]);
  });

  it("bezieht spätere Hilfen und veränderte Entwürfe nicht rückwirkend auf die erste Abgabe", () => {
    let s = abgeben(ausfuellen(neuerLernspielStand(plan,0,now)));
    const original = s.abgaben[s.definition.auftraege[0].id][0];
    s = spielHilfe(s,"erklaerung",s.aktualisiertAm+10);
    const id = s.definition.auftraege[0].id;
    s = rueckgaengigSpielAntwort(s,{ ...s.antworten[id], werte:{...s.antworten[id].werte,wert:"999"} },s.aktualisiertAm+10);
    syncLernspielNachweise(s);
    expect(ladeLernsignale()).toHaveLength(1);
    expect(ladeLernsignale()[0]).toMatchObject({ am:original.am, richtig:true, hilfen:[] });
  });

  it("bewahrt den Erstfehler und die anschließend richtige Nacharbeit getrennt", () => {
    let s = ausfuellen(neuerLernspielStand(plan,0,now));
    const id = s.definition.auftraege[0].id;
    s = rueckgaengigSpielAntwort(s,{ ...s.antworten[id], werte:{...s.antworten[id].werte,wert:"999"} },s.aktualisiertAm+1);
    s = abgeben(s); syncLernspielNachweise(s);
    s = abgeben(ausfuellen(s)); syncLernspielNachweise(s);
    const signale = ladeLernsignale();
    expect(signale).toHaveLength(2);
    expect(signale[0]).toMatchObject({ id:`lernspiel:${s.abgaben[id][0].id}`, richtig:false, hilfen:[] });
    expect(signale[1]).toMatchObject({ id:`lernspiel:${s.abgaben[id][1].id}`, richtig:true, hilfen:["direkt-nach-erklaerung"] });
    syncLernspielNachweise(s);
    expect(ladeLernsignale()).toEqual(signale);
  });

  it("erzeugt nach Kürzung der Diagnosehistorie keine alten Abgaben erneut", () => {
    const s = abgeben(ausfuellen(neuerLernspielStand(plan,0,now)));
    syncLernspielNachweise(s);
    const signal = ladeLernsignale()[0];
    speichereLernsignaleEinmal(Array.from({length:241},(_,i)=>({ ...signal,id:`anderes-${i}`,am:now+1000+i })));
    expect(ladeLernsignale().some(x=>x.id===signal.id)).toBe(false);
    const vorher = appStorage.getItem(DIAGNOSE_KEY);
    syncLernspielNachweise(s);
    expect(appStorage.getItem(DIAGNOSE_KEY)).toBe(vorher);
  });

  it("committet Signale und Dedupe-IDs gemeinsam und kann einen Schreibfehler wiederholen", () => {
    const s = abgeben(ausfuellen(neuerLernspielStand(plan,0,now)));
    const original = Storage.prototype.setItem;
    const spy = vi.spyOn(Storage.prototype,"setItem").mockImplementation(function(this: Storage,key,value){
      if(key===lernspielSignaleKey(plan.id)) throw new Error("Speicher unterbrochen");
      return original.call(this,key,value);
    });
    expect(()=>syncLernspielNachweise(s)).toThrow("Speicher unterbrochen");
    expect(ladeLernsignale()).toHaveLength(0);
    expect(appStorage.getItem(lernspielSignaleKey(plan.id))).toBeNull();
    spy.mockRestore(); syncLernspielNachweise(s);
    expect(ladeLernsignale()).toHaveLength(1);
    expect(appStorage.getItem(lernspielSignaleKey(plan.id))).not.toBeNull();
  });

  it("erhält beschädigte Marker und spielbezogene Auswertungen mit sichtbarer Fehlermeldung", () => {
    const s = abgeben(ausfuellen(neuerLernspielStand(plan,0,now)));
    appStorage.setItem(LERNSPIEL_NACHWEISE_SYNC_KEY,"kaputt");
    expect(()=>syncLernspielNachweise(s)).toThrow(/Sicherung/);
    expect(appStorage.getItem(LERNSPIEL_NACHWEISE_SYNC_KEY)).toBe("kaputt");
    appStorage.removeItem(LERNSPIEL_NACHWEISE_SYNC_KEY);
    appStorage.setItem(lernspielSignaleKey(plan.id),"kaputt");
    expect(()=>syncLernspielNachweise(s)).toThrow(/Sicherung/);
    expect(appStorage.getItem(lernspielSignaleKey(plan.id))).toBe("kaputt");
    expect(appStorage.getItem(LERNSPIEL_NACHWEISE_SYNC_KEY)).toBeNull();
  });

  it.each(["kaputt", '[{"version":42,"notiz":"behalten"}]', '{"version":42,"notiz":"behalten"}'])("verändert vorhandene Diagnosewerte nicht: %s", raw => {
    const s = abgeben(ausfuellen(neuerLernspielStand(plan,0,now)));
    appStorage.setItem(DIAGNOSE_KEY, raw);
    syncLernspielNachweise(s);
    expect(appStorage.getItem(DIAGNOSE_KEY)).toBe(raw);
    expect(ladeLernsignale()).toHaveLength(1);
  });

  it("behält alte gemeinsame Marker und Diagnosen bei und übernimmt deren Abgaben nicht erneut", () => {
    const s = abgeben(ausfuellen(neuerLernspielStand(plan,0,now)));
    syncLernspielNachweise(s);
    const signale = ladeLernsignale(), marker = JSON.stringify({version:1,ids:signale.map(x=>x.id)});
    appStorage.removeItem(lernspielSignaleKey(plan.id));
    const diagnose = JSON.stringify(signale);
    appStorage.setItem(DIAGNOSE_KEY, diagnose);
    appStorage.setItem(LERNSPIEL_NACHWEISE_SYNC_KEY, marker);
    syncLernspielNachweise(s);
    expect(appStorage.getItem(DIAGNOSE_KEY)).toBe(diagnose);
    expect(appStorage.getItem(LERNSPIEL_NACHWEISE_SYNC_KEY)).toBe(marker);
    expect(appStorage.getItem(lernspielSignaleKey(plan.id))).toBeNull();
    expect(ladeLernsignale()).toEqual(signale);
  });

  it.each(['{"version":2,"notiz":"behalten"}', '{"version":1,"ids":[],"signale":[],"neu":true}'])("überschreibt zukünftige spielbezogene Auswertungen nicht: %s", raw => {
    const s = abgeben(ausfuellen(neuerLernspielStand(plan,0,now)));
    appStorage.setItem(lernspielSignaleKey(plan.id), raw);
    expect(()=>syncLernspielNachweise(s)).toThrow(/bleibt erhalten/);
    expect(appStorage.getItem(lernspielSignaleKey(plan.id))).toBe(raw);
  });

  it("verweigert unbekannte Spiele und manipulierte gespeicherte Bewertungen", () => {
    const s = abgeben(ausfuellen(neuerLernspielStand(plan,0,now)));
    const fremd = structuredClone(s); fremd.definition.id = "lf01-fremd";
    expect(()=>syncLernspielNachweise(fremd)).toThrow(/bekannten Lernspiel/);
    const manipuliert = structuredClone(s);
    manipuliert.abgaben[s.definition.auftraege[0].id][0].ergebnis.richtig = false;
    expect(()=>syncLernspielNachweise(manipuliert)).toThrow(/unvollständig/);
    expect(ladeLernsignale()).toEqual([]);
  });
});

describe("Lernzielwechsel der Regenwerkstatt",()=>{
  it.each([1,2,3,4])("bewahrt den Nachweis der Rinnenmontage aus Fassung %i",version=>{
    const d=structuredClone(REGENWERKSTATT);
    d.version=version;
    if(version<4)d.einheitIds=["03-e02","03-e03","01-e01","05-e01","02-e02","05-e03","01-e02","06-e03"].map(k=>"lf07-k"+k);
    const s=abgeben(ausfuellen(setzeSpielAuftrag(neuerLernspielStand(d,0,now),4,now+1)));
    syncLernspielNachweise(s);
    syncLernspielNachweise(s);
    expect(ladeLernsignale().map(x=>x.lernzielId)).toEqual([version===4?"lf07-k05-e02":"lf07-k02-e02"]);
    s.definition.einheitIds.reverse();
    expect(()=>syncLernspielNachweise(s)).toThrow();
  });
});

describe("Lernziele der Praxisaufträge", () => {
  const spiele = LERNSPIELE.filter(s => s.art === "praxis");
  it.each(spiele)("wertet bei $id beide Pläne je Auftrag genau einmal aus", spiel => {
    for (const plan of [0, 1] as const) {
      let s = neuerLernspielStand(spiel, plan, now);
      for (const [i, a] of spiel.auftraege.entries()) {
        expect(spiel.einheitIds).toContain(a.einheitId);
        s = abgeben(ausfuellen(setzeSpielAuftrag(s, i, s.aktualisiertAm + 1)));
        syncLernspielNachweise(s);
        syncLernspielNachweise(s);
        const signale = ladeLernsignale().filter(x => x.aufgabeId === a.varianten[plan].id);
        expect(signale.map(x => x.lernzielId)).toEqual([a.einheitId]);
      }
    }
  });

  const holz = spiele.find(s => s.lfId === "lf05")!;
  it("belässt einen alten Feuchteversuch bei der damaligen Zuordnung", () => {
    const alt = structuredClone(holz);
    alt.version = 3;
    alt.einheitIds = ["lf05-l08-e01", "lf05-l03-e01", "lf05-l04-e01"];
    for (const a of alt.auftraege) delete a.einheitId;
    for (const d of [alt, holz]) {
      const s = abgeben(ausfuellen(setzeSpielAuftrag(neuerLernspielStand(d, 0, now), 2, now + 1)));
      syncLernspielNachweise(s);
      syncLernspielNachweise(s);
    }
    expect(ladeLernsignale().map(x => x.lernzielId).sort()).toEqual(["lf05-l03-e01", "lf05-l08-e01"]);
  });

  it("weist vertauschte, fehlende und unbekannte Zuordnungen vor dem Schreiben zurück", () => {
    const s = abgeben(ausfuellen(neuerLernspielStand(holz, 0, now)));
    const a = s.definition.auftraege[0];
    for (const id of ["lf05-l03-e01", "lf05-l22-e01", "lf04-l04-e01", undefined]) {
      a.einheitId = id;
      expect(() => syncLernspielNachweise(s)).toThrow();
    }
    a.einheitId = holz.auftraege[0].einheitId;
    s.definition.version++;
    expect(() => syncLernspielNachweise(s)).toThrow();
    expect(ladeLernsignale()).toEqual([]);
  });
});
