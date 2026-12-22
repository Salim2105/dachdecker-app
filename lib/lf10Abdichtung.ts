import { dezimal } from "./lernspieleLogik";
import type { LernspielStand } from "./lernspieleTypen";

// Der Anschluss ist für die Berechnung abgewickelt. Die erste Reihe liegt
// an der Wand, die zweite auf der waagerechten Fläche.
export const ECKEN = [0,2,3,5] as const;
export type Anschluss = { grund:number; vlies:number; harz:number };
export type Bahn = { x:number; y:number };
export const breite = (vlies:number) => 4.8*Math.max(60,Math.min(120,vlies||60))/100;
export const nummern = (maske:number) => Array.from({length:6},(_,i)=>i+1).filter(i=>maske & (1<<(i-1)));

export function anschluss(s:LernspielStand):Anschluss {
  const [a,b]=s.definition.auftraege;
  const w=s.antworten[b.id].werte;
  return {grund:Number(s.antworten[a.id].werte.grund),vlies:dezimal(w.vlies)??0,harz:Number(w.harz)};
}

// Nur den laufenden Entwurf aktualisieren. Bewertete Abgaben behalten den
// Zustand ihrer unteren Lagen, auch nach Korrekturen und Rücknahme.
export function schichtenUebernehmen(s:LernspielStand) {
  if(s.definition.id!=="lf10-praxis" || s.definition.version!==4)return;
  const [,b,c]=s.definition.auftraege;
  const {grund,vlies,harz}=anschluss(s);
  s.antworten[b.id].werte.vorbereitung=String(grund);
  const w=s.antworten[c.id].werte;
  w.vorbereitung=String(grund);
  w.einbettung=String(vlies===100 ? harz : 0);
}

export function vliesFeld(p:Bahn,vlies:number) {
  const u=p.x/breite(vlies)+.5;
  if(u<0 || u>=1 || p.y<0 || p.y>4.8)return -1;
  return Math.floor(u*3)+(p.y<2.2?0:3);
}

export function rollen(maske:number, von:Bahn, bis:Bahn, vlies:number) {
  const dx=bis.x-von.x,dy=bis.y-von.y;
  const n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/.06));
  for(let i=0;i<=n;i++){
    const f=vliesFeld({x:von.x+dx*i/n,y:von.y+dy*i/n},vlies);
    if(f>=0)maske|=1<<f;
  }
  return maske;
}
