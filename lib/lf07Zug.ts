import { Box3, MathUtils, Ray, Vector3, type Camera } from "three";

export type Bild = { left: number; top: number; width: number; height: number };
export type Hand = { x: number; y: number };
export type Halten = {
  id: number;
  start: Hand;
  ort: Hand;
  weitesterWeg: number;
  teil: Vector3;
  ziel: Vector3;
  bild: Bild;
};

export function aufBild(p: Vector3, kamera: Camera, r: Bild) {
  const v = p.clone().project(kamera);
  return new Vector3(r.left + ((v.x + 1) * r.width) / 2, r.top + ((1 - v.y) * r.height) / 2, v.z);
}

export function greifen(id: number, hand: Hand, teil: Vector3, ziel: Vector3, kamera: Camera, bild: Bild): Halten {
  return {
    id,
    start: hand,
    ort: hand,
    weitesterWeg: 0,
    bild,
    teil: aufBild(teil, kamera, bild),
    ziel: aufBild(ziel, kamera, bild),
  };
}

export function fuehren(z: Halten, ort: Hand) {
  z.ort = ort;
  z.weitesterWeg = Math.max(z.weitesterWeg, Math.hypot(ort.x - z.start.x, ort.y - z.start.y));
}

// Der Ring bezeichnet die vom Lernenden eingestellte Achse, auch bei falschem Maß.
// Bei eng beieinanderliegenden Schellen darf der Start nicht schon im Ziel liegen.
export function griffweg(z: Halten) {
  const dx = z.ziel.x - z.start.x,
    dy = z.ziel.y - z.start.y;
  const laenge = Math.hypot(dx, dy);
  const rest = Math.hypot(z.ort.x - z.ziel.x, z.ort.y - z.ziel.y);
  const radius = Math.min(27, Math.max(9, laenge * 0.42));
  const anteil =
    laenge < 1
      ? 1
      : MathUtils.clamp(((z.ort.x - z.start.x) * dx + (z.ort.y - z.start.y) * dy) / (laenge * laenge), 0, 1);
  return { anteil, imRing: rest <= radius, tippen: z.weitesterWeg < 5 };
}

// Die Hand bestimmt beide Bildkoordinaten, die Entfernung zur Kamera folgt
// der Bewegung zwischen Ablage und Anschluss. Der Griff rückt beim Einsetzen
// zum Bauteil. So landet die Mitte genau am Ring, unabhängig vom Zoom.
export function handposition(z: Halten, kamera: Camera, boden: number, wand: number) {
  const { anteil } = griffweg(z);
  const { bild, start, ort, teil, ziel } = z;
  const x = ort.x + (teil.x - start.x) * (1 - anteil);
  const y = ort.y + (teil.y - start.y) * (1 - anteil);
  const ndc = new Vector3(
    (2 * (x - bild.left)) / bild.width - 1,
    1 - (2 * (y - bild.top)) / bild.height,
    MathUtils.lerp(teil.z, ziel.z, anteil),
  );
  const welt = ndc.unproject(kamera);
  // Bei Bodenkontakt weiter auf dem Boden verschieben. Dasselbe gilt
  // für die Montageebene vor der Wand. Der Strahl hält den Griff am Finger.
  const raum = new Box3(new Vector3(-3.76, boden, wand), new Vector3(3.76, 4.4, 3.35));
  if (!raum.containsPoint(welt)) {
    const blick = welt.clone().sub(kamera.position).normalize();
    const strahl = new Ray(welt, blick);
    const punkt = new Vector3();
    if (strahl.intersectBox(raum, punkt) || strahl.set(welt, blick.negate()).intersectBox(raum, punkt)) {
      return punkt;
    }
    raum.clampPoint(welt, welt);
  }
  return welt;
}
