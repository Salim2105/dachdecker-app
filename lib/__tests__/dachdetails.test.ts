import { expect, it } from "vitest";
import { getLernspiel } from "@/lib/lernspieleInhalte";
import { bewerteSpielAntwort, spielMusterAntwort } from "@/lib/lernspieleLogik";
import {
  aendereSpielAntwort,
  letzterSchrittZurueck,
  neuerLernspielStand,
  parseLernspielStand,
  pruefeSpielAuftrag,
  setzeSpielAuftrag,
} from "@/lib/lernspieleStand";
import {
  fensterprobe,
  kaminprobe,
  legende,
  prueftext,
  modulprobe,
  reetprobe,
  stauprobe,
  wartungsprobe,
  werkteil,
} from "@/lib/dachdetails";

const bereiche = ["lf13a", "lf13b", "lf14", "lf15", "lf16", "lf17"];
function probe(lf: string, plan: 0 | 1 = 0) {
  const d = getLernspiel(lf + "-praxis")!;
  const v = d.auftraege[2].varianten[plan];
  if (v.art !== "praxis") throw Error();
  const antwort = spielMusterAntwort(v);
  return werkteil(v, antwort);
}

for (const plan of [0, 1] as const) {
  it.each(bereiche)("übernimmt und bewertet jedes frühere Bauteil in %s, Plan " + (plan + 1), (lf) => {
    const d = getLernspiel(lf + "-praxis")!;
    const c = d.auftraege[2];
    let stand = neuerLernspielStand(d, plan);
    for (const [index, a] of d.auftraege.entries()) {
      stand = setzeSpielAuftrag(stand, index);
      const muster = spielMusterAntwort(a.varianten[plan]);
      for (const [feld, wert] of Object.entries(muster.werte)) {
        if (!feld.startsWith("vor")) stand = aendereSpielAntwort(stand, { typ: "wert", feld, wert });
      }
      stand = pruefeSpielAuftrag(stand);
      expect(stand.abgaben[a.id][0].ergebnis.richtig).toBe(true);
    }
    const original = stand.abgaben[c.id][0];
    for (const j of [0, 1]) {
      const v = d.auftraege[j].varianten[plan];
      if (v.art !== "praxis") throw Error();
      for (const f of v.felder.filter((f) => !f.id.startsWith("vor") && f.id !== "begruendung")) {
        const falsch = String(f.min === f.zielVon ? f.max : f.min);
        stand = setzeSpielAuftrag(stand, j);
        stand = aendereSpielAntwort(stand, { typ: "wert", feld: f.id, wert: falsch });
        const feld = "vor" + (j + 1) + "-" + f.id;
        stand = setzeSpielAuftrag(stand, 2);
        // Eine manipulierte Eingabe am Folgeauftrag darf den Aufbau nicht ändern.
        stand = aendereSpielAntwort(stand, { typ: "wert", feld, wert: String(f.zielVon) });
        expect(stand.antworten[c.id].werte[feld]).toBe(falsch);
        const abgabe = pruefeSpielAuftrag(stand);
        const ergebnis = abgabe.abgaben[c.id].at(-1)!.ergebnis;
        expect(ergebnis.erreicht).toBe(ergebnis.moeglich - 1);
        expect(ergebnis.kriterien.filter((k) => !k.richtig).map((k) => k.id)).toEqual([feld]);
        stand = letzterSchrittZurueck(setzeSpielAuftrag(abgabe, j));
        expect(stand.antworten[c.id]).toEqual(original.antwort);
        expect(parseLernspielStand(JSON.stringify(stand))?.abgaben[c.id][0]).toEqual(original);
      }
    }
  });

  it("prüft alle 10.816 Schornsteinaufbauten im Plan " + (plan + 1), () => {
    const v = getLernspiel("lf13a-praxis")!.auftraege[2].varianten[plan];
    if (v.art !== "praxis") throw Error();
    const a = spielMusterAntwort(v);
    let ok = 0;
    for (let n = 0; n < 64; n++)
      for (let prozent = 20; prozent <= 80; prozent += 5)
        for (let gef = 0; gef <= 6; gef += 0.5) {
          Object.assign(a.werte, {
            "vor1-schuerze": String(prozent),
            "vor2-nocken": String(n),
            ruecken: String(gef),
          });
          const k = kaminprobe(werkteil(v, a));
          const richtig = bewerteSpielAntwort(v, a).richtig;
          if (richtig) ok++;
          if (
            k.links !== [4, 2, 0].find((i) => (n & (1 << i)) === 0) ||
            k.rechts !== [5, 3, 1].find((i) => (n & (1 << i)) === 0) ||
            k.stau !== (gef === 0) ||
            k.zuKurz !== prozent < (plan ? 60 : 50) ||
            richtig !== (n === 63 && prozent === (plan ? 60 : 50) && gef === (plan ? 3 : 2))
          )
            throw Error([plan, n, prozent, gef].join("/"));
        }
    expect(ok).toBe(1);
  });

  it("trennt ungeeignete Bunde und lose Bahnen, Plan " + (plan + 1), () => {
    const p = probe("lf13b", plan);
    for (let b = 0; b < 32; b++) {
      p.ist.bunde = b;
      const r = reetprobe(p);
      expect(r.ungeeignet | r.aussortiert).toBe(b ^ (plan ? 10 : 21));
    }
    for (let r = 0; r < 64; r++)
      for (let band = 0; band < 8; band++) {
        Object.assign(p.ist, { reet: r, bindung: band });
        expect(reetprobe(p).lose).toEqual(
          [0, 1, 2].filter((i) => ((r | (r >> 3)) >> i) & 1 && !((band >> i) & 1)),
        );
      }
  });
  it("unterscheidet freien Auslauf und zu hohen Anstau, Plan " + (plan + 1), () => {
    const p = probe("lf14", plan);
    for (let frei = 0; frei <= 1; frei++)
      for (let h = 2; h <= 20; h++)
        for (let t = 0; t <= 22; t++) {
          Object.assign(p.ist, { nothoehe: h, notfrei: frei });
          const stau = stauprobe(p, t / 22);
          expect(stau.auslauf).toBe(frei === 1 && t >= h);
          expect(stau.pegel).toBeCloseTo(frei ? Math.min(h, t) : t);
          expect(stau.ueberstaut).toBe((frei ? Math.min(t, h) : t) >= (plan ? 18 : 15));
        }
  });
  it("zeigt beide seitlichen Abschlüsse unabhängig vom Winkel, Plan " + (plan + 1), () => {
    const p = probe("lf15", plan);
    for (let a = -5; a <= 10; a++)
      for (let m = 0; m < 4; m++) {
        Object.assign(p.ist, { bankwinkel: a, endstuecke: m });
        expect(fensterprobe(p)).toMatchObject({
          offen: 3 - m,
          richtung: a === 0 ? "stehend" : a < 0 ? "Wand" : "außen",
        });
      }
  });
  it("trennt die Auflager vom geometrischen Lichteinfall, Plan " + (plan + 1), () => {
    const p = probe("lf16", plan);
    for (let h = 0; h < 512; h++) {
      p.ist.haken = h;
      const m = modulprobe(p);
      expect(m.fehlt | m.falsch).toBe(h ^ 325);
      expect(m.einfall).toBeCloseTo(1);
    }
    p.ist.modul = 0;
    expect(modulprobe(p).einfall).toBeCloseTo(Math.sin(((plan ? 55 : 60) * Math.PI) / 180));
  });
  it("verfolgt jeden Zulauf bis zur ersten Fehlstelle oder Laubsperre, Plan " + (plan + 1), () => {
    const p = probe("lf17", plan);
    for (let e = 0; e < 512; e++)
      for (let l = 0; l < 8; l++) {
        Object.assign(p.ist, { ersetzt: e, wartung: l });
        const w = wartungsprobe(p);
        for (let i = 0; i < 3; i++) {
          const bruch = (plan ? [0, 4, 6] : [1, 5, 8]).find((n) => n % 3 === i && !((e >> n) & 1));
          const sperre = [0, 1, 2].find((n) => n >= i && (l >> n) & 1);
          if (w.bahn(i) !== bruch || w.sperre(i) !== sperre) throw Error([plan, e, l, i].join("/"));
        }
      }
  });
}

it("schützt das Modell bei einer noch unvollständigen oder zu großen Maßangabe", () => {
  const v = getLernspiel("lf14-praxis")!.auftraege[2].varianten[0];
  if (v.art !== "praxis") throw Error();
  const a = spielMusterAntwort(v);
  for (const falsch of ["", "-", "-1", "201", "9".repeat(150)]) {
    a.werte["vor2-aufkantung"] = falsch;
    const teil = werkteil(v, a);
    expect(teil.ist.aufkantung).toBeGreaterThanOrEqual(50);
    expect(teil.ist.aufkantung).toBeLessThanOrEqual(200);
    expect(prueftext(teil, true)).toContain("aus Auftrag 2");
    expect(a.werte["vor2-aufkantung"]).toBe(falsch);
    expect(bewerteSpielAntwort(v, a).richtig).toBe(false);
  }
});

it("bietet für jeden der 18 Arbeitsschritte eine eigene Zeichenerklärung", () => {
  const texte = new Set<string>();
  for (const lf of bereiche) {
    for (const a of getLernspiel(lf + "-praxis")!.auftraege) {
      for (const v of a.varianten) {
        if (v.art !== "praxis") throw Error();
        expect(legende(v)).toBeTruthy();
        texte.add(legende(v));
      }
    }
  }
  expect(texte.size).toBe(18);
});
