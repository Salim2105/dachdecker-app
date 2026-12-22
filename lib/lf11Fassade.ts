import { dezimal } from "./lernspieleLogik";
import type { LernspielStand } from "./lernspieleTypen";

export type Fassadenplan = {
  konsolen: number; spalt: number | null; soll: number;
  kanal: boolean; unten: boolean; oben: boolean;
};

export function fassadenplan(s:LernspielStand):Fassadenplan {
  const [a,b,c]=s.definition.auftraege;
  const w=s.antworten[b.id].werte, o=s.antworten[c.id].werte;
  const v=b.varianten[s.variante];
  return {
    konsolen:Number(s.antworten[a.id].werte.anker), spalt:dezimal(w.luftspalt),
    soll:v.art==="praxis" ? v.felder.find(f=>f.id==="luftspalt")?.zielVon ?? 0 : 0,
    kanal:w.kanalfrei==="1", unten:o.unten==="1", oben:o.oben==="1",
  };
}

export function luftprobe(plan:Fassadenplan) {
  const {spalt,kanal,unten,oben,konsolen}=plan;
  const fehlt=[1,2,3,4].filter(i=>!(konsolen & (1<<(i-1))));
  const gueltig=spalt!==null && spalt>=0 && spalt<=60;
  const frei=gueltig && spalt>0 && kanal;
  // Ein abweichendes positives Maß kann einen Luftweg ermöglichen.
  // Es erfüllt damit noch nicht die Maßvorgabe des jeweiligen Plans.
  return {fehlt,gueltig,querschnitt:frei?spalt:0, durchgang:frei && unten && oben,
    masshaltig:gueltig && Math.abs(spalt-plan.soll)<=1e-8};
}

export function fassadeUebernehmen(s:LernspielStand) {
  if(s.definition.id!=="lf11-praxis" || s.definition.version!==4)return;
  const [,b,c]=s.definition.auftraege, plan=fassadenplan(s);
  s.antworten[b.id].werte.konsolen=String(plan.konsolen);
  const w=s.antworten[c.id].werte;
  w.konsolen=String(plan.konsolen);
  w.durchlass=String(luftprobe(plan).querschnitt);
}

// Seitenschnitt mit 80 mm Dämmung auf zwei Modelleinheiten.
export const DAEMMKANTE=.05;
export const bekleidung=(mm:number)=>DAEMMKANTE+mm/40;
export const raster=(x:number)=>Math.max(0,Math.min(60,5*Math.round((x-DAEMMKANTE)*8)));
