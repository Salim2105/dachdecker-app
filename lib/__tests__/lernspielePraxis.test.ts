import { describe, expect, it } from "vitest";
import {
  LERNSPIELE,
  ARCHIV_SPIELE,
  getLernspiel,
} from "@/lib/lernspieleInhalte";
import { PRAXIS_MODELLE } from "@/lib/lernspieleTypen";
import {
  bewerteSpielAntwort,
  neueSpielAntwort,
  spielMusterAntwort,
  spielAktion,
  validSpielDefinition,
  spielAntwortVollstaendig,
} from "@/lib/lernspieleLogik";
import {
  neuerLernspielStand,
  parseLernspielStand,
  pruefeSpielAuftrag,
  naechsterSpielAuftrag,
} from "@/lib/lernspieleStand";
import { getCurriculum } from "@/lib/curriculum";
import { spielGeometrie } from "@/lib/lernspieleGeometrie";
import { spielAblaufZeit } from "@/lib/lernspieleAblauf";
const neu = LERNSPIELE.filter((s) => s.art === "praxis");
describe("eigenständige handwerkliche Szenen", () => {
  it("halbiert bei langsamem Tempo die Geschwindigkeit auch bei zwölf Sekunden Grunddauer", () => {
    const normal = spielAblaufZeit(0, 0.1, false, 1, 12);
    const langsam = spielAblaufZeit(0, 0.1, false, 0.5, 12);
    const schnell = spielAblaufZeit(0, 0.1, false, 1.5, 12);
    expect(langsam).toBeCloseTo(normal / 2);
    expect(schnell).toBeCloseTo(normal * 1.5);
  });
  it("ersetzt die sichtbare Werkbankserie durch siebzehn ausdrücklich zugeordnete Modelle und erhält die alten IDs", () => {
    expect(neu).toHaveLength(17);
    expect(neu.map((s) => s.lfId)).toEqual([...PRAXIS_MODELLE]);
    expect(LERNSPIELE.some((s) => s.art === "werkbank")).toBe(false);
    for (const s of ARCHIV_SPIELE) expect(getLernspiel(s.id)).toBe(s);
  });
  it.each(neu)(
    "$lfId besitzt gültige physische Aufgaben und dauerhafte getrennte Antworten",
    (s) => {
      expect(validSpielDefinition(s)).toBe(true);
      const ids = new Set(
        getCurriculum(s.lfId)!.kapitel.flatMap((k) =>
          k.einheiten.map((e) => e.id),
        ),
      );
      expect(s.einheitIds.every((id) => ids.has(id))).toBe(true);
      for (const variant of [0, 1] as const) {
        let stand = neuerLernspielStand(s, variant);
        for (const [index, a] of s.auftraege.entries()) {
          const v = a.varianten[variant];
          if (v.art !== "praxis") throw Error();
          expect(v.modell).toBe(s.lfId);
          expect(v.station).toBe(index);
          expect(v.schritte).toHaveLength(4);
          expect(v.verstehen?.length).toBeGreaterThan(30);
          const begruendung = v.felder.find((f) => f.id === "begruendung")!;
          expect(begruendung.steuerung).toBe("auswahl");
          expect(begruendung.optionen).toHaveLength(3);
          expect(bewerteSpielAntwort(v, neueSpielAntwort(v)).richtig).toBe(
            false,
          );
          const muster = spielMusterAntwort(v);
          // Physical actions alone are not a complete answer. Reasoning must
          // be chosen deliberately, and a wrong reason cannot pass the task.
          const offen = spielAktion(v, muster, {
            typ: "wert",
            feld: "begruendung",
            wert: "0",
          });
          expect(spielAntwortVollstaendig(v, offen)).toBe(false);
          const falscheBegruendung = spielAktion(v, muster, {
            typ: "wert",
            feld: "begruendung",
            wert: String((begruendung.zielVon % 3) + 1),
          });
          expect(spielAntwortVollstaendig(v, falscheBegruendung)).toBe(true);
          expect(bewerteSpielAntwort(v, falscheBegruendung).richtig).toBe(
            false,
          );
          expect(bewerteSpielAntwort(v, muster).richtig).toBe(true);
          expect(spielGeometrie(v, muster).darstellbar).toBe(true);
          for (const f of v.felder) {
            const falsch = spielAktion(v, muster, {
              typ: "wert",
              feld: f.id,
              wert: String(
                f.start < f.zielVon || f.start > f.zielBis
                  ? f.start
                  : f.min === f.zielVon
                    ? f.max
                    : f.min,
              ),
            });
            expect(bewerteSpielAntwort(v, falsch).richtig).toBe(false);
            const leer = spielAktion(v, muster, {
              typ: "wert",
              feld: f.id,
              wert: "",
            });
            expect(spielAntwortVollstaendig(v, leer)).toBe(false);
            const riesig = spielAktion(v, muster, {
              typ: "wert",
              feld: f.id,
              wert: "99999999999999",
            });
            expect(spielGeometrie(v, riesig).darstellbar).toBe(false);
            expect(spielAntwortVollstaendig(v, riesig)).toBe(false);
          }
          stand.antworten[a.id] = muster;
          stand = pruefeSpielAuftrag(stand);
          const vorher = JSON.stringify(stand.abgaben);
          stand = pruefeSpielAuftrag(stand);
          expect(JSON.stringify(stand.abgaben)).toBe(vorher);
          stand = naechsterSpielAuftrag(stand);
          expect(parseLernspielStand(JSON.stringify(stand))).toEqual(stand);
        }
        expect(stand.abgeschlossenAm).not.toBeNull();
      }
    },
  );
  it("erkennt manipulierte Fach-/Stationszuordnung und nicht erreichbare Maskenziele", () => {
    const s = structuredClone(neu[0]);
    const v = s.auftraege[0].varianten[0];
    if (v.art !== "praxis") throw Error();
    v.modell = "lf03";
    expect(validSpielDefinition(s)).toBe(false);
    const d = structuredClone(neu[0]);
    const m = d.auftraege[1].varianten[0];
    if (m.art !== "praxis") throw Error();
    m.felder[0].zielVon = 0.5;
    m.felder[0].zielBis = 0.5;
    expect(validSpielDefinition(d)).toBe(false);
  });
  it("führt auch bei systemseitig reduzierter Bewegung einen zeitlichen Ablauf aus", () => {
    for (const reduziert of [false, true]) {
      let t = 0;
      for (let frame = 0; frame < 30; frame++)
        t = spielAblaufZeit(t, 1 / 60, reduziert, 1, 12);
      expect(t).toBeGreaterThan(0.03);
      expect(t).toBeLessThan(0.06);
      for (let frame = 0; frame < 60 * 12; frame++)
        t = spielAblaufZeit(t, 1 / 60, reduziert, 1, 12);
      expect(t).toBe(1);
    }
  });
});
