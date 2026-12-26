import { MathUtils, Spherical, Vector3 } from "three";
import { brettlaenge, holzPosition } from "@/lib/lf05Holz";
import { spielGeometrie } from "@/lib/lernspieleGeometrie";
import type { SpielAntwort, SpielPosition, SpielVariante } from "@/lib/lernspieleTypen";

export type Kamerastand = { auge: SpielPosition; ziel: SpielPosition };
export type Ansicht = "perspektive" | "plan" | "traufseite" | "seite" | "nah";
export type SpielKamera = Ansicht | "zurueck" | "naeher" | "weiter"
  | "links" | "rechts" | "hoeher" | "tiefer"
  | "schiebeLinks" | "schiebeRechts" | "schiebeHoch" | "schiebeRunter";

const { clamp } = MathUtils;
export const POL_MIN = .015;
export const POL_MAX = Math.PI * .49;
const v = (position: SpielPosition) => new Vector3(...position);
const punkt = (vektor: Vector3): SpielPosition => [vektor.x, vektor.y, vektor.z];
const offset = (stand: Kamerastand) => v(stand.auge).sub(v(stand.ziel));

export function kameraRahmen(variante: SpielVariante, antwort: SpielAntwort, aspekt: number) {
  const geo = spielGeometrie(variante, antwort);
  const { minX, maxX, minZ, maxZ } = geo.grenzen;
  const { art } = variante;
  const rinne = variante.art === "praxis" && variante.modell === "lf07";
  const detail = variante.art==="praxis" && ["lf13a","lf13b","lf14","lf15","lf16","lf17"].includes(variante.modell) ? variante.modell:null;
  const blech = variante.art==="praxis" && variante.modell==="lf12";
  const fassade = variante.art==="praxis" && variante.modell==="lf11";
  const abdichtung = variante.art==="praxis" && variante.modell==="lf10";
  const schiefer = variante.art === "praxis" && variante.modell === "lf09";
  const daemmung = variante.art === "praxis" && variante.modell === "lf08";
  const dachSchnitt = daemmung && variante.station===2;
  const messung = variante.art === "praxis" && variante.modell === "lf06" && variante.station === 2;
  const putz = variante.art === "praxis" && variante.modell === "lf06" && variante.station < 2;
  const holz = variante.art === "praxis" && variante.modell === "lf05";
  const saegetisch = holz && variante.station===1 && "schnittmass" in antwort.werte;
  const schnittX = saegetisch && Number(antwort.werte.schnittmass)>0 ?
    holzPosition(brettlaenge(variante),Number(antwort.werte.schnittmass)) : 0;
  const beton = variante.art === "praxis" && variante.modell === "lf04";
  const mauer = variante.art === "praxis" && variante.modell === "lf03";
  const lager = mauer && variante.station === 1;
  const [x, z] = geo.mittelpunkt;
  const mitte: SpielPosition = [daemmung ? (dachSchnitt ? .15 : .34) : lager ? .86 : messung ? 1.8 : putz ? .35 : x, detail ? (detail==="lf15"||detail==="lf16"?2.19:detail==="lf13b"&&variante.art==="praxis"&&variante.station===0?.34:1.45) : fassade ? 2.82 : schiefer ? 2.44 : daemmung ? 2.45 : putz || messung ? 2 : mauer && !lager ? 1.8 : rinne ? 1.6 : art === "kran" ? 3 : art === "werkbank" ? 0 : 1, z];
  const tangens = Math.tan(MathUtils.degToRad(39 / 2));
  const breite = tangens * Math.max(.18, aspekt);
  const praxis = art === "praxis";
  // Die Reinigungsgriffe vor der Rinne brauchen auch im Querformat Platz.
  const detailHoehe = detail === "lf16" || detail === "lf17" ? 3.88 : 3.47;
  const abstand = detail ? Math.max(4.29/breite, detailHoehe/tangens)+1.55 : blech ? Math.max(4.94 / breite,2.7 / tangens)+1.08 : fassade ? Math.max(3.84 / breite,3.38 / tangens)+1.08 : abdichtung ? Math.max(4.05 / breite,2.77 / tangens)+1.15 : schiefer ? Math.max(3.77 / breite, 3.12 / tangens)+.85 : daemmung ? Math.max(3.83 / breite, 3.14 / tangens)+1.2 : messung ? Math.max(2.6 / breite,2.56 / tangens)+1.85 : putz ? Math.max(3.59 / breite, 2.67 / tangens) + 1.03 : holz ? Math.max(4.62 / breite, 3.13 / tangens) + .75 : beton ? Math.max(4.4 / breite, 3.65 / tangens) + 1 : lager ? Math.max(4.05 / breite, 2.85 / tangens) + .8 : praxis
    ? Math.max(5.5 / breite, 4.25 / tangens) + 1
    : Math.hypot((maxX - minX) / 2, (maxZ - minZ) / 2, art === "kran" ? 5 : 3)
      / Math.sin(Math.atan(Math.min(breite, tangens))) * 1.08;
  return {
    mitte, rinne, detail, haken:detail==="lf16" && variante.art==="praxis" && variante.station===0, blech, fassade, abdichtung, lager, holz, putz, messung, schiefer, daemmung, dachSchnitt, saegetisch, schnittX, verdichten: beton && variante.station===1, abstand,
    vorne: mauer || beton ? Math.max(4.15 / breite, 2.7 / tangens) + .65 : rinne ? Math.max(4.1 / breite, 2.9 / tangens) + 1 : abstand,
    minimum: praxis ? 2 : 3, maximum: Math.min(2900, abstand * 2.5),
    untergrenze: new Vector3(minX, 0, minZ),
    obergrenze: new Vector3(maxX, art === "kran" ? 10 : 5, maxZ),
  };
}
export type Rahmen = ReturnType<typeof kameraRahmen>;

function blick(ziel: SpielPosition, richtung: Vector3, abstand: number): Kamerastand {
  return { auge: punkt(richtung.setLength(abstand).add(v(ziel))), ziel };
}

// Eingaben aus älteren Ständen dürfen die Kamera weder in die Geometrie noch aus dem Modell tragen.
export function kameraPruefen(stand: Kamerastand, rahmen: Rahmen): Kamerastand {
  const ziel = v(stand.ziel).clamp(rahmen.untergrenze, rahmen.obergrenze);
  const kugel = new Spherical().setFromVector3(offset(stand));
  if (![...ziel.toArray(), kugel.radius, kugel.phi, kugel.theta].every(Number.isFinite) || kugel.radius < .001)
    return grundansicht(rahmen);
  kugel.phi = clamp(kugel.phi, POL_MIN, POL_MAX);
  kugel.radius = clamp(kugel.radius, rahmen.minimum, rahmen.maximum);
  return { auge: punkt(new Vector3().setFromSpherical(kugel).add(ziel)), ziel: punkt(ziel) };
}

export function grundansicht(r: Rahmen) {
  return blick(r.mitte, r.detail ? (r.detail==="lf15" ? new Vector3(.52,.46,1) : r.haken ? new Vector3(.13,1.95,1) : r.detail==="lf16" ? new Vector3(.55,.95,1) : new Vector3(.055,1.78,1)) : r.blech ? new Vector3(.075,1.12,1) : r.fassade ? new Vector3(.14,.11,1) : r.abdichtung ? new Vector3(.045,.87,1) : r.schiefer ? new Vector3(0,Math.sin(.56),Math.cos(.56)) : r.dachSchnitt ? new Vector3(.94,.21,1) : r.daemmung ? new Vector3(.06,.05,1) : r.messung ? new Vector3(1,.17,.48) : r.putz ? new Vector3(.075,.085,1) : r.saegetisch ? new Vector3(-.84,.93,1) : r.holz ? new Vector3(.18,1,1.04) : r.verdichten ? new Vector3(.06,1,.48) : r.lager ? new Vector3(.04,1,.32) : r.rinne ? new Vector3(.4, .65, 1.15) : new Vector3(.75, .9, 1.15), r.abstand);
}

export function neueKamera(befehl: SpielKamera, jetzt: Kamerastand, r: Rahmen,
  vorher?: Kamerastand, fokus?: SpielPosition): Kamerastand {
  if (befehl === "zurueck") return vorher ?? grundansicht(r);
  if (befehl === "perspektive") return grundansicht(r);
  if (befehl === "plan") return blick(r.mitte, new Vector3(0, 1, .016), r.abstand);
  if (befehl === "traufseite") return blick(r.mitte, new Vector3(0, .14, 1), r.vorne);
  if (befehl === "seite") return blick(r.mitte, new Vector3(1, .12, 0), r.vorne);
  if (befehl === "nah") {
    if (r.saegetisch) return blick([r.schnittX,1.44,.15], new Vector3(-1,.55,.42),r.abstand*.45);
    const richtung = r.rinne ? new Vector3(.2, .28, 1) : offset(jetzt);
    return blick(fokus ?? jetzt.ziel, richtung, Math.max(r.minimum, r.abstand * (fokus ? .32 : .64)));
  }
  const ziel = v(jetzt.ziel);
  const kugel = new Spherical().setFromVector3(offset(jetzt));
  const schritt = Math.PI / 12;
  switch (befehl) {
    case "naeher": kugel.radius /= 1.22; break;
    case "weiter": kugel.radius *= 1.22; break;
    case "links": kugel.theta -= schritt; break;
    case "rechts": kugel.theta += schritt; break;
    case "hoeher": kugel.phi -= schritt; break;
    case "tiefer": kugel.phi += schritt; break;
    default: {
      const rechts = new Vector3(Math.cos(kugel.theta), 0, -Math.sin(kugel.theta));
      const oben = offset(jetzt).normalize().cross(rechts);
      const weg = kugel.radius * .08;
      if (befehl === "schiebeLinks" || befehl === "schiebeRechts")
        ziel.addScaledVector(rechts, befehl === "schiebeLinks" ? -weg : weg);
      else ziel.addScaledVector(oben, befehl === "schiebeHoch" ? weg : -weg);
    }
  }
  kugel.phi = clamp(kugel.phi, POL_MIN, POL_MAX);
  return { auge: punkt(new Vector3().setFromSpherical(kugel).add(ziel)), ziel: punkt(ziel) };
}

/** Umlauf statt gerader Kamerafahrt durch das Werkstück. Immer den kürzeren Bogen wählen. */
export function kamerafahrt(von: Kamerastand, zu: Kamerastand, anteil: number): Kamerastand {
  if (anteil <= 0) return von;
  if (anteil >= 1) return zu;
  const t = MathUtils.smoothstep(anteil, 0, 1);
  const start = new Spherical().setFromVector3(offset(von));
  const ende = new Spherical().setFromVector3(offset(zu));
  const winkel = ende.theta - start.theta;
  const ziel = v(von.ziel).lerp(v(zu.ziel), t);
  const bogen = new Spherical(
    MathUtils.lerp(start.radius, ende.radius, t),
    MathUtils.lerp(start.phi, ende.phi, t),
    start.theta + t * Math.atan2(Math.sin(winkel), Math.cos(winkel)),
  );
  return { auge: punkt(new Vector3().setFromSpherical(bogen).add(ziel)), ziel: punkt(ziel) };
}
