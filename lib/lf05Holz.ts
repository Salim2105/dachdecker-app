import type { PraxisVariante, SpielAntwort } from "./lernspieleTypen";

// Alle Schnittmaße in Millimetern. Das linke Teil soll das Planmaß behalten.
export const FUGE_MM = 3;
export const HOLZ_MASSSTAB = .0085;

export function holzPosition(laenge: number, mass: number) {
  return (mass - laenge/2) * HOLZ_MASSSTAB;
}
export const PLANKEN = { a: 800, b: 860 } as const;

export function brettlaenge(v: PraxisVariante) {
  return v.id.endsWith("-b") ? PLANKEN.b : PLANKEN.a;
}

export function anrissMm(cm: string | undefined, laenge: number) {
  if (!cm || !/^\d+(?:[.,]\d0*)?$/.test(cm.trim())) return null;
  const mm = Math.round(Number(cm.replace(",", ".")) * 10);
  return mm >= 150 && mm <= laenge - 50 ? mm : null;
}

export function schnitt(laenge: number, marke: number, seite: number) {
  if (!Number.isInteger(marke) || marke < 150 || marke > laenge - 50 ||
      (seite !== 1 && seite !== 2)) return null;
  const links = marke - (seite === 1 ? FUGE_MM : 0);
  return { links, rest: laenge - links - FUGE_MM, mitte: links + FUGE_MM / 2 };
}

export function holzAktion(v: PraxisVariante, alt: SpielAntwort, neu: SpielAntwort,
  feld: string, anriss: string | undefined) {
  const w = neu.werte;
  if (feld === "schnittmass") {
    const mm = anrissMm(anriss, brettlaenge(v));
    if (mm === null) return alt;
    // Ein neu übernommenes Brett erhält keine Schnittspuren des Vorgängers.
    w.schnittmass = String(mm);
    w.saege = w.gespannt = w.schnittseite = "0";
  }
  if (feld === "saege" && w.saege === "0") {
    w.gespannt = w.schnittseite = "0";
  }
  if (feld === "saege" && w.saege !== "0") {
    if (w.gespannt !== "1" || !schnitt(brettlaenge(v), Number(w.schnittmass), Number(w.schnittseite)) ||
        Number(w.saege) !== Number(alt.werte.saege) + 25 || Number(w.saege) > 100) return alt;
  }
  if (feld === "schnittseite" && Number(w.saege) > 0) return alt;
  return neu;
}

// Ein Hub läuft vor und zurück. Nach dem letzten Hub hebt das Blatt aus.
export function saegeweg(huebe: number) {
  const h = Math.min(4, Math.max(0, huebe));
  const ausheben = Math.min(1, Math.max(0, (h - 3.8) / .2));
  return {
    tiefe: Math.min(h / 3.8, 1),
    hub: Math.sin(Math.PI * h) ** 2,
    ausheben,
  };
}
