import { dezimal } from "./lernspieleLogik";
import type { LernspielStand } from "./lernspieleTypen";

export const BLECHHALBE=2.75;
export const WEGSKALA=.125;
export const haftX=(fest:number)=>(fest-3)*1.1;
export const haftanteil=(fest:number)=>(2*fest-1)/10;
export const massText=(n:number)=>Number(n.toFixed(3)).toLocaleString("de-DE",{maximumFractionDigits:3});

// Beispielwerte für die Übungspläne. Keine Bemessung einer echten Schar.
export const metallPlaene=[
  {laenge:5000,fest:3,alpha:.000022,temperatur:60},
  {laenge:6000,fest:4,alpha:.000022,temperatur:60},
] as const;
export type Schar = {plan:0|1; winkel:number; fest:number; weg:number};

export function dehnung(s:Schar,fortschritt=1) {
  const {laenge,alpha,temperatur}=metallPlaene[s.plan];
  const links=laenge*haftanteil(s.fest||3), rechts=laenge-links;
  const faktor=alpha*temperatur*Math.min(1,Math.max(0,fortschritt));
  const dl=links*faktor, dr=rechts*faktor;
  // Nach Kontakt nur die noch mögliche Verschiebung zeigen. Der übrige
  // Dehnbedarf bleibt als Konflikt stehen. Keine Prognose der Verformung.
  return {links,rechts,dl,dr,wegLinks:Math.min(dl,s.weg),wegRechts:Math.min(dr,s.weg),
    klemmtLinks:dl>s.weg+1e-8,klemmtRechts:dr>s.weg+1e-8};
}

export function schar(s:LernspielStand):Schar {
  const [a,b,c]=s.definition.auftraege;
  const winkel=dezimal(s.antworten[a.id].werte.winkel);
  const fest=dezimal(s.antworten[b.id].werte.fest);
  const weg=dezimal(s.antworten[c.id].werte.gleitweg);
  return {plan:s.variante===1?1:0,winkel:winkel!==null && winkel>=0 && winkel<=90?winkel:0,
    fest:fest!==null && Number.isInteger(fest) && fest>=1 && fest<=5 ? fest : 0,
    weg:weg!==null && weg>=0 && weg<=10?weg:0};
}

export function scharUebernehmen(s:LernspielStand) {
  if(s.definition.id!=="lf12-praxis" || s.definition.version!==4)return;
  const [,b,c]=s.definition.auftraege;
  const {winkel,fest}=schar(s);
  s.antworten[b.id].werte.blechkante=String(winkel);
  const w=s.antworten[c.id].werte;
  w.blechkante=String(winkel);
  w.festpunkt=String(fest);
}
