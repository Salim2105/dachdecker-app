import type { SpielPosition } from "./lernspieleTypen";

// Schematisches Raster für fünf Steinlängen einschließlich Stoßfugen.
export const RASTER=1.1, FUGE=.04, BREITE=5*RASTER-FUGE, SCHICHT=.58;
export function steinreihe(versatz:number) {
  const anteil=Math.max(0,Math.min(.5,versatz/100));
  const links=-BREITE/2;
  const steine=[];
  for(let spalte=-1;spalte<5;spalte++){
    const start=links+(spalte+anteil)*RASTER;
    const a=Math.max(links,start);
    const b=Math.min(-links,start+RASTER-FUGE);
    if(b-a>.001)steine.push({x:(a+b)/2,breite:b-a});
  }
  return steine;
}

// Jede Schicht liegt eben auf der unteren. Nur die Flucht ändert sich.
// Positive Eingabe entspricht wie zuvor der Drehung gegen den Uhrzeigersinn.
export function schichtlage(reihe:number,winkel:number) {
  return -reihe*SCHICHT*Math.tan(Math.max(-8,Math.min(8,winkel))*Math.PI/180);
}
export function lotpendel(t:number) {
  return .11*Math.cos(8*Math.PI*t)*Math.exp(-4*t)*(1-t);
}

export const BETT=Array.from({length:9},(_,i):SpielPosition=>[
  (i%3-1)*1.7,.96,(Math.floor(i/3)-1)*.85,
]);

export type Strich = {x:number; z:number};
export function moertelfeld({x,z}:Strich){
  const spalte=Math.floor(x/1.7+1.5), zeile=Math.floor(z/.85+1.5);
  return spalte>=0 && spalte<3 && zeile>=0 && zeile<3 ? spalte+3*zeile : -1;
}

// Für schnelle Wischbewegungen die Strecke zwischen den Ereignissen abtasten.
// Ein einziger Zug wird als genau eine Änderung im Lernstand abgelegt.
export function streichen(bisher:number, von:Strich, bis:Strich, abziehen:boolean) {
  const n=Math.max(1,Math.ceil(Math.hypot(bis.x-von.x,bis.z-von.z)/.06));
  let maske=bisher;
  for(let k=0;k<=n;k++){
    const i=moertelfeld({x:von.x+(bis.x-von.x)*k/n,z:von.z+(bis.z-von.z)*k/n});
    if(i>=0)maske=abziehen?maske & ~(1<<i):maske | (1<<i);
  }
  return maske;
}
