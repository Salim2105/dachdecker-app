import { describe,it,expect } from "vitest";
import { werkstueckFuer } from "../lf07Werkstueck";
import { REGENWERKSTATT } from "../lf07Missionen";
import { spielMusterAntwort } from "../lernspieleLogik";
import { neuerLernspielStand, wechsleAufbau, merkeKamera, aendereSpielAntwort, pruefeSpielAuftrag,
  letzterSchrittZurueck, parseLernspielStand, setzeSpielAuftrag } from "../lernspieleStand";
import { rinnenGeometrie } from "../lernspieleRinne";
import { kamerafahrt } from "@/components/lernspiele/SpielKamera";

function fall(plan:0|1|2) {
  const s=neuerLernspielStand(REGENWERKSTATT,plan);
  for(const a of s.definition.auftraege) s.antworten[a.id]=spielMusterAntwort(a.varianten[plan]);
  return setzeSpielAuftrag(s,7);
}
describe("Werkstück im aktuellen Bauplan",()=>{
  it.each([0,1,2] as const)("übernimmt Plan %d, trennt Referenz und protokolliert Hilfe", plan=>{
    let s=fall(plan);
    expect(werkstueckFuer(s)?.fehler).toEqual([]);
    const teil=s.antworten["lf07-regen-6"];
    teil.werte.stutzen="0";
    s.antworten["lf07-regen-7"].werte.rohr="1";
    const alt=structuredClone(s.antworten);
    expect(werkstueckFuer(s)?.fehler).toEqual([5,6]);
    expect(werkstueckFuer(s)?.pruefung.fehler).toContain("Stutzen");
    s=wechsleAufbau(s,true);
    expect(werkstueckFuer(s)?.pruefung.fehler).toBeNull();
    expect(s.antworten).toEqual(alt);
    s=wechsleAufbau(parseLernspielStand(JSON.stringify(s))!,false);
    expect(werkstueckFuer(s)?.fehler).toEqual([5,6]);
    const neu=pruefeSpielAuftrag(s);
    expect(neu.abgaben["lf07-regen-8"][0].hilfen).toContain("referenzaufbau");
    expect(neu.abgaben["lf07-regen-8"][0].ergebnis.richtig).toBe(true);
    expect(werkstueckFuer(neu)?.aufbau.rohr).toBe(1);
    expect(rinnenGeometrie(werkstueckFuer(neu)!.aufbau).ende[1]).toBeGreaterThan(0);
  });
  it.each([0,1,2] as const)("unterscheidet Anlage und eingebauten Störfall in Plan %d",plan=>{
    const s=fall(plan);
    s.antworten["lf07-regen-8"].werte.reparatur="0";
    expect(werkstueckFuer(s,false)?.pruefung.fehler).toBeNull();
    expect(werkstueckFuer(s,true)?.pruefung.fehler).toContain(["Gefälle","Rohrweg","behindert"][plan]);
    s.antworten["lf07-regen-4"].werte.gefaelle="-6";
    s.antworten["lf07-regen-6"].werte.stutzen="0";
    expect(werkstueckFuer(s)?.pruefung.fehler).toContain("Gefälle");
  });
  it("lässt alte Stände unverändert und hält Kamera und Rückgängig je Auftrag getrennt",()=>{
    const alt=fall(0);
    expect(alt.arbeitsplatz).toBeUndefined();
    const kamera={auge:[2,3,7],ziel:[0,1,2]} as const;
    let neu=merkeKamera(setzeSpielAuftrag(alt,5),{auge:[...kamera.auge],ziel:[...kamera.ziel]});
    neu=aendereSpielAntwort(neu,{typ:"wert",feld:"stutzen",wert:"1,"});
    const geladen=parseLernspielStand(JSON.stringify(neu))!;
    expect(geladen.arbeitsplatz?.kameras["lf07-regen-6"]).toEqual(kamera);
    expect(letzterSchrittZurueck(geladen).antworten).toEqual(alt.antworten);
    expect(alt.arbeitsplatz).toBeUndefined();
    expect(parseLernspielStand(JSON.stringify({...neu,arbeitsplatz:{...neu.arbeitsplatz,version:2}}))).toBeNull();
    expect(parseLernspielStand(JSON.stringify({...neu,arbeitsplatz:{...neu.arbeitsplatz,kameras:{fremd:kamera}}}))).toBeNull();
  });
  it("addiert schnelle Drehungen unabhängig vom letzten Kamerabild",()=>{
    let s=setzeSpielAuftrag(neuerLernspielStand(REGENWERKSTATT,0),4);
    const links={typ:"rinneDrehen",schritt:-45} as const;
    s=aendereSpielAntwort(aendereSpielAntwort(s,links),links);
    expect(s.antworten["lf07-regen-5"].werte.winkel).toBe("0");
    expect(letzterSchrittZurueck(s).antworten["lf07-regen-5"].werte.winkel).toBe("45");
  });
  it("setzt ein gelöstes Profil nach dem Zurückdrehen nicht von selbst wieder ein",()=>{
    let s=setzeSpielAuftrag(fall(0),4);
    s=aendereSpielAntwort(s,{typ:"rinneDrehen",schritt:45});
    s=aendereSpielAntwort(s,{typ:"wert",feld:"winkel",wert:"0"});
    expect(werkstueckFuer(s)?.aufbau.rinne).toBe(false);
    expect(werkstueckFuer(s)?.aufbau.sitz).toBe(false);
  });
  it("führt den Blick im Bogen um das Modell",()=>{
    const punkt=kamerafahrt({auge:[0,1,6],ziel:[0,1,0]},{auge:[0,1,-6],ziel:[0,1,0]},.5);
    expect(Math.abs(punkt.auge[0])).toBeCloseTo(6);
  });
});
