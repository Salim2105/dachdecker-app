import { expect, it } from "vitest";
import { ARM, gebindewinkel, linienpunkt, marke, nagelpunkt, richtungImPlan, schablone } from "@/lib/lf09Schiefer";
import { getLernspiel } from "@/lib/lernspieleInhalte";
import { aendereSpielAntwort, letzterSchrittZurueck, neuerLernspielStand, parseLernspielStand, setzeSpielAuftrag } from "@/lib/lernspieleStand";
import { bewerteSpielAntwort, spielMusterAntwort } from "@/lib/lernspieleLogik";

it("zeigt alle 26 Winkel auf der richtigen Seite der gemeinsamen Bezugslinie",()=>{
  for (const dir of [-1,1]) for (let winkel=0;winkel<=25;winkel++) {
    const {x,y}=linienpunkt(dir,winkel,ARM);
    expect(Math.hypot(x,y)).toBeCloseTo(ARM,10);
    expect(Math.sign(x)).toBe(dir);
    expect(y/Math.abs(x)).toBeCloseTo(Math.tan(Math.PI*winkel/180),10);
    expect(gebindewinkel(x,y,dir)).toBe(winkel);
    expect(gebindewinkel(x,y,-dir)).toBeNull();
  }
  expect(gebindewinkel(.01,5,1)).toBe(25);
  expect(gebindewinkel(1,-1,1)).toBe(0);
  expect(richtungImPlan("0")).toBe(0);
});

it("bildet die 240 möglichen Rasterpunkte umkehrbar ab",()=>{
  for(let x=15;x<=85;x+=5) for(let y=15;y<=90;y+=5) {
    const ort=marke(x,y);
    expect(schablone(ort.x,ort.y)).toEqual({x,y});
    expect(nagelpunkt(x,y)).toBe(true);
  }
  expect(schablone(-5,5)).toEqual({x:15,y:90});
  expect(nagelpunkt(37,71)).toBe(false);
});

it.each([0,1] as const)("bewahrt im Plan %i die Deckrichtung und den Winkel und nimmt beide Achsen zusammen zurück",plan=>{
  const d=getLernspiel("lf09-praxis")!;
  const [a,b,c]=d.auftraege;
  let s=neuerLernspielStand(d,plan);
  s=aendereSpielAntwort(s,{typ:"wert",feld:"richtung",wert:plan?"-1":"1"});
  s=setzeSpielAuftrag(s,1);
  s=aendereSpielAntwort(s,{typ:"wert",feld:"steigung",wert:plan?"15":"10"});
  s=setzeSpielAuftrag(s,2);
  const alt=s.antworten[c.id];
  s=aendereSpielAntwort(s,{typ:"punkt",x:plan?65:35,y:75});
  const neu=parseLernspielStand(JSON.stringify(s))!;
  expect(neu.antworten[a.id].werte.richtung).toBe(plan?"-1":"1");
  expect(neu.antworten[b.id].werte.steigung).toBe(plan?"15":"10");
  const v=c.varianten[plan];
  const ergebnis=bewerteSpielAntwort(v,{...spielMusterAntwort(v),werte:{...neu.antworten[c.id].werte,begruendung:spielMusterAntwort(v).werte.begruendung}});
  expect(ergebnis.richtig).toBe(true);
  expect(letzterSchrittZurueck(neu).antworten[c.id]).toEqual(alt);
});

it("verarbeitet schnelle Tastendrücke bis zu den Feldgrenzen",()=>{
  const d=getLernspiel("lf09-praxis")!;
  let s=setzeSpielAuftrag(neuerLernspielStand(d,0),1);
  function tasten(taste:string,n:number) {
    for(let i=0;i<n;i++)s=aendereSpielAntwort(s,{typ:"schieferTaste",taste});
  }
  tasten("ArrowUp",10);
  expect(s.antworten[d.auftraege[1].id].werte.steigung).toBe("10");
  tasten("End",1);
  tasten("ArrowRight",3);
  expect(s.antworten[d.auftraege[1].id].werte.steigung).toBe("25");
  s=setzeSpielAuftrag(s,2);
  tasten("ArrowLeft",3);
  tasten("ArrowUp",9);
  expect(s.antworten[d.auftraege[2].id].werte).toMatchObject({nagelx:"35",nagely:"75"});
});
