import { expect, it } from "vitest";
import { bandfeld, bandzug, daemmprobe, gefach, modellU, SPARREN } from "@/lib/lf08Daemmung";
import { getLernspiel } from "@/lib/lernspieleInhalte";
import { aendereSpielAntwort, letzterSchrittZurueck, neuerLernspielStand, parseLernspielStand, setzeSpielAuftrag } from "@/lib/lernspieleStand";

it("unterscheidet sechs Gefache, die vier Auflager und den Rand", () => {
  for (const [j,y] of [1,-1].entries()) {
    for (const [i,x] of [-1.6,0,1.6].entries()) expect(gefach(x,y)).toBe(i+j*3);
    for (const x of SPARREN) expect(gefach(x,y)).toBe(-1);
  }
  expect(gefach(0,2)).toBe(-1);
  expect(gefach(2.5,0)).toBe(-1);
});

it("schließt in einem schnellen Zug nur die Abschnitte einer Fuge", () => {
  let band = 0;
  for (const [spalte,x] of SPARREN.entries()) {
    const oben=bandfeld(x,1.3), unten=bandfeld(x,-1.3);
    expect(oben).toBe(spalte);
    expect(unten).toBe(spalte+8);
    expect(bandzug(0,unten,oben)).toBe(273<<spalte);
    band=bandzug(band,oben,unten);
  }
  expect(band).toBe(4095);
  expect(bandzug(3,0,9)).toBe(3);
  expect(bandfeld(0,1)).toBe(-1);
});

it("bestimmt für alle 4.096 Belegungen den richtigen Luftweg unabhängig vom Dämmstoff", () => {
  for (let band=0; band<=4095; band++) {
    const luft = daemmprobe(63,band);
    const erwartet = [1,2,3,4].filter(i => [i-1,i+3,i+7].some(k=>!(band & (1<<k))));
    if (luft.offen.join()!==erwartet.join() || luft.lecks.join()!==daemmprobe(0,band).lecks.join())
      throw new Error("Fehler in Fugenmaske "+band);
  }
  for(let m=0;m<64;m++) {
    const felder=[1,2,3,4,5,6].filter(i=>!(m&(1<<(i-1))));
    expect(daemmprobe(m,4095)).toEqual({luecken:felder,lecks:[],offen:[]});
  }
});

it("rechnet cm in m um und begrenzt das Modell auf die Vorgaben", () => {
  expect(modellU(18)).toBeCloseTo(.18823,4);
  expect(modellU(20)).toBeCloseTo(.169945,4);
  for(const d of [5,31,NaN,Infinity])expect(modellU(d)).toBeNull();
  for(let d=7;d<=30;d++)expect(modellU(d)!).toBeLessThan(modellU(d-1)!);
});

it.each([0,1] as const)("bewahrt Dämmung und Fugen getrennt im Plan %i", plan=>{
  const d=getLernspiel("lf08-praxis")!;
  let s=neuerLernspielStand(d,plan);
  s=aendereSpielAntwort(s,{typ:"wert",feld:"daemmung",wert:"31"});
  s=setzeSpielAuftrag(s,1);
  s=aendereSpielAntwort(s,{typ:"wert",feld:"luftdicht",wert:"4094"});
  s=aendereSpielAntwort(s,{typ:"wert",feld:"luftdicht",wert:"4095"});
  s=letzterSchrittZurueck(s);
  s=setzeSpielAuftrag(s,2);
  s=aendereSpielAntwort(s,{typ:"wert",feld:"daemmstaerke",wert:plan?"20":"18"});
  const neu=parseLernspielStand(JSON.stringify(s))!;
  expect(neu).toEqual(s);
  const [a,b]=d.auftraege;
  expect(daemmprobe(+neu.antworten[a.id].werte.daemmung,+neu.antworten[b.id].werte.luftdicht)).toEqual({luecken:[6],lecks:[1],offen:[1]});
});
