import {expect, it} from "vitest";
import {DECKFELD, BREITE, LAENGE, HUB, deckplatz, ziegelprobe} from "../lf02Deckfeld";

it("erreicht jeden Ziegel über die Position auf dem geneigten Dach",()=>{
  DECKFELD.forEach(([x,,z],i)=>expect(deckplatz(x,z)).toBe(i));
  expect(deckplatz(3.69,1.3)).toBe(-1);
  expect(1.38*Math.cos(HUB)).toBeGreaterThan(LAENGE);
  expect(LAENGE*Math.sin(HUB)).toBeGreaterThan(.055);
  expect(BREITE).toBeLessThan(1.36);
});
it("trifft bei jeder Belegung die erste Lücke je Spalte und endet auf der Unterlage",()=>{
  for(let maske=0;maske<4096;maske++){
    ziegelprobe(maske).forEach(({punkte,luecke},spalte)=>{
      let offen:number|undefined;
      for(let i=spalte;i<12;i+=4)if(!(maske&(1<<i)))offen=i;
      const ende=punkte.at(-1)!;
      if(luecke!==offen || ende[0]!==DECKFELD[spalte][0])throw Error("Falsche Spalte bei "+maske);
      if(offen===undefined ? ende[2]<=2.65 : deckplatz(ende[0],ende[2])!==offen || ende[1]<=.075)
        throw Error("Falscher Austritt bei "+maske);
    });
  }
});
