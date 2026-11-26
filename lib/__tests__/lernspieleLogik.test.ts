import { describe, expect, it } from "vitest";
import { getLernspiel, LERNSPIELE } from "@/lib/lernspieleInhalte";
import { bewerteSpielAntwort, neueSpielAntwort, spielAktion, spielAntwortVollstaendig, spielMusterAntwort, validSpielAntwort } from "@/lib/lernspieleLogik";
import type { SpielAntwort, SpielVariante } from "@/lib/lernspieleTypen";

const varianten = LERNSPIELE.flatMap(s => s.auftraege.flatMap(a => a.varianten));
function variante<T extends SpielVariante["art"]>(art: T, n = 0): Extract<SpielVariante, { art: T }> {
  return getLernspiel(`lf01-${art}`)!.auftraege.flatMap(a => a.varianten)[n] as Extract<SpielVariante, { art: T }>;
}
function setze(v: SpielVariante, r: SpielAntwort, feld: string, wert: string) { return spielAktion(v, r, { typ: "wert", feld, wert }); }

describe("fachliche Spielbewertung", () => {
  it.each(varianten)("$id prüft die vollständige Lösung und verwechselt eine Teilantwort nicht mit Erfolg", v => {
    const r = spielMusterAntwort(v);
    expect(validSpielAntwort(v, r)).toBe(true);
    expect(bewerteSpielAntwort(v, r)).toMatchObject({ bewertung: "richtig", richtig: true });
    if (v.art === "baustelle") delete r.platzierung[v.objekte[0].id];
    else if (v.art === "sicherheit") r.auswahl.pop();
    else if (v.art === "plan") r.werte.einheit = "cm" === r.werte.einheit ? "m" : "cm";
    else if (v.art === "winkel") r.werte.y = String(-Number(r.werte.y));
    else if (v.art === "werkbank") r.platzierung[v.plaetze[0].id] = "ersatz";
    else r.werte.radius = "4";
    expect(bewerteSpielAntwort(v, r).richtig).toBe(false);
  });

  it("akzeptiert mehrere gültige Layouts und vergibt bei Doppelbelegung keine Platzpunkte", () => {
    const v = variante("baustelle");
    const r = neueSpielAntwort(v);
    for (const [a, b] of [["a", "d"], ["d", "a"], ["e", "f"], ["f", "e"]]) {
      r.platzierung = { [v.objekte[0].id]: a, [v.objekte[1].id]: b };
      expect(bewerteSpielAntwort(v, r).richtig).toBe(true);
    }
    r.platzierung = Object.fromEntries(v.objekte.map(o => [o.id, "a"]));
    expect(spielAntwortVollstaendig(v, r)).toBe(true);
    expect(bewerteSpielAntwort(v, r)).toMatchObject({ richtig: false, erreicht: 0, moeglich: 2 });
    r.platzierung[v.objekte[1].id] = "b";
    expect(bewerteSpielAntwort(v, r)).toMatchObject({ richtig: false, erreicht: 1 });
    r.platzierung[v.objekte[0].id] = "c";
    expect(bewerteSpielAntwort(v, r).erreicht).toBe(0);
  });

  it("wertet Sicherheit als Gefahrenauswahl plus tatsächlich passende Maßnahme", () => {
    const v = variante("sicherheit"); const r = spielMusterAntwort(v);
    const sicher = v.bereiche.find(b => !b.gefaehrlich)!;
    r.auswahl.push(sicher.id); r.platzierung[sicher.id] = sicher.massnahmen[0].id;
    expect(bewerteSpielAntwort(v, r)).toMatchObject({ richtig: false, erreicht: 2, moeglich: 3 });
    r.auswahl = v.bereiche.filter(b => b.gefaehrlich).map(b => b.id);
    const gefahr = v.bereiche.find(b => b.gefaehrlich)!;
    r.platzierung[gefahr.id] = gefahr.massnahmen.find(m => !m.geeignet)!.id;
    expect(bewerteSpielAntwort(v, r)).toMatchObject({ richtig: false, erreicht: 2 });
    delete r.platzierung[gefahr.id]; expect(spielAntwortVollstaendig(v, r)).toBe(false);
  });

  const planSoll = [[6, "m", 6], [7.5, "m", 7.5], [8, "cm", 4], [8, "cm", 10], [4.5, "m", 4.5], [6.25, "cm", 6.25]] as const;
  it.each(planSoll)("prüft unabhängig errechnete Planwerte %s %s bei real %s m", (wert, einheit, laenge) => {
    const index = planSoll.findIndex(p => p[0] === wert && p[1] === einheit && p[2] === laenge);
    const v = variante("plan", index);
    const r: SpielAntwort = { platzierung: {}, auswahl: [], werte: { wert: String(wert), einheit, laenge: String(laenge) } };
    expect(bewerteSpielAntwort(v, r).richtig).toBe(true);
    r.werte.laenge = String(laenge + 0.5);
    expect(bewerteSpielAntwort(v, r)).toMatchObject({ richtig: false, erreicht: 2, moeglich: 3 });
  });

  it("prüft Rechnung, Einheit und echte Modelllänge jeweils getrennt", () => {
    const v = variante("plan", 2); const r = spielMusterAntwort(v);
    r.werte.einheit = "m";
    expect(bewerteSpielAntwort(v, r)).toMatchObject({ richtig: false, erreicht: 2 });
    r.werte.einheit = "cm"; r.werte.wert = "800";
    expect(bewerteSpielAntwort(v, r).kriterien.find(k => k.id === "rechnung")?.richtig).toBe(false);
    r.werte.wert = "8"; r.werte.laenge = "8";
    expect(bewerteSpielAntwort(v, r).kriterien.find(k => k.id === "baukoerper")?.richtig).toBe(false);
  });

  const winkelSoll = [[0, 4, 5], [0, -4, 5], [0, 3, 5], [0, -2, 2.5], [0, 6, 7.5], [0, -4.5, 7.5]] as const;
  it.each(winkelSoll)("prüft unabhängig C(%s|%s) und Kontrollmaß %s m", (x, y, kontrolle) => {
    const index = winkelSoll.findIndex(p => p[0] === x && p[1] === y && p[2] === kontrolle);
    const v = variante("winkel", index);
    const r: SpielAntwort = { platzierung: {}, auswahl: [], werte: { x: String(x), y: String(y), kontrolle: String(kontrolle), einheit: "m" } };
    expect(bewerteSpielAntwort(v, r).richtig).toBe(true);
    r.werte.x = String(v.basisM);
    expect(bewerteSpielAntwort(v, r)).toMatchObject({ richtig: false, erreicht: 2, moeglich: 3 });
    r.werte.x = "0"; r.werte.einheit = "cm";
    expect(bewerteSpielAntwort(v, r).richtig).toBe(false);
  });

  it("belohnt keine bloße Nähe ohne fachlich richtiges Kontrollmaß", () => {
    const v = variante("winkel"); const r = spielMusterAntwort(v);
    r.werte.kontrolle = "4";
    expect(bewerteSpielAntwort(v, r)).toMatchObject({ richtig: false, erreicht: 2 });
    r.werte.kontrolle = "5"; r.werte.y = "3.9";
    expect(bewerteSpielAntwort(v, r).kriterien.find(k => k.id === "punkt")?.richtig).toBe(false);
    r.werte.y = "4.04";
    expect(bewerteSpielAntwort(v, r).richtig).toBe(true);
  });

  it("unterscheidet Grenzlast, Überlast, unbekannte Masse und nicht enthaltene Radien", () => {
    const entscheidungen = ["heben", "nicht-heben", "heben", "klaeren", "klaeren", "klaeren"];
    const radien = [8, 12, 12, 8, 16, 10];
    entscheidungen.forEach((entscheidung, index) => {
      const v = variante("kran", index);
      const r: SpielAntwort = { platzierung: {}, auswahl: [], werte: { radius: String(radien[index]), entscheidung } };
      expect(bewerteSpielAntwort(v, r).richtig, v.id).toBe(true);
      r.werte.entscheidung = entscheidung === "heben" ? "nicht-heben" : "heben";
      expect(bewerteSpielAntwort(v, r)).toMatchObject({ richtig: false, erreicht: 1, moeglich: 2 });
      r.werte.entscheidung = entscheidung; r.werte.radius = "4";
      expect(bewerteSpielAntwort(v, r)).toMatchObject({ richtig: false, erreicht: 1 });
    });
  });

  it.each(["", " ", "Infinity", "-Infinity", "NaN", "6m", "6 m", "6e0", "0x6", "6+0", "6,0,0", "6.0.0", "6/1", "9".repeat(400)])("erkennt %j nicht als endliche Dezimalantwort", falsch => {
    const v = variante("plan"); const r = spielMusterAntwort(v); r.werte.wert = falsch;
    expect(spielAntwortVollstaendig(v, r)).toBe(false);
    expect(bewerteSpielAntwort(v, r).kriterien.find(k => k.id === "rechnung")?.richtig).toBe(false);
  });

  it("akzeptiert Dezimalkomma und unterscheidet einen leeren Punktwert von null", () => {
    const p = variante("plan", 1); const r = spielMusterAntwort(p);
    r.werte.wert = " 7,50 "; r.werte.laenge = "7,5";
    expect(bewerteSpielAntwort(p, r).richtig).toBe(true);
    const w = variante("winkel"); const a = spielMusterAntwort(w); a.werte.x = "";
    expect(spielAntwortVollstaendig(w, a)).toBe(false);
    expect(bewerteSpielAntwort(w, a).kriterien.find(k => k.id === "punkt")?.richtig).toBe(false);
  });
});

describe("Spielentwürfe und Aktionen", () => {
  it("ändert Eingaben unveränderlich und verwirft unbekannte Felder und Referenzen", () => {
    const v = variante("plan"); const alt = neueSpielAntwort(v);
    const neu = setze(v, alt, "wert", "6,0");
    expect(alt.werte.wert).toBe(""); expect(neu.werte.wert).toBe("6,0");
    expect(setze(v, neu, "fremd", "2")).toEqual(neu);
    expect(spielAktion(v, neu, { typ: "platzieren", objektId: "fremd", zielId: "a" })).toEqual(neu);
    const w = variante("winkel"); const a = neueSpielAntwort(w);
    expect(spielAktion(w, a, { typ: "punkt", x: NaN, y: 4 })).toEqual(a);
    expect(spielAktion(w, a, { typ: "punkt", x: 0, y: 4 }).werte).toMatchObject({ x: "0", y: "4" });
  });

  it("entfernt bei abgewählter Gefahr ihre Maßnahme und lässt Lösungskopien unabhängig", () => {
    const v = variante("sicherheit"); const r = spielMusterAntwort(v); const id = r.auswahl[0];
    const neu = spielAktion(v, r, { typ: "auswahl", id });
    expect(neu.auswahl).not.toContain(id); expect(neu.platzierung[id]).toBeUndefined();
    expect(r.auswahl).toContain(id); expect(r.platzierung[id]).toBeTruthy();
    const muster2 = spielMusterAntwort(v); r.auswahl.length = 0;
    expect(muster2.auswahl).toHaveLength(2);
  });

  it("löscht Layout- und Sicherheitszuordnungen bei zurückgesetztem Ziel-Select", () => {
    for (const art of ["baustelle", "sicherheit"] as const) {
      const v = variante(art); const r = spielMusterAntwort(v);
      const objektId = Object.keys(r.platzierung)[0];
      const neu = spielAktion(v, r, { typ: "platzieren", objektId, zielId: "" });
      expect(neu.platzierung[objektId]).toBeUndefined();
      expect(r.platzierung[objektId]).toBeTruthy();
      expect(validSpielAntwort(v, neu)).toBe(true);
      expect(spielAntwortVollstaendig(v, neu)).toBe(false);
      expect(spielAktion(v, neu, { typ: "platzieren", objektId: "fremd", zielId: "" })).toEqual(neu);
    }
  });

  it("prüft Entwürfe strukturell ohne falsche Eingaben vor dem Prüfen zu löschen", () => {
    const v = variante("plan"); const r = neueSpielAntwort(v); r.werte.wert = "noch offen";
    expect(validSpielAntwort(v, r)).toBe(true); expect(spielAntwortVollstaendig(v, r)).toBe(false);
    for (const fehler of [null, [], {}, { ...r, werte: { wert: Infinity } }, { ...r, werte: { geheim: "6" } }, { ...r, auswahl: ["unbekannt"] }, { ...r, platzierung: { fremd: "a" } }]) {
      expect(validSpielAntwort(v, fehler)).toBe(false);
      expect(bewerteSpielAntwort(v, fehler as SpielAntwort)).toMatchObject({ richtig: false, erreicht: 0 });
    }
    const s = variante("sicherheit"); const a = spielMusterAntwort(s); a.auswahl.push(a.auswahl[0]);
    expect(validSpielAntwort(s, a)).toBe(false);
    const b = variante("baustelle"); const layout = spielMusterAntwort(b); layout.platzierung[b.objekte[0].id] = "fehlt";
    expect(validSpielAntwort(b, layout)).toBe(false);
  });
});
