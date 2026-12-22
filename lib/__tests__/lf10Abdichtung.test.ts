import { expect, it } from "vitest";
import { breite, rollen, schichtenUebernehmen, vliesFeld } from "@/lib/lf10Abdichtung";
import { getLernspiel } from "@/lib/lernspieleInhalte";
import { bewerteSpielAntwort, spielMusterAntwort } from "@/lib/lernspieleLogik";
import { aendereSpielAntwort, letzterSchrittZurueck, neuerLernspielStand, parseLernspielStand, pruefeSpielAuftrag, setzeSpielAuftrag } from "@/lib/lernspieleStand";

const d=getLernspiel("lf10-praxis")!;
const [a,b,c]=d.auftraege;
it("rollt über die Kehle und bleibt bei allen Breiten innerhalb der Bahn",()=>{
  for(let prozent=60;prozent<=120;prozent+=5){
    const x=breite(prozent)/2;
    expect(vliesFeld({x:x+.01,y:1},prozent)).toBe(-1);
    expect(vliesFeld({x:0,y:4.81},prozent)).toBe(-1);
    for(let i=0;i<3;i++){
      const ort=(i-1)*x/1.5;
      const oben={x:ort,y:.3}, unten={x:ort,y:4.65};
      const maske=(1<<i)|(8<<i);
      expect(rollen(0,oben,unten,prozent)).toBe(maske);
      expect(rollen(0,unten,oben,prozent)).toBe(maske);
    }
    const wand=rollen(0,{x:-x+.01,y:.3},{x:x-.01,y:.3},prozent);
    expect(wand).toBe(7);
    expect(rollen(wand,{x:x-.01,y:4},{x:-x+.01,y:4},prozent)).toBe(63);
  }
});

it("akzeptiert die Decklage nur auf passendem, vollständig eingebettetem Vlies und vorbereitetem Grund",()=>{
  const s=neuerLernspielStand(d,0);
  const v=c.varianten[0];
  const r=s.antworten[c.id]=spielMusterAntwort(v);
  let bestanden=0;
  for(let grund=0;grund<16;grund++)for(let harz=0;harz<64;harz++)for(let vlies=60;vlies<=120;vlies+=5){
    s.antworten[a.id].werte.grund=String(grund);
    Object.assign(s.antworten[b.id].werte,{harz:String(harz),vlies:String(vlies)});
    schichtenUebernehmen(s);
    if(bewerteSpielAntwort(v,r).richtig){
      bestanden++;
      expect({grund,harz,vlies}).toEqual({grund:15,harz:63,vlies:100});
    }
  }
  expect(bestanden).toBe(1);
});

it.each([0,1] as const)("bewahrt im Plan %i die erste Bewertung bei Nacharbeit und Rücknahme",plan=>{
  let s=setzeSpielAuftrag(neuerLernspielStand(d,plan),2);
  function set(feld:string,wert:string){s=aendereSpielAntwort(s,{typ:"wert",feld,wert});}
  const muster=spielMusterAntwort(c.varianten[plan]);
  for(const feld of ["blasen","deckharz","begruendung","vorbereitung","einbettung"]) set(feld,muster.werte[feld]);
  s=pruefeSpielAuftrag(s);
  const alt=s.abgaben[c.id][0];
  expect(alt.ergebnis).toMatchObject({richtig:false,erreicht:3,moeglich:5});
  s=setzeSpielAuftrag(s,0);
  set("grund","15");
  s=setzeSpielAuftrag(s,1);
  set("vlies","100");
  set("harz","63");
  s=letzterSchrittZurueck(s);
  expect(s.antworten[c.id].werte.einbettung).toBe("0");
  set("harz","63");
  s=setzeSpielAuftrag(s,2);
  const neu=parseLernspielStand(JSON.stringify(pruefeSpielAuftrag(s)))!;
  expect(neu.abgaben[c.id]).toHaveLength(2);
  expect(neu.abgaben[c.id][0]).toEqual(alt);
  expect(neu.abgaben[c.id][1].ergebnis.richtig).toBe(true);
});
