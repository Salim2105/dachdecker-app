import { expect, it } from "vitest";
import { getLernfelder } from "@/lib/lernfelder";
import { getCurriculum } from "@/lib/curriculum";
import { spielpfadZiel } from "@/lib/spielpfad";
import { EINHEITS_DETAILS } from "@/lib/lernDachZiele";
import { themenAngeboteFuer } from "@/lib/themenVerknuepfungen";
import { getDachPraxisVideo, getPraxisVideo } from "@/lib/praxisVideoInhalte";
import { getDachDetail } from "@/lib/dach3dInhalte";
import { dachMedien } from "@/lib/dach3dMedien";
import { praxisVideoMedien } from "@/lib/praxisVideoMedien";

it("prüft die Wege aus allen Kursen in Aufgaben, Modelle und Filme", () => {
  const bekannt = new Set<string>();
  let missionen = 0, filme = 0, modelle = 0, felder = 0;
  const uebersicht: string[] = [];
  for (const { id } of getLernfelder()) {
    const kurs = getCurriculum(id)!;
    const inhalt = kurs.kapitel.flatMap(k => k.einheiten);
    let videos = 0, details = 0;
    for (const e of inhalt) {
      bekannt.add(e.id);
      const weg = spielpfadZiel(e.id, id);
      if (id.startsWith("lf")) {
        expect(weg).toBe(`/lernen/${id}/spiele#mission-${e.id}`);
        missionen++;
      } else expect(weg).toBeNull();
      const links = themenAngeboteFuer(e);
      expect(new Set(links.map(l => l.href)).size, e.id).toBe(links.length);
      const clips = links.filter(l => l.art === "Film");
      if (clips.length) videos++;
      const modelleDerEinheit = links.filter(l => l.art === "3D-Modell");
      if (modelleDerEinheit.length) details++;
      for (const modell of modelleDerEinheit) {
        expect(modell.href, e.id).toMatch(/^\/projekte\?deckung=(falzziegel|biber-doppel|warmdach)#dach-/);
        expect(clips.map(c => c.href), e.id).toContain(modell.href.replace("?", "?medium=film&"));
      }
      for (const link of clips) expect(praxisVideoMedien(getPraxisVideo(link.id)!).video).toBeTruthy();
    }
    filme += videos;
    modelle += details;
    if (videos) felder++;
    uebersicht.push([id, inhalt.length, videos, details].join("/"));
  }
  console.info("Einheiten, Film, Modell", uebersicht.join(" "), { filme, modelle, felder });
  expect(bekannt.size).toBe(402);
  expect(missionen).toBe(347);
  expect(spielpfadZiel("lf07-k01-e01","lf01")).toBeNull();
  expect(spielpfadZiel("lf07-fremd")).toBeNull();
  expect(Object.keys(EINHEITS_DETAILS).filter(id => !bekannt.has(id))).toEqual([]);
  expect(filme).toBeGreaterThanOrEqual(148);
  expect(modelle).toBeGreaterThanOrEqual(147);
  expect(felder).toBeGreaterThanOrEqual(20);
});

it("verknüpft dieselbe Dachform und Deckung im Film und am Modell", () => {
  for (const [id, ziele] of Object.entries(EINHEITS_DETAILS)) {
    for (const { form, deckung, detailId, beobachtung } of ziele) {
      const bezug = id + " " + detailId;
      expect(getDachDetail(detailId)?.formen, bezug).toContain(form);
      expect(beobachtung.trim().length).toBeGreaterThan(12);
      expect(dachMedien(form, deckung, detailId).modell, bezug).toBeTruthy();
      expect(getDachPraxisVideo(form, deckung, detailId), bezug).toBeDefined();
    }
  }
});
