import { LEISTUNGEN, schulplan } from "./lf07Missionen";
import { rinnenSituation, rinnenWasserweg, type RinnenSituation } from "./lernspieleRinne";
import type { LernspielStand } from "./lernspieleTypen";

export const stellen = ["Aufmaß", "Zufluss", "Halter", "Gefälle", "Rinne", "Stutzen", "Fallrohr"];

/** Auch nicht abgeschickte Änderungen gehören zum aktuellen Werkstück. Kein
 * zweites Modell speichern, das nach Rückgängig oder Import veralten kann. */
export function werkstueckFuer(s: LernspielStand, stoerung = false) {
  const i = s.auftragIndex;
  const a = s.definition.auftraege;
  const v = a[i].varianten[s.variante];
  if (s.definition.id !== "lf07-regen" || v.art !== "praxis") return null;
  const plan = schulplan(v);
  if (!plan) return null;
  const referenz = !!s.arbeitsplatz?.referenz.includes(a[i].id);
  const fehlend = new Set<number>();
  const wert = (index: number, feld: string, standard: number) => {
    if (index > i || (index < i && referenz)) return standard;
    const variante = a[index].varianten[s.variante];
    const f = variante.art === "praxis" && variante.felder.find(x => x.id === feld);
    if (!f) return standard;
    const raw = s.antworten[a[index].id].werte[feld]?.trim();
    const zahl = Number(raw?.replace(",", "."));
    if (!raw || !Number.isFinite(zahl) || zahl < f.min || zahl > f.max) {
      fehlend.add(index);
      return f.start;
    }
    return zahl;
  };
  const flaeche = wert(0,"flaeche",plan.tiefe*6);
  const tiefe = wert(0,"tiefe",plan.tiefe);
  const band = wert(0,"band",2);
  const soll = 6 * plan.tiefe * plan.regen / 10000;
  const zufluss = wert(1,"zufluss",soll);
  const leistung = wert(1,"leistung",LEISTUNGEN.findIndex(n=>n>=soll)+1);
  const material = wert(2,"material",3);
  const halterachse = wert(2,"halterachse",plan.halter);
  const lage = wert(2,"lage",2);
  const einlegen = wert(4,"einlegen",12);
  const stutzen = wert(5,"stutzen",plan.achse);
  const verbinden = wert(6,"verbinden",2);
  const eingebaut = i === 7 && stoerung;
  const probe = rinnenSituation(v, s.antworten[a[i].id]);
  const aufbau: RinnenSituation = {
    ...probe, band, flaeche, tiefe, zufluss, material, halterachse, lage, stutzen,
    halter: material === 3 && lage === 2 && Math.abs(halterachse-plan.halter)<1e-8,
    gefaelle: wert(3,"gefaelle",plan.fall),
    winkel: wert(4,"winkel",0), sitz: einlegen === 12,
    rinne: einlegen === 12 || einlegen === 1,
    auslauf: wert(5,"ausrichtung",2) === 2,
    lot: wert(6,"lot",0), rohr: wert(6,"rohr",plan.rohr),
    verbunden: verbinden === 2, laub: 0,
    ueberlast: i >= 1 && (LEISTUNGEN[leistung-1] ?? 0) < soll,
  };
  // Der zusätzliche Störfall verändert nie die tatsächliche Montage.
  if (eingebaut) {
    if (plan.fehler === 1 && probe.gefaelle < 0) aufbau.gefaelle = probe.gefaelle;
    if (plan.fehler === 2 && !probe.verbunden) aufbau.verbunden = false;
    if (plan.fehler === 3) aufbau.laub = probe.laub;
  }
  const fehler = [
    band !== 2 || tiefe !== plan.tiefe || flaeche !== plan.tiefe*6,
    Math.abs(zufluss-soll)>1e-8 || aufbau.ueberlast,
    !aufbau.halter, aufbau.gefaelle !== plan.fall, !aufbau.sitz || !!aufbau.winkel,
    Math.abs(stutzen-plan.achse)>1e-8 || !aufbau.auslauf,
    !aufbau.verbunden || aufbau.rohr !== plan.rohr || !!aufbau.lot,
  ].flatMap((f,n)=>n<i && (f || fehlend.has(n)) ? [n] : []);
  return { aufbau, referenz, fehler, leistung: LEISTUNGEN[leistung-1], plan,
    pruefung: rinnenWasserweg(aufbau), ungueltig: [...fehlend] };
}
