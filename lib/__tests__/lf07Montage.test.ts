import { describe, expect, it } from "vitest";
import { REGENWERKSTATT, PLAENE } from "../lf07Missionen";
import { bauzustand, teilWechsel, rohrboegen, wandmass, schwenkFrei } from "../lf07Montage";
import { spielMusterAntwort } from "../lernspieleLogik";
import { rinnenGeometrie, rinnenWasserweg } from "../lernspieleRinne";
import { aendereSpielAntwort, letzterSchrittZurueck, neuerLernspielStand, parseLernspielStand, setzeSpielAuftrag, wechsleAufbau } from "../lernspieleStand";
import { werkstueckFuer } from "../lf07Werkstueck";

function fertig(i: 0|1|2) {
  const s=neuerLernspielStand(REGENWERKSTATT,i);
  for (const a of s.definition.auftraege) s.antworten[a.id]=spielMusterAntwort(a.varianten[i]);
  return setzeSpielAuftrag(s,7);
}

describe("Rohrweg am eigenen Werkstück",()=>{
  it("prüft die ganze Schwenkbahn auch bei zwei freien Endpunkten",()=>{
    for (const w of [-40,40]) expect(wandmass(w,65).frei).toBeGreaterThan(0);
    expect(schwenkFrei(-40,40,65)).toBe(false);
    expect(schwenkFrei(40,-40,65)).toBe(false);
    expect(schwenkFrei(40,-40,57)).toBe(true);
    expect(schwenkFrei(40,100,65)).toBe(true);
    const s = setzeSpielAuftrag(fertig(0),6);
    const feld = (feld:string,n:number)=>({typ:"wert",feld,wert:String(n)} as const);
    const tief=aendereSpielAntwort(aendereSpielAntwort(s,feld("schwenk",40)),feld("ausladung",65));
    const gesperrt=aendereSpielAntwort(tief,feld("schwenk",-40));
    expect(gesperrt.antworten).toEqual(tief.antworten);
    const wz = werkstueckFuer(gesperrt)!;
    expect(wz.pruefung.fehler).toContain("seitlich");
    const g = rinnenGeometrie(wz.aufbau);
    expect(g.rohrStart[0]).toBeCloseTo(wz.aufbau.stutzen+wandmass(40,65).x/100);
    expect(g.rohrStart).toEqual(wz.pruefung.punkte.at(-3));
    const kurz=aendereSpielAntwort(s,feld("ausladung",30));
    expect(werkstueckFuer(kurz)!.pruefung.fehler).toContain("Montagetiefe");
    expect(aendereSpielAntwort(kurz,feld("ausladung",58)).antworten).toEqual(kurz.antworten);
  });
  it("sperrt den Stutzen bis zur entgrateten Öffnung",()=>{
    for (const [phase,fehler] of ["geschlossen","Startöffnung","Grat"].entries()) {
      const s=aendereSpielAntwort(setzeSpielAuftrag(fertig(0),5),{typ:"wert",feld:"schnitt",wert:String(phase)});
      const w=werkstueckFuer(parseLernspielStand(JSON.stringify(s))!)!;
      expect(bauzustand(w.aufbau).stutzen).toBe(false);
      expect(w.pruefung.fehler).toContain(fehler);
    }
  });
  it("verhindert schwebende Teile und lässt beide Schellen unabhängig lösen",()=>{
    expect(teilWechsel(0,2)).toBe(0);
    expect(teilWechsel(3,3)).toBe(3);
    expect([0,1,2,4,3].reduce(teilWechsel,0)).toBe(31);
    expect([0,1,2,3,4].map(i=>teilWechsel(31,i))).toEqual([0,1,3,23,15]);
  });
  it.each([0,1,2] as const)("prüft Höhen, Versatz und Unterbrechungen in Plan %i",i=>{
    const stand=fertig(i);
    const a=werkstueckFuer(stand)!.aufbau;
    const g=rinnenGeometrie(a);
    expect(a.stutzen).toBe(3-[1.5,1,2][i]);
    expect(a.rohr).toBeCloseTo([3.9,4.4,3.4][i]-.40-.50);
    expect(g.ende).toEqual(g.marke);
    expect(g.ende[2]).toBeLessThan(0);
    const boegen=rohrboegen(2);
    expect(boegen.oben.at(-1)).toEqual(boegen.unten[0]);
    expect(rinnenWasserweg(a).fehler).toBeNull();
    for(const [teile,text,z] of [[0,"erste Rohrbogen",0],[1,"zweite Rohrbogen",-.21],[3,"Fallrohr",-.42],[7,"obere",-.42],[15,"untere",-.42],[23,"obere",-.42]] as const){
      const defekt={...a,montage:{...a.montage!,teile}};
      const weg=rinnenWasserweg(defekt);
      expect(weg.fehler).toContain(text);
      expect(weg.punkte.at(-1)?.[2]).toBeCloseTo(z);
    }
    const falsch={...a,montage:{...a.montage!,richtung:1}};
    expect(rinnenGeometrie(falsch).marke).toEqual(g.marke);
    expect(rinnenGeometrie(falsch).ende[2]).toBeGreaterThan(0);
    expect(rinnenWasserweg(falsch).fehler).toContain("Versatz");
    for(const gefaelle of [-20,0,PLAENE[i].fall,60]) for(const rohr of [1,2.5,3,3.5,4])
      for(const lot of [-15,0,15]) for(const stutzen of [-2,a.stutzen,2]){
        const test={...a,gefaelle,rohr,lot,stutzen};
        expect(rinnenGeometrie(test).ende[1]).toBeGreaterThan(0);
        const korrekt=gefaelle===PLAENE[i].fall && rohr===a.rohr && !lot && stutzen===a.stutzen;
        expect(rinnenWasserweg(test).fehler===null).toBe(korrekt);
      }
  });
  it.each([0,1,2] as const)("prüft vier Laubstellen vor dem Auslauf ohne gespeicherte Änderungen in Plan %i",i=>{
    const stand=fertig(i);
    const original=JSON.stringify(stand);
    let links=-3;
    for(const n of [0,1,2,3]){
      const {aufbau,pruefung}=werkstueckFuer(stand,false,1<<n)!;
      const x=pruefung.punkte.at(-1)![0];
      expect(x).toBeGreaterThan(links);
      expect(x).toBeLessThan(aufbau.stutzen);
      expect(pruefung.fehler).toContain("Stelle "+(n+1));
      links=x;
    }
    expect(werkstueckFuer(stand)!.pruefung.fehler).toBeNull();
    expect(werkstueckFuer(stand,true,8)).toEqual(werkstueckFuer(stand,true));
    expect(JSON.stringify(stand)).toBe(original);
  });
  it("behält die Originalteile bei einem abgebauten Profil und wechselt die Referenz verlustfrei",()=>{
    const s=fertig(0);
    s.antworten["lf07-regen-5"].werte.einlegen="0";
    const original=werkstueckFuer(s)!;
    expect(bauzustand(original.aufbau)).toMatchObject({stutzen:false,rohr:false,schellen:[false,false]});
    expect(original.fehler).toEqual([4]);
    expect(werkstueckFuer(wechsleAufbau(s,true))!.pruefung.fehler).toBeNull();
    expect(s.antworten["lf07-regen-7"].werte.bauteile).toBe("31");
  });
  it("erhält Montage und Rückgängig nach dem Laden",()=>{
    const ausbau=aendereSpielAntwort(setzeSpielAuftrag(fertig(1),6),{typ:"wert",feld:"bauteile",wert:"1"});
    const neu=parseLernspielStand(JSON.stringify(ausbau))!;
    expect(werkstueckFuer(neu)!.pruefung.fehler).toContain("zweite");
    expect(werkstueckFuer(letzterSchrittZurueck(neu))!.pruefung.fehler).toBeNull();
  });
});
