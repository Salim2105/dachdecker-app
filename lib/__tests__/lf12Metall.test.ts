import { expect, it } from "vitest";
import { dehnung, metallPlaene, schar, scharUebernehmen } from "@/lib/lf12Metall";
import { getLernspiel } from "@/lib/lernspieleInhalte";
import { bewerteSpielAntwort, spielMusterAntwort } from "@/lib/lernspieleLogik";
import { aendereSpielAntwort, letzterSchrittZurueck, neuerLernspielStand, parseLernspielStand,
  pruefeSpielAuftrag, setzeSpielAuftrag } from "@/lib/lernspieleStand";

const d=getLernspiel("lf12-praxis")!;
const [a,b,c]=d.auftraege;

it("stoppt nur die betroffene Seite und hält den Festpunkt bei jeder Temperatur",()=>{
  const blech={plan:1 as const,winkel:90,fest:4,weg:4};
  expect(dehnung(blech,-1)).toMatchObject({wegLinks:0,wegRechts:0});
  expect(dehnung(blech,.5).wegLinks).toBeCloseTo(2.772);
  const ende=dehnung(blech,2);
  expect(ende).toMatchObject({links:4200,rechts:1800,klemmtLinks:true,klemmtRechts:false,wegLinks:4});
  expect(ende.dl).toBeCloseTo(5.544);
  expect(ende.wegRechts).toBeCloseTo(2.376);
  expect(dehnung({...blech,fest:2})).toMatchObject({klemmtLinks:false,klemmtRechts:true});
  expect(dehnung({...blech,plan:0,fest:3,weg:3.3})).toMatchObject({klemmtLinks:false,klemmtRechts:false});
});

it.each([0,1] as const)("prüft Biegung, Lage und Weg für 1995 Einstellungen in Plan %i",plan=>{
  const s=neuerLernspielStand(d,plan);
  const v=c.varianten[plan];
  const r=s.antworten[c.id]=spielMusterAntwort(v);
  let bestanden=0;
  for(let fest=1;fest<=5;fest++)for(let winkel=0;winkel<=90;winkel+=5)for(let weg=0;weg<=10;weg+=.5){
    s.antworten[a.id].werte.winkel=String(winkel);
    s.antworten[b.id].werte.fest=String(fest);
    r.werte.gleitweg=String(weg);
    scharUebernehmen(s);
    const probe=dehnung(schar(s));
    expect(probe.dl+probe.dr).toBeCloseTo(plan?7.92:6.6);
    expect(probe.wegLinks).toBeLessThanOrEqual(weg);
    expect(probe.wegRechts).toBeLessThanOrEqual(weg);
    const e=bewerteSpielAntwort(v,r);
    expect(e.richtig).toBe(fest===metallPlaene[plan].fest && winkel===90 && weg===(plan?6:4));
    if(e.richtig)bestanden++;
  }
  expect(bestanden).toBe(1);
});

it.each([0,1] as const)("übernimmt Korrekturen und bewahrt frühere Abgaben von Plan %i",plan=>{
  let s=neuerLernspielStand(d,plan);
  function set(feld:string,wert:string){s=aendereSpielAntwort(s,{typ:"wert",feld,wert});}
  function abgeben(punkte:number){
    s=setzeSpielAuftrag(s,2);
    s=pruefeSpielAuftrag(s);
    expect(s.abgaben[c.id].at(-1)?.ergebnis.erreicht).toBe(punkte);
  }
  set("winkel","20");
  s=setzeSpielAuftrag(s,1);
  set("fest","1.5");
  expect(schar(s).fest).toBe(0);
  s=setzeSpielAuftrag(s,2);
  s=aendereSpielAntwort(s,{typ:"blechTaste",taste:"Home"});
  for(let i=0;i<(plan?12:8);i++)s=aendereSpielAntwort(s,{typ:"blechTaste",taste:"ArrowRight"});
  set("begruendung",spielMusterAntwort(c.varianten[plan]).werte.begruendung);
  set("festpunkt",plan?"4":"3");set("blechkante","90");
  abgeben(2);
  const erste=s.abgaben[c.id][0];
  s=setzeSpielAuftrag(s,1);
  set("fest",plan?"4":"3");
  s=letzterSchrittZurueck(s);
  expect(schar(s).fest).toBe(0);
  set("fest",plan?"4":"3");
  abgeben(3);
  s=setzeSpielAuftrag(s,0);
  s=aendereSpielAntwort(s,{typ:"blechTaste",taste:"End"});
  abgeben(4);
  const neu=parseLernspielStand(JSON.stringify(s))!;
  expect(neu.abgaben[c.id]).toHaveLength(3);
  expect(neu.abgaben[c.id][0]).toEqual(erste);
  expect(schar(neu)).toEqual({plan,fest:plan?4:3,winkel:90,weg:plan?6:4});
});
