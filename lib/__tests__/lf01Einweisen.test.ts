import { describe, expect, it } from "vitest";
import { LERNSPIELE } from "../lernspieleInhalte";
import { spielMusterAntwort } from "../lernspieleLogik";
import { spielVerkehr, stellplatz } from "../lernspieleGeometrie";
import { HALTELINIE, PERSON_START, verkehrsstand, WAGEN_START, WAGEN_ZIEL } from "../lf01Einweisen";

const auftraege = LERNSPIELE.find(s=>s.id==="lf01-baustelle")!.auftraege;
describe("Einweisen am Personenweg",()=>{
  for (const v of auftraege.flatMap(a=>a.varianten)) {
    if(v.art!=="baustelle")throw new Error(v.id);
    it.each(["lieferung","person"] as const)(v.id+" · %s hat Vorrang",zuerst=>{
      const r=spielMusterAntwort(v);
      const wege=spielVerkehr(v,r);
      const mitte=verkehrsstand(wege,.5,zuerst);
      expect(mitte.z).toBeCloseTo(zuerst==="lieferung"?WAGEN_ZIEL:WAGEN_START);
      expect(mitte.x).toBeCloseTo(zuerst==="person"?8.8:PERSON_START);
      for(let n=0;n<=100;n++){
        const s=verkehrsstand(wege,n/100,zuerst);
        expect(s.z+1.56*.7).toBeLessThanOrEqual(HALTELINIE+1e-8);
        expect([s.wagen,s.person].filter(p=>p>0 && p<1).length).toBeLessThanOrEqual(1);
      }
      r.platzierung[v.objekte[0].id]="c";
      r.platzierung[v.objekte[1].id]="c";
      expect(spielVerkehr(v,r).konflikt).toBe("C");
      expect(stellplatz(v,r,1).position).toEqual(v.objekte[1].start);
      expect(r.platzierung[v.objekte[1].id]).toBe("c");
      r.platzierung[v.objekte[1].id]="b";
      expect(spielVerkehr(v,r).konflikt).toBeUndefined();
      const stop=verkehrsstand(spielVerkehr(v,r),1,zuerst);
      expect(stop.z+1.56*.7).toBeLessThan(1-1.5);
      expect(stop.x+.35).toBeLessThan(-4-1.3);
    });
  }
});
