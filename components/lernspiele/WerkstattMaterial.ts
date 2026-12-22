import {
  DataTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  RepeatWrapping,
  RGBAFormat,
  Shape,
} from "three";

// Die 3D-Szenen teilen die Muster. Keine Bilddateien, Canvas-APIs oder
// zufällige Neuberechnung beim Verschieben von Bauteilen.
function muster(
  breite: number,
  hoehe: number,
  helligkeit: (u: number, v: number, korn: number) => number,
) {
  const daten = new Uint8Array(breite * hoehe * 4);
  let seed = 193;
  for (let y = 0, i = 0; y < hoehe; y++) {
    for (let x = 0; x < breite; x++, i += 4) {
      seed = Math.imul(1664525, seed) + 1013904223;
      const korn = (seed >>> 0) / 4294967296;
      const wert = helligkeit((x + 0.5) / breite, (y + 0.5) / hoehe, korn);
      daten[i] = daten[i + 1] = daten[i + 2] =
        Math.round(Math.max(0, Math.min(1, wert)) * 255);
      daten[i + 3] = 255;
    }
  }
  const karte = new DataTexture(daten, breite, hoehe, RGBAFormat);
  karte.wrapS = karte.wrapT = RepeatWrapping;
  karte.generateMipmaps = true;
  karte.minFilter = LinearMipmapLinearFilter;
  karte.magFilter = LinearFilter;
  karte.needsUpdate = true;
  return karte;
}

const welle = (phasen: number) => Math.sin(2 * Math.PI * phasen);
function maserung(u: number, v: number, korn: number) {
  const ast = Math.exp(-((u - 0.61) ** 2 * 75 + (v - 0.37) ** 2 * 190));
  const faser = v + 0.013 * welle(u + v) + 0.007 * welle(3 * u - 2 * v) + 0.065 * ast;
  const jahrring = Math.max(0, welle(9 * faser + 0.15 * welle(faser * 4))) ** 4;
  return 0.91 - 0.26 * jahrring - 0.29 * ast + 0.055 * welle(35 * faser) + 0.08 * korn;
}

function struktur(
  fn: (u: number, v: number, korn: number) => number,
  wiederholung = 1,
) {
  const textur = muster(128, 128, fn);
  textur.repeat.setScalar(wiederholung);
  return textur;
}

export const musterKarten = {
  holz: struktur(maserung, 0.58),
  laengsholz: struktur((u, v, korn) => maserung(v, u, korn), 0.58),
  ton: struktur((u, v, korn) =>
    0.8 + 0.17 * korn + 0.05 * welle(v + welle(u)) - (korn < 0.028 ? 0.23 : 0)),
  putz: struktur((u,v,korn) =>
    .82 + .16*korn + .019*welle(5*v + .21*welle(u)) + .014*welle(19*v - u) - (korn < .045 ? .28 : 0)),
  moertel: struktur((u, v, korn) =>
    0.73 + 0.23 * korn + 0.06 * welle(3 * u - welle(2 * v)) - (korn < 0.06 ? 0.33 : 0)),
  schieferplatte: struktur((u,v,korn) =>
    .78 + .16*korn + .035*welle(6*v+2*u + .14*welle(2*u)) + .045*welle(27*v+8*u+.3*welle(3*u))),
  schiefer: struktur((u, v, korn) => {
    const schicht = 6 * v + 2 * u + 0.13 * welle(3 * u) + 0.31 * welle(u - 2 * v);
    return 0.77 + 0.07 * welle(schicht) + 0.13 * korn + 0.12 * welle(4 * schicht);
  }, 0.7),
  stahl: struktur((u, v, korn) =>
    0.83 + 0.095 * welle(2 * v + u) + 0.036 * welle(39 * v) + 0.05 * korn, 0.65),
  daemmstoff: struktur((u, v, korn) =>
    0.79 + 0.17 * korn + 0.08 * welle(21 * v + welle(3 * u)) + 0.05 * welle(28 * u + 40 * v)),
};

export type Struktur = keyof typeof musterKarten;

// Werkstattmatte mit Randmarken und weichem Helligkeitsverlauf.
// Sie dient der Orientierung, nicht zum Ablesen von Ausführungsmaßen.
export const werkstattMatte = muster(288, 224, (u, v, korn) => {
  const x = u * 18, y = v * 14;
  const dx = Math.abs(x - Math.round(x)), dy = Math.abs(y - Math.round(y));
  const rand = Math.min(x, 18 - x, y, 14 - y);
  const marke = (Math.min(x, 18 - x) < 0.24 && dy < 0.055) ||
    (Math.min(y, 14 - y) < 0.24 && dx < 0.055);
  const mitte = Math.exp(-(((u - 0.5) * 3.2) ** 2 + ((v - 0.5) * 3.6) ** 2));
  if (marke) return 1;
  return 0.72 - 0.21 * mitte + 0.03 * korn + (rand < 0.06 || dx < 0.04 || dy < 0.04 ? 0.09 : 0);
});

// Querprofil eines stilisierten Dachziegels. Längsrippen und Seitenfalz
// bilden eine zusammenhängende Oberfläche einschließlich der Schnittkante.
export const ziegelProfil = new Shape();
ziegelProfil.moveTo(-0.68, -0.045);
ziegelProfil.lineTo(-0.68, 0.062);
ziegelProfil.lineTo(-0.625, 0.062);
ziegelProfil.lineTo(-0.625, 0.018);
for (const x of [-0.32, 0.32]) {
  ziegelProfil.lineTo(x - 0.14, 0.018);
  ziegelProfil.bezierCurveTo(x - 0.1, 0.018, x - 0.1, 0.15, x, 0.15);
  ziegelProfil.bezierCurveTo(x + 0.1, 0.15, x + 0.1, 0.018, x + 0.14, 0.018);
}
ziegelProfil.lineTo(0.52, 0.018);
ziegelProfil.lineTo(0.565, 0.102);
ziegelProfil.lineTo(0.68, 0.102);
ziegelProfil.lineTo(0.68, 0.066);
ziegelProfil.lineTo(0.604, 0.066);
ziegelProfil.lineTo(0.55, -0.045);
ziegelProfil.closePath();

export const saegeblatt = new Shape();
saegeblatt.moveTo(-1.04, 0.15);
saegeblatt.lineTo(-1.04, -0.085);
for (let i = 0; i < 21; i++) {
  saegeblatt.lineTo(-1.04 + i * 0.09 + 0.02, -0.17);
  saegeblatt.lineTo(-1.04 + i * 0.09 + 0.09, -0.085);
}
saegeblatt.lineTo(0.85, 0.36);
saegeblatt.closePath();
