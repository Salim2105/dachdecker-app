import { beforeEach, describe, expect, it } from "vitest";
import { LERNSPIELE, ARCHIV_SPIELE, lernspieleFuer } from "@/lib/lernspieleInhalte";
import { getLernfelder } from "@/lib/lernfelder";
import { getCurriculum } from "@/lib/curriculum";
import { bewerteSpielAntwort, neueSpielAntwort, spielAktion, spielMusterAntwort, validSpielAntwort, validSpielDefinition } from "@/lib/lernspieleLogik";
import { neuerLernspielStand, naechsterSpielAuftrag, parseLernspielStand, pruefeSpielAuftrag, speichereLernspielStand, ladeLernspielStand } from "@/lib/lernspieleStand";
import { appStorage } from "@/lib/lernSpeicher";
import { letzterLernschritt } from "@/lib/lernFortsetzung";
import { istLernRoute } from "@/lib/lernHinweise";
import { spielAblaufZeit } from "@/lib/lernspieleAblauf";
const spiele=ARCHIV_SPIELE;
beforeEach(()=>appStorage.clear());
describe("Werkbankspiele für alle beruflichen Lernfelder",()=>{
 it("hat direkte Einstiege für alle 18 Lernfelder und keine leeren Spielkarten",()=>{
  expect(LERNSPIELE).toHaveLength(22); expect(spiele).toHaveLength(17);
  for(const lf of getLernfelder().filter(l=>l.id.startsWith("lf"))) expect(lernspieleFuer(lf.id).length).toBeGreaterThan(0);
 });
 it.each(spiele)("$id hat echte Lernzielverweise, lösbare Aufträge und speichert alle drei",spiel=>{
  expect(validSpielDefinition(spiel)).toBe(true);
  const ziele=new Set(getCurriculum(spiel.lfId)!.kapitel.flatMap(k=>k.einheiten.map(e=>e.id)));
  expect(spiel.einheitIds.every(id=>ziele.has(id))).toBe(true);
  for(const variante of [0,1] as const){
   let stand=neuerLernspielStand(spiel,variante);
   for(const auftrag of spiel.auftraege){
    const v=auftrag.varianten[variante];if(v.art!=="werkbank")throw Error("Werkbank erwartet");
    const start=neueSpielAntwort(v);expect(bewerteSpielAntwort(v,start).richtig).toBe(false);
    stand.antworten[auftrag.id]=spielMusterAntwort(v);stand=pruefeSpielAuftrag(stand);
    expect(stand.abgaben[auftrag.id][0].ergebnis.richtig).toBe(true);
    expect(pruefeSpielAuftrag(stand)).toEqual(stand);
    stand=naechsterSpielAuftrag(stand);expect(parseLernspielStand(JSON.stringify(stand))).toEqual(stand);
   }
   expect(stand.abgeschlossenAm).not.toBeNull();
  }
 });
 it("verschiebt ein Teil zwischen Plätzen statt es zu vervielfältigen; Freiräumen bleibt ein Entwurf",()=>{
  const v=spiele[0].auftraege[0].varianten[0];if(v.art!=="werkbank")throw Error();
  let r=neueSpielAntwort(v);const [a,b]=v.plaetze,teil=v.teile[0];
  r=spielAktion(v,r,{typ:"platzieren",objektId:a.id,zielId:teil.id});
  r=spielAktion(v,r,{typ:"platzieren",objektId:b.id,zielId:teil.id});
  expect(r.platzierung).toEqual({[b.id]:teil.id});
  r=spielAktion(v,r,{typ:"platzieren",objektId:b.id,zielId:""});expect(r.platzierung).toEqual({});
  expect(validSpielAntwort(v,r)).toBe(true);
  expect(spielAktion(v,r,{typ:"platzieren",objektId:"constructor",zielId:teil.id})).toEqual(r);
 });
 it("führt von Weiterlernen in das richtige Lernfeld zurück",()=>{
  const spiel=spiele.at(-1)!,s=neuerLernspielStand(spiel);speichereLernspielStand(s);
  const route=`/lernen/${spiel.lfId}/spiele#${spiel.id}`;
  expect(istLernRoute(route)).toBe(true);expect(letzterLernschritt(route)?.href).toBe(route);
  expect(ladeLernspielStand(spiel.id)?.definition.id).toBe(spiel.id);
 });
 it("lehnt beschädigte Werkbankdefinitionen statt falscher scheinbarer Ergebnisse ab",()=>{
  const s=structuredClone(spiele[0]);const v=s.auftraege[0].varianten[0];if(v.art!=="werkbank")throw Error();
  v.loesung[v.plaetze[0].id]="unbekannt";expect(validSpielDefinition(s)).toBe(false);
 });
});
describe("sichtbarer Ablauf statt einmaligem Startsignal",()=>{
 it("läuft bei 30 und 60 Bildern pro Sekunde gleich lang, wiederholt ab null und berücksichtigt reduzierten Modus",()=>{
  for(const fps of [30,60]){let p=0;for(let frame=0;frame<fps*7;frame++)p=spielAblaufZeit(p,1/fps,false);expect(p).toBeCloseTo(1,8);}
  expect(spielAblaufZeit(0,.05,false)).toBeGreaterThan(0);
  expect(spielAblaufZeit(.9,99,false)).toBeLessThan(1); // no jump after hidden tab
  expect(spielAblaufZeit(.2,.016,true)).toBeGreaterThan(.2);
  expect(spielAblaufZeit(.2,.016,true)).toBeLessThan(.21);
  expect(spielAblaufZeit(.2,NaN,false)).toBe(.2);
 });
});

describe("angehaltenes Fahrzeug bedeutet erkennbare Blockade",()=>{
 it("unterscheidet freie Wege und bewusst falsch belegte Ziele",async()=>{
  const {spielVerkehr}=await import("@/lib/lernspieleGeometrie");
  const v=LERNSPIELE[0].auftraege[0].varianten[0];if(v.art!=="baustelle")throw Error();
  const r=spielMusterAntwort(v);expect(spielVerkehr(v,r)).toMatchObject({fahrspurFrei:true,personenwegFrei:true});
  r.platzierung[v.objekte[0].id]="c";r.platzierung[v.objekte[1].id]="b";
  expect(spielVerkehr(v,r)).toMatchObject({fahrspurFrei:false,personenwegFrei:false});
 });
});
