import { expect, it } from "vitest";
import { anhaften, feldnummern, GANZE_WAND, kellenzug, losenPutzEntfernen, unterPutz, wandfeld } from "@/lib/lf06Putz";
import { getLernspiel } from "@/lib/lernspieleInhalte";
import { aendereSpielAntwort, letzterSchrittZurueck, neuerLernspielStand, parseLernspielStand, pruefeSpielAuftrag, setzeSpielAuftrag } from "@/lib/lernspieleStand";

it("überträgt bei allen 65.536 Kombinationen ausschließlich neu belegte Eckfelder", () => {
  for (let sauber = 0; sauber <= 15; sauber++) {
    for (let putz = 0; putz <= GANZE_WAND; putz++) {
      const grund = anhaften(0, putz, 0, sauber);
      const rest = losenPutzEntfernen(putz, grund);
      if (grund !== (unterPutz(putz) & sauber) ||
          anhaften(putz, putz, grund, 15) !== grund ||
          (rest & ~putz) !== 0 || unterPutz(rest) !== grund ||
          (rest & 0x6f6) !== (putz & 0x6f6) ||
          anhaften(rest, GANZE_WAND, grund, 15) !== 15) {
        throw new Error("Grund " + sauber + ", Putz " + putz);
      }
    }
  }
  expect(feldnummern(15)).toEqual([1, 4, 9, 12]);
});

it("schließt bei schnellen Bewegungen die ganze Reihe und trägt beim Rückweg gezielt ab", () => {
  let m = 0;
  for (const y of [3.28, 2, .72]) m = kellenzug(m, {x: -2,y}, {x:2,y}, false);
  expect(m).toBe(GANZE_WAND);
  expect(kellenzug(m,{x:2,y:.72},{x:-2,y:.72},true)).toBe(255);
  expect(wandfeld({x:3,y:1})).toBe(-1);
  expect(wandfeld({x:2,y:.72})).toBe(11);
});

it.each([0,1] as const)("bewahrt im Plan %i die Fehlstelle über Prüfung und Neuladen bis zur Reparatur", plan => {
  const d = getLernspiel("lf06-praxis")!;
  let s = neuerLernspielStand(d, plan);
  const a = d.auftraege[1];
  const w = () => s.antworten[a.id].werte;
  function set(feld:string, wert:number) {
    s = aendereSpielAntwort(s, {typ:"wert", feld, wert:String(wert)}, s.aktualisiertAm+1);
  }
  set("sauber", 7);
  s = setzeSpielAuftrag(s,1);
  set("haftprobe",1);
  expect(w().haftprobe).toBe("0");
  set("putz",4095);
  set("haftgrund",15);
  expect(w().haftgrund).toBe("7");
  set("begruendung",plan ? 3 : 2);
  set("haftprobe",1);
  s = pruefeSpielAuftrag(s);
  expect(s.abgaben[a.id][0].ergebnis.richtig).toBe(false);
  s = parseLernspielStand(JSON.stringify(s))!;
  s = setzeSpielAuftrag(s,0);
  set("sauber",15);
  s = setzeSpielAuftrag(s,1);
  expect(w().haftgrund).toBe("7");
  set("putz",2047);
  expect(w().haftprobe).toBe("0");
  s = letzterSchrittZurueck(s);
  expect(w()).toMatchObject({haftprobe:"1",putz:"4095",haftgrund:"7"});
  set("putz",2047);
  set("putz",4095);
  expect(w().haftgrund).toBe("15");
  expect(w().haftprobe).toBe("0");
  set("haftprobe",1);
  s = pruefeSpielAuftrag(s);
  expect(s.abgaben[a.id].map(x => x.ergebnis.richtig)).toEqual([false,true]);
  expect(parseLernspielStand(JSON.stringify(s))).toEqual(s);
});
