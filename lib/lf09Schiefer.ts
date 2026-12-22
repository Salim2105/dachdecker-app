// Normierte Draufsicht auf den Deckplan. Seine Bezugslinie liegt waagerecht.
export const STEIN = 3.8;
export const ARM = 2.69;
export const grad = (winkel:number) => winkel*Math.PI/180;

export function richtungImPlan(wert:string) {
  return Number(wert.replace(",","."))===-1 ? -1 : Number(wert.replace(",","."))===1 ? 1 : 0;
}

export function linienpunkt(richtung:number, winkel:number, abstand:number) {
  const phi = grad(winkel);
  return {x:richtung*Math.cos(phi)*abstand, y:Math.sin(phi)*abstand};
}

export function gebindewinkel(x:number,y:number,richtung:number) {
  if (richtung*x<=0 || !Number.isFinite(x+y)) return null;
  return Math.max(0, Math.min(25, Math.round(Math.atan2(y,richtung*x)*180/Math.PI)));
}

export function marke(x:number,y:number) {
  return {x:(x-50)*STEIN/100,y:(y-50)*STEIN/100};
}

export function schablone(x:number,y:number) {
  const raster=(v:number,maximum:number)=>Math.max(15,Math.min(maximum,Math.round((v/STEIN+.5)*20)*5));
  return {x:raster(x,85),y:raster(y,90)};
}

export function nagelpunkt(x:number, y:number) {
  return Number.isInteger(x) && Number.isInteger(y) && x>=15 && x<=85 && y>=15 && y<=90 && x%5===0 && y%5===0;
}
