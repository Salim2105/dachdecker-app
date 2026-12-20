import type { SpielPosition } from "./lernspieleTypen";

// Modellmaße für einen vergrößerten Ausschnitt mit drei Reihen.
export const BREITE = 1.30;
export const LAENGE = 1.25;
export const HUB = .095;
export const HOEHE = .18 + .005 + Math.sin(HUB)*.54;
export const PLATZ = [3.69,.13,1.3] satisfies SpielPosition;
export const DECKFELD = Array.from({length:12},(_,i):SpielPosition=>[
  (i%4-1.5)*BREITE, HOEHE, 1.85-Math.floor(i/4)*LAENGE,
]);

export function dachpunkt([x,y,z]: SpielPosition): SpielPosition {
  return [x,1.7+y*Math.cos(.43)-z*Math.sin(.43),y*Math.sin(.43)+z*Math.cos(.43)];
}

export function deckplatz(x:number,z:number) {
  return DECKFELD.findIndex(([a,,b])=>Math.abs(x-a)<=BREITE/2 && Math.abs(z-b)<=LAENGE/2);
}

export function ziegelprobe(maske:number) {
  return [0,1,2,3].map(spalte=>{
    const reihen=[spalte+8,spalte+4,spalte];
    const luecke=reihen.find(i=>!(maske & (1<<i)));
    const x=DECKFELD[spalte][0];
    const punkte:SpielPosition[]=[];
    for(const i of reihen){
      const z=DECKFELD[i][2];
      if(i===luecke){
        // Auf die sichtbare Unterlage, nicht durch das gesamte Dach.
        punkte.push([x,punkte.length?.31:.64,z-.44],[x,.18,z-.34],[x,.094,z+.12]);
        break;
      }
      punkte.push([x,HOEHE+.038,z-.48],[x,HOEHE+.15,z+.69]);
    }
    if(luecke===undefined)punkte.push([x,.17,2.77],[x,-.32,2.94]);
    return {punkte,luecke};
  });
}
