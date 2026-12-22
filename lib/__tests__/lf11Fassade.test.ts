import { expect, it } from "vitest";
import { bekleidung, fassadenplan, fassadeUebernehmen, luftprobe, raster } from "@/lib/lf11Fassade";
import { getLernspiel } from "@/lib/lernspieleInhalte";
import { bewerteSpielAntwort, spielMusterAntwort } from "@/lib/lernspieleLogik";
import { aendereSpielAntwort, letzterSchrittZurueck, neuerLernspielStand, parseLernspielStand,
  pruefeSpielAuftrag, setzeSpielAuftrag } from "@/lib/lernspieleStand";

const d=getLernspiel("lf11-praxis")!;
const [a,b,c]=d.auftraege;

it("misst von der Dämmkante und begrenzt nur den Griff",()=>{
  for(let mm=0;mm<=60;mm+=5)expect(raster(bekleidung(mm))).toBe(mm);
  expect(raster(-3)).toBe(0);
  expect(raster(9)).toBe(60);
  for(const spalt of [-5,61,Infinity,null]){
    expect(luftprobe({spalt,konsolen:15,soll:40,kanal:true,oben:true,unten:true})).toMatchObject({
      gueltig:false,durchgang:false,querschnitt:0,masshaltig:false,
    });
  }
});

it.each([0,1] as const)("trennt Luftweg, Befestigung und Planmaß in allen 1664 Fällen von Plan %i",plan=>{
  const s=neuerLernspielStand(d,plan);
  const v=c.varianten[plan];
  const r=s.antworten[c.id]=spielMusterAntwort(v);
  let bestanden=0, offen=0;
  for(let anker=0;anker<16;anker++)for(let spalt=0;spalt<=60;spalt+=5)for(let zustand=0;zustand<8;zustand++){
    s.antworten[a.id].werte.anker=String(anker);
    Object.assign(s.antworten[b.id].werte,{luftspalt:String(spalt),kanalfrei:String(zustand&1)});
    Object.assign(r.werte,{unten:String((zustand>>1)&1),oben:String(zustand>>2)});
    fassadeUebernehmen(s);
    const ergebnis=bewerteSpielAntwort(v,r);
    const probe=luftprobe(fassadenplan(s));
    expect(probe.durchgang).toBe(spalt>0 && zustand===7);
    expect(ergebnis.richtig).toBe(anker===15 && spalt===(plan?40:30) && zustand===7);
    if(probe.durchgang)offen++;
    if(ergebnis.richtig)bestanden++;
  }
  expect(offen).toBe(192);
  expect(bestanden).toBe(1);
});

it.each([0,1] as const)("behält echte Fehler und frühere Abgaben nach der Korrektur von Plan %i",plan=>{
  let s=neuerLernspielStand(d,plan);
  function set(feld:string,wert:string){s=aendereSpielAntwort(s,{typ:"wert",feld,wert});}
  function abgeben(punkte:number){
    s=setzeSpielAuftrag(s,2);
    s=pruefeSpielAuftrag(s);
    expect(s.abgaben[c.id].at(-1)?.ergebnis.erreicht).toBe(punkte);
  }
  set("anker","7");
  s=setzeSpielAuftrag(s,1);
  for(let i=0;i<(plan?8:6);i++)s=aendereSpielAntwort(s,{typ:"spaltTaste",taste:"ArrowRight"});
  s=setzeSpielAuftrag(s,2);
  set("unten","1");set("oben","1");
  set("begruendung",spielMusterAntwort(c.varianten[plan]).werte.begruendung);
  set("durchlass",plan?"40":"30");set("konsolen","15");
  abgeben(3);
  const erste=s.abgaben[c.id][0];
  s=setzeSpielAuftrag(s,1);
  set("kanalfrei","1");
  s=letzterSchrittZurueck(s);
  expect(luftprobe(fassadenplan(s)).durchgang).toBe(false);
  set("kanalfrei","1");
  abgeben(4);
  expect(luftprobe(fassadenplan(s))).toMatchObject({fehlt:[4],durchgang:true});
  s=setzeSpielAuftrag(s,0);
  set("anker","15");
  abgeben(5);
  const neu=parseLernspielStand(JSON.stringify(s))!;
  expect(neu.abgaben[c.id]).toHaveLength(3);
  expect(neu.abgaben[c.id][0]).toEqual(erste);
  expect(neu.antworten[c.id].werte.durchlass).toBe(plan?"40":"30");
});
