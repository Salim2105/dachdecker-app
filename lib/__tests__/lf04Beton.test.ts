import {expect, it} from "vitest";
import {bewehrung, BODEN, EINSTICHE, nadelweg, OBERKANTE, QUER, RADIUS, STAEBE, STUETZEN} from "../lf04Beton";

it("trägt das Gitter an den unteren Stäben und misst bis zur Staboberfläche",()=>{
  for(const x of STUETZEN) expect(STAEBE).toContain(x);
  for(let mm=10;mm<=60;mm+=5){
    const lage=bewehrung(mm);
    expect(lage.achse-RADIUS).toBeCloseTo(BODEN+lage.hoehe);
    expect(lage.unten-BODEN).toBeCloseTo(mm/100);
    expect(lage.quer-RADIUS).toBeCloseTo(lage.achse+RADIUS);
    expect(lage.quer+RADIUS).toBeLessThan(OBERKANTE);
  }
  expect(bewehrung(30).achse-BODEN).toBeCloseTo(.35);
  expect(bewehrung(35).achse-BODEN).toBeCloseTo(.40);
});

it("fährt nur gewählte Felder an und bewegt die eingetauchte Nadel ausschließlich senkrecht",()=>{
  for(let m=0;m<16;m++){
    const erreicht=new Set<number>();
    for(let k=0;k<=400;k++){
      const n=nadelweg(m,k/400);
      if(n.y>OBERKANTE)continue;
      if(n.aktiv===null)throw Error("Eintauchen ohne gewählten Platz");
      const [x,z]=EINSTICHE[n.aktiv];
      if(Math.abs(x-n.x)>.001||Math.abs(z-n.z)>.001||n.y<=BODEN)throw Error("Nadelweg");
      if(STAEBE.some(a=>Math.abs(x-a)<.15)||QUER.some(a=>Math.abs(z-a)<.15))throw Error("Stahlkontakt");
      erreicht.add(n.aktiv);
    }
    const ende=nadelweg(m,1);
    expect(ende.x).toBeCloseTo(3.77);
    expect(ende.z).toBeCloseTo(0);
    expect(ende.y).toBeGreaterThan(OBERKANTE);
    expect([...erreicht]).toEqual(EINSTICHE.flatMap((_,i)=>m&(1<<i)?[i]:[]));
    expect(ende.luft).toEqual(EINSTICHE.map((_,i)=>m&(1<<i)?0:1));
  }
});
