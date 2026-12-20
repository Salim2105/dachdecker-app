import type { spielVerkehr } from "./lernspieleGeometrie";

export type Vorrang = "lieferung" | "person";
type Wege = ReturnType<typeof spielVerkehr>;

// Der Lieferwagen ist im Modell 0,7-fach skaliert. An der Haltelinie
// bleibt die Front vor dem bei z=5,9 beginnenden Fußweg.
export const HALTELINIE = 5.55;
export const WAGEN_START = -6.8;
export const WAGEN_ZIEL = HALTELINIE - 1.56 * .7;
export const PERSON_START = -9.45;

// Kurze Beschleunigung, gleichmäßige Fahrt und Abbremsen bis zum Ziel.
function weg(t: number) {
  const x = Math.max(0, Math.min(1, t));
  const rampe = .18;
  if (x < rampe) return x*x/(2*rampe*(1-rampe));
  if (x > 1-rampe) return 1-(1-x)**2/(2*rampe*(1-rampe));
  return (x-rampe/2)/(1-rampe);
}

export function verkehrsstand(wege: Wege, zeit: number, zuerst: Vorrang = "lieferung") {
  const wagen = weg(2*zeit-(zuerst==="person"?1:0));
  const person = weg(2*zeit-(zuerst==="lieferung"?1:0));
  const fahrziel = Math.min(wege.roadEnd,WAGEN_ZIEL);
  return {
    z: WAGEN_START + (fahrziel-WAGEN_START)*wagen,
    x: PERSON_START + (wege.walkEnd-PERSON_START)*person,
    wagen, person,
  };
}
