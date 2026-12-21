// Im vergrößerten Schnitt entspricht eine Längeneinheit 100 mm.
// Nur die im Auftrag vorgegebenen senkrechten Abstände dienen als Maßstab.
export const BODEN = .12, OBERKANTE = 1.24, RADIUS = .05;
export const STAEBE = [-2.7,-1.8,-.9,0,.9,1.8,2.7];
export const QUER = [-1.4,0,1.4];
export const STUETZEN = [-1.8,0,1.8];
export const EINSTICHE = [
  [-1.35,-.91],[1.35,-.91],[-1.35,.91],[1.35,.91],
] as const;

export function bewehrung(mm:number) {
  const hoehe = Math.min(60, Math.max(10,mm)) / 100;
  const unten = BODEN + hoehe;
  return {hoehe, unten, achse:unten+RADIUS, quer:unten+3*RADIUS};
}

export function rampenwert(t:number,start:number,ende:number) {
  const x = Math.max(0,Math.min(1,(t-start)/(ende-start)));
  return x*x*(3-2*x);
}

// Die Nadel wird zwischen den Einstichen vollständig aus dem Beton gezogen.
// Nicht gewählte Einbaubereiche behalten ihre Fehlstellen.
export function nadelweg(maske:number,t:number) {
  const ziele=EINSTICHE.flatMap((_,i)=>maske&(1<<i)?[i]:[]);
  const schritt=Math.max(0,Math.min(1,t/.9))*ziele.length;
  const index=Math.min(ziele.length-1,Math.floor(schritt));
  const lokal=schritt-index;
  const i=ziele[index];
  const [x,z]=EINSTICHE[i]??[3.77,0];
  const [a,b]=EINSTICHE[ziele[index-1]]??[3.77,0];
  const f=rampenwert(lokal,0,.26);
  const tiefe=rampenwert(lokal,.26,.45)-rampenwert(lokal,.61,.97);
  const y=1.64-tiefe*1.18;
  const heim=rampenwert(t,.9,1);
  return {x:a+(x-a)*f+(3.77-x)*heim,y,z:b+(z-b)*f-z*heim,aktiv:tiefe>0?i:null,
    luft:EINSTICHE.map((_,k)=>{
      const j=ziele.indexOf(k);
      return j<0?1:1-rampenwert(schritt-j,.4,.82);
    })};
}
