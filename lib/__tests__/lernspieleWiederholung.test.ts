import { beforeEach, describe, expect, it } from "vitest";
import { starteAktivitaet, type AktivitaetAntwort } from "@/lib/aktivitaeten";
import { BILD_AUFGABEN, pruefeBildAufgabe } from "@/lib/bildtraining";
import { LERNSPIELE } from "@/lib/lernspieleInhalte";
import { getLernspielWiederholung, LERNSPIEL_WIEDERHOLUNGEN, lernspielWiederholungRoute } from "@/lib/lernspieleWiederholung";
import { istLernHinweis, istLernRoute } from "@/lib/lernHinweise";
import { bildNacharbeit } from "@/lib/lernNacharbeit";
import { appStorage } from "@/lib/lernSpeicher";
import { istPraxisSvg } from "@/lib/praxisVorbereitung";
import { createReviewSession, emptyReviewAnswer, freezeReviewTask, getReviewTasks, parseReviewSession, selectReviewTasks, validReviewTask } from "@/lib/reviewTasks";
import { loadReviewRecords, recordReviewResult, reviewKey } from "@/lib/review";
import { ladeFortschritt } from "@/lib/progress";

const now = Date.UTC(2026,10,24,12);
const tasks = () => getReviewTasks().filter(t => t.ref.id.startsWith("spiel-"));
beforeEach(() => appStorage.clear());

describe("kurze Lernspiel-Bildfragen in der Tagesrunde", () => {
  it("bietet zu jedem der fünf Spiele zwei eigenständige feste Bilder mit passenden LF1-Zielen", () => {
    expect(LERNSPIEL_WIEDERHOLUNGEN).toHaveLength(10);
    expect(new Set(LERNSPIEL_WIEDERHOLUNGEN.map(a => a.id)).size).toBe(10);
    expect(BILD_AUFGABEN).toHaveLength(24);
    for (const spiel of LERNSPIELE.filter(s=>s.lfId==="lf01")) {
      const fragen = LERNSPIEL_WIEDERHOLUNGEN.filter(a => a.id.startsWith(`spiel-${spiel.id}-`));
      expect(fragen).toHaveLength(2);
      for (const a of fragen) {
        expect(a.lernzielIds).toEqual(spiel.einheitIds);
        expect(a.lfIds).toEqual(["lf01"]);
        expect(a.minuten).toBe(1);
        expect(a.medienRef).toBeUndefined();
        expect(a.bildbeschreibung.length).toBeGreaterThan(100);
        expect(a.bildbereiche.length).toBeGreaterThan(0);
        expect(istPraxisSvg(a.svg), a.id).toBe(true);
        expect(a.svg).toContain("<title>");
        expect(a.svg).not.toMatch(/(?:href=|<image|<script|foreignObject)/i);
        expect(lernspielWiederholungRoute(a.id)).toBe(`/lernen/lf01/spiele#${spiel.id}`);
      }
    }
    expect(getLernspielWiederholung("spiel-lf01-unbekannt")).toBeUndefined();
    expect(lernspielWiederholungRoute("spiel-lf01-unbekannt")).toBeUndefined();
  });

  it("bewertet bewusst gewählte richtige Aussagen und verhindert Alles-Ankreuzen", () => {
    for (const a of LERNSPIEL_WIEDERHOLUNGEN) {
      if (a.aktivitaet.typ !== "baustellenfall") throw new Error("Auswahlfrage erwartet");
      const antwort = starteAktivitaet(a.aktivitaet);
      expect(pruefeBildAufgabe(a, antwort), a.id).not.toBe("richtig");
      antwort.auswahl = ["o1", "o2"];
      expect(pruefeBildAufgabe(a, antwort), a.id).toBe("richtig");
      expect(pruefeBildAufgabe(a, { ...antwort, auswahl: ["o1", "o2", "o3"] }), a.id).not.toBe("richtig");
      expect(pruefeBildAufgabe(a, { ...antwort, auswahl: ["o3"] }), a.id).not.toBe("richtig");
      const hinweise = bildNacharbeit(a, antwort);
      expect(hinweise.every(istLernHinweis)).toBe(true);
      expect(hinweise[0]).toMatchObject({ lernzielId: a.lernzielIds[0], route: lernspielWiederholungRoute(a.id), richtig: true });
      expect(hinweise[0].thema).toContain("Lernspiel:");
    }
  });

  it("enthält alle nötigen Schuldaten statt Vorwissen aus dem 3D-Auftrag vorauszusetzen", () => {
    const real = getLernspielWiederholung("spiel-lf01-plan-realmass")!;
    const plan = getLernspielWiederholung("spiel-lf01-plan-planmass")!;
    const winkel = getLernspielWiederholung("spiel-lf01-winkel-kontrolle")!;
    const kran = getLernspielWiederholung("spiel-lf01-kran-tabelle")!;
    expect(real.aktivitaet.erklaerung).toContain("400 cm sind 4 m");
    expect(plan.aktivitaet.erklaerung).toContain("600 ÷ 100 = 6 cm");
    expect(winkel.aktivitaet.erklaerung).toContain("3² + 4² = 9 + 16 = 25 = 5²");
    expect(kran.aktivitaet.erklaerung).toContain("900 kg sind mehr als 800 kg");
    expect(kran.aktivitaet.erklaerung).toContain("reale Traglasttabelle");
    expect(getLernspielWiederholung("spiel-lf01-kran-fehlende-last")!.aktivitaet.erklaerung).toContain("keine reale Kranfreigabe");
  });

  it("stellt eine begonnene Runde mit wirklicher Teilantwort unverändert wieder her", () => {
    const s = createReviewSession("kurz",5,now,()=>.2);
    s.tasks = tasks().slice(0,2).map(t => freezeReviewTask(t)); s.index = 0; s.answers = {}; s.results = {};
    s.answers[reviewKey(s.tasks[0].ref)] = { ...emptyReviewAnswer(), hilfen: ["hinweis"], aktivitaet: { zuordnung: {}, reihenfolge: [], auswahl: ["o2"] } };
    expect(parseReviewSession(JSON.stringify(s))).toEqual(s);
    for (const t of tasks()) expect(validReviewTask(freezeReviewTask(t)),t.ref.id).toBe(true);
  });

  it("verweigert unbekannte IDs, fremde Lernziele und manipulierte Bild-Snapshots", () => {
    const original = tasks()[0];
    const unbekannt = structuredClone(original);
    unbekannt.ref.id = "spiel-lf01-baustelle-versteckt";
    if (unbekannt.payload.typ !== "bild") throw new Error("Bildfrage erwartet");
    unbekannt.payload.aufgabe.id = unbekannt.ref.id;
    expect(validReviewTask(unbekannt)).toBe(false);
    for (const extra of [
      { svg: '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>' },
      { svg: '<svg xmlns="http://www.w3.org/2000/svg"><image href="https://example.org/bild.svg"/></svg>' },
      { lernzielIds: [] }, { lernzielIds: ["lf01-l99-e01"] },
    ]) {
      const t = structuredClone(original);
      if (t.payload.typ !== "bild") throw new Error("Bildfrage erwartet");
      Object.assign(t.payload.aufgabe,extra);
      expect(validReviewTask(t)).toBe(false);
    }
    expect(validReviewTask({ ...original, route: "/lernen/lf01/spiele#lf01-kran" })).toBe(false);
    expect(validReviewTask({ ...original, ref: { ...original.ref, version: 999 } })).toBe(false);
    expect(validReviewTask({ ...original, ref:{...original.ref,quelle:"fachwissen"},payload:{typ:"fachwissen",aufgabe:{id:original.ref.id,lernfeld:"lf01",thema:"fremd",quelle:"Schulaufgabe",konfidenz:"hoch",typ:"mc",frage:"Fremde Frage",optionen:["A","B"],korrekt:[0]}} })).toBe(false);
  });

  it("verwirft unbekannte oder versteckt abgelegte Antwort-IDs aus importierten Entwürfen", () => {
    const s = createReviewSession("kurz",5,now,()=>.2);
    s.tasks = [freezeReviewTask(tasks()[0])]; s.index = 0; s.results = {}; s.answers = {};
    const key = reviewKey(s.tasks[0].ref);
    const entwürfe: AktivitaetAntwort[] = [
      { zuordnung: {}, reihenfolge: [], auswahl: ["unbekannt"] },
      { zuordnung: { versteckt: "o1" }, reihenfolge: [], auswahl: ["o1"] },
      { zuordnung: {}, reihenfolge: ["versteckt"], auswahl: ["o1"] },
      { zuordnung: {}, reihenfolge: [], auswahl: ["o1", "o1"] },
    ];
    for (const aktivitaet of entwürfe) {
      s.answers[key] = { ...emptyReviewAnswer(), aktivitaet };
      expect(parseReviewSession(JSON.stringify(s))).toBeNull();
    }
    s.answers[key] = { ...emptyReviewAnswer(), paare: { versteckt: "o1" } };
    expect(parseReviewSession(JSON.stringify(s))).toBeNull();
    s.answers[key] = { ...emptyReviewAnswer(), original: { versteckt: "o1" } };
    expect(parseReviewSession(JSON.stringify(s))).toBeNull();
    s.answers = {};
    s.results[key] = { ref:{...s.tasks[0].ref,lernzielIds:["lf01-l99-e01"]},versuchId:`${s.id}:${key}`,am:now,bewertung:"richtig",hilfen:[] };
    expect(parseReviewSession(JSON.stringify(s))).toBeNull();
  });

  it("plant echte spätere Bildantworten einmalig und lässt Fachwissenzähler unverändert", () => {
    const t = tasks()[0];
    const r = { ref:t.ref, versuchId:"echte-bildantwort", am:now-3*86400000, bewertung:"falsch" as const, hilfen:[] };
    expect(recordReviewResult(r)).toBe(true);
    expect(recordReviewResult(r)).toBe(false);
    expect(loadReviewRecords()[reviewKey(t.ref)].verlauf).toHaveLength(1);
    expect(selectReviewTasks("kurz",5,now,[t])).toEqual([t]);
    expect(appStorage.getItem("kompetenznachweise-v1")).toBeNull();
    expect(ladeFortschritt()).toEqual({});
    expect(istLernRoute(t.route)).toBe(true);
    expect(istLernRoute("/lernen/lf02/spiele#lf01-baustelle")).toBe(false);
  });
});
