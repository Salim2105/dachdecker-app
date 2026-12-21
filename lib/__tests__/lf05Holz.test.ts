import { describe,expect,it } from "vitest";
import { anrissMm, brettlaenge, FUGE_MM, holzPosition, saegeweg, schnitt } from "../lf05Holz";
import { getLernspiel } from "../lernspieleInhalte";
import { bewerteSpielAntwort, spielMusterAntwort } from "../lernspieleLogik";
import { aendereSpielAntwort, letzterSchrittZurueck, neuerLernspielStand, parseLernspielStand, setzeSpielAuftrag } from "../lernspieleStand";

const holz=getLernspiel("lf05-praxis")!;
describe.each([0,1] as const)("Holzplan %i",plan=>{
  const laenge=plan===0?800:860;
  const soll=laenge-180;
  const v=holz.auftraege[1].varianten[plan];
  it("verwendet die Planlänge und erhält die Summe vom ersten bis zum letzten Millimeter",()=>{
    if(v.art!=="praxis")throw Error();
    expect(brettlaenge(v)).toBe(laenge);
    for(let i=150;i<=laenge-50;i++){
      const marke=anrissMm(String(i/10).replace(".",","),laenge);
      if(marke!==i)throw Error("Falsche Markierung "+i);
      for(const seite of [1,2]){
        const s=schnitt(laenge,marke,seite)!;
        if(s.links+s.rest+FUGE_MM!==laenge || s.links!==i-(seite===1?3:0))throw Error("Schnitt "+i);
      }
    }
    const start=holzPosition(laenge,0), ende=holzPosition(laenge,laenge);
    expect((holzPosition(laenge,soll)-start)/(ende-start)).toBeCloseTo(soll/laenge);
    expect(schnitt(laenge,soll,2)?.rest).toBe(177);
    for(const text of ["", "85", "0", "61.19", "0x36", "1e2"])expect(anrissMm(text,laenge)).toBeNull();
  });
  it("übernimmt den tatsächlichen Anriss, sperrt freie Hübe und behält einen unvollständigen Schnitt",()=>{
    let s=neuerLernspielStand(holz,plan);
    const set=(feld:string,wert:number)=>{s=aendereSpielAntwort(s,{typ:"wert",feld,wert:String(wert)});};
    const w=()=>s.antworten[holz.auftraege[1].id].werte;
    set("anriss",soll/10-1);
    s=setzeSpielAuftrag(s,1);
    set("schnittmass",soll);
    expect(w().schnittmass).toBe(String(soll-10));
    set("schnittseite",1);
    set("saege",25);
    expect(w().saege).toBe("0");
    set("gespannt",1);
    set("saege",100);
    expect(w().saege).toBe("0");
    set("saege",25);set("saege",50);set("schnittseite",2);
    s=parseLernspielStand(JSON.stringify(s))!;
    expect(w()).toMatchObject({schnittseite:"1",saege:"50"});
    s=setzeSpielAuftrag(s,0);
    set("anriss",soll/10);
    s=setzeSpielAuftrag(s,1);
    expect(w().schnittmass).toBe(String(soll-10));
    set("schnittmass",0);
    expect(w()).toMatchObject({schnittmass:String(soll),gespannt:"0",schnittseite:"0",saege:"0"});
    s=letzterSchrittZurueck(s);
    expect(w().saege).toBe("50");
    set("schnittmass",0);set("schnittseite",2);set("gespannt",1);
    for(let i=1;i<=4;i++)set("saege",i*25);
    set("begruendung",Number(spielMusterAntwort(v).werte.begruendung));
    expect(bewerteSpielAntwort(v,s.antworten[holz.auftraege[1].id]).richtig).toBe(true);
  });
});
it("senkt das Blatt bis zum Durchtrennen und hebt es erst danach an",()=>{
  for(let i=0;i<400;i++){
    const a=saegeweg(i/100), b=saegeweg((i+1)/100);
    if(a.tiefe>b.tiefe || (a.ausheben>0 && a.tiefe<1))throw Error("Sägeweg");
  }
  expect(saegeweg(4).ausheben).toBeCloseTo(1);
});
