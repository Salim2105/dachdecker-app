import { describe, expect, it } from "vitest";
import { anrissX, teilstrich, abweichung } from "../lf07Anriss";
import { PLAENE, REGENWERKSTATT } from "../lf07Missionen";
import { werkstueckFuer } from "../lf07Werkstueck";
import { spielGeometrie } from "../lernspieleGeometrie";
import { spielMusterAntwort, spielAntwortVollstaendig, bewerteSpielAntwort } from "../lernspieleLogik";
import { aendereSpielAntwort, letzterSchrittZurueck, neuerLernspielStand, parseLernspielStand, setzeSpielAuftrag } from "../lernspieleStand";
import { bauzustand } from "../lf07Montage";

const id = "lf07-regen-6";
const eingabe = (wert: string) => ({ typ: "wert", feld: "stutzen", wert }) as const;
function aufbau(plan: 0|1|2) {
  const s = neuerLernspielStand(REGENWERKSTATT, plan);
  for (const a of s.definition.auftraege) {
    if (a.id !== id) s.antworten[a.id] = spielMusterAntwort(a.varianten[plan]);
  }
  return setzeSpielAuftrag(s, 5);
}

describe("Anriss an der Dachrinne", () => {
  it("misst von der rechten Kante und übernimmt keine gesperrten Ränder", () => {
    expect([0,9,10,15,20,30,50,51,60,10.2,NaN].map(anrissX)).toEqual([null,null,2,1.5,1,0,-2,null,null,null,null]);
    expect(abweichung(.5,1)).toContain("50 cm links");
    expect(abweichung(2,1)).toContain("100 cm rechts");
    expect(abweichung(1,1)).toBeNull();
  });
  it("trifft Teilstriche in beiden Blickrichtungen und bei ungleichen Abständen", () => {
    for (const vorzeichen of [-1,1]) {
      const punkte = Array.from({length:61},(_,dm) => ({dm,x:150+vorzeichen*dm*(1+dm/10),y:300-dm*2}));
      for (const p of punkte) expect(teilstrich(punkte,{x:p.x+.1,y:p.y-.1})).toBe(p.dm);
    }
  });
  it("unterscheidet eine unmarkierte Rinne von einer angezeichneten Mitte", () => {
    const s = aufbau(0);
    const v = s.definition.auftraege[5].varianten[0];
    const a = s.antworten[id];
    expect(a.werte.stutzen).toBe("");
    expect(spielGeometrie(v,a).darstellbar).toBe(true);
    expect(spielAntwortVollstaendig(v,a)).toBe(false);
    expect(werkstueckFuer(s)!.aufbau.montage?.achseOffen).toBe(true);
    expect(werkstueckFuer(s)!.pruefung.fehler).toContain("Stutzenachse");
    const mitte = aendereSpielAntwort(s,eingabe("0"));
    expect(werkstueckFuer(mitte)!.aufbau.montage?.achseOffen).toBe(false);
    expect(werkstueckFuer(letzterSchrittZurueck(mitte))!.aufbau.montage?.achseOffen).toBe(true);
    expect(spielGeometrie(v,aendereSpielAntwort(mitte,eingabe("2,1")).antworten[id]).darstellbar).toBe(false);
  });
  it.each([0,1,2] as const)("prüft die 41 möglichen Markierungen bis zur Regenprobe, Plan %d", plan => {
    const s = aufbau(plan);
    const v = s.definition.auftraege[5].varianten[plan];
    const alt = spielMusterAntwort(v);
    s.antworten[id] = alt;
    for (let dm = 10; dm <= 50; dm++) {
      const x = anrissX(dm)!;
      const passt = x === PLAENE[plan].achse;
      const anriss = aendereSpielAntwort(s,eingabe(String(x).replace(".",",")));
      expect(bauzustand(werkstueckFuer(anriss)!.aufbau).stutzen).toBe(passt);
      if (!passt) expect(anriss.antworten[id].werte.schnitt).toBe("0");
      const offen = aendereSpielAntwort(anriss, {typ:"wert",feld:"schnitt",wert:"3"});
      const montiert = aendereSpielAntwort(offen,{ typ:"wert",feld:"ansetzen",wert:"1" });
      expect(bewerteSpielAntwort(v,montiert.antworten[id]).richtig).toBe(passt);
      const test = werkstueckFuer(setzeSpielAuftrag(montiert,7))!;
      expect(test.aufbau.stutzen).toBe(x);
      expect(test.fehler).toEqual(passt ? [] : [5]);
      expect(test.pruefung.fehler === null).toBe(passt);
      if (!passt) {
        expect(test.pruefung.punkte.at(-1)?.[0]).toBe(x);
        expect(test.pruefung.fehler).toContain(x < PLAENE[plan].achse ? "links" : "rechts");
      }
    }
  });
  it("stellt beim Rückgängigmachen der Maßänderung den alten Sitz wieder her", () => {
    const s = aufbau(0);
    s.antworten[id] = spielMusterAntwort(s.definition.auftraege[5].varianten[0]);
    const neu = aendereSpielAntwort(s,eingabe("0,5"));
    const gelesen = parseLernspielStand(JSON.stringify(neu))!;
    expect(gelesen.antworten[id].werte.ansetzen).toBe("0");
    expect(letzterSchrittZurueck(gelesen).antworten[id]).toEqual(s.antworten[id]);
  });
});
