import { PerspectiveCamera, Vector3 } from "three";
import { describe, it, expect } from "vitest";
import { aufBild, greifen, fuehren, griffweg, handposition } from "@/lib/lf07Zug";

const r = { left: 91, top: 200, width: 580, height: 590 };
function ansicht(x: number, breite = r.width) {
  const kamera = new PerspectiveCamera(39, breite / r.height, 0.1, 6000);
  kamera.position.set(x, 7, 12);
  kamera.lookAt(0, 1.6, 0);
  kamera.updateMatrixWorld(true);
  return kamera;
}
const von = new Vector3(-2.68, 0.197, 2.52);
const ziel = new Vector3(1.5, 2.09, 0);

describe("Bauteile zwischen Hand und Rinne", () => {
  it("hält die seitliche Bewegung in Front- und Schrägansicht über alle drei Pläne", () => {
    for (const width of [344, 580, 715])
      for (const x of [-4, 0, 4])
        for (const achse of [1, 1.5, 2]) {
          const kamera = ansicht(x, width);
          const bild = { ...r, width };
          const a = aufBild(von, kamera, bild);
          const b = aufBild(new Vector3(achse, 2.09, 0), kamera, bild);
          const start = { x: a.x + 6, y: a.y - 38 };
          const z = greifen(7, start, von, new Vector3(achse, 2.09, 0), kamera, bild);
          const mitte = { x: (start.x + b.x) / 2, y: (start.y + b.y) / 2 };
          fuehren(z, mitte);
          const vorher = aufBild(handposition(z, kamera, 0.197, 0), kamera, bild);
          const dx = b.x - start.x,
            dy = b.y - start.y,
            l = Math.hypot(dx, dy);
          fuehren(z, { x: mitte.x + (dy * 60) / l, y: mitte.y - (dx * 60) / l });
          const nachher = aufBild(handposition(z, kamera, 0.197, 0), kamera, bild);
          expect(griffweg(z).anteil).toBeCloseTo(0.5);
          expect(nachher.x - vorher.x).toBeCloseTo((dy * 60) / l);
          expect(nachher.y - vorher.y).toBeCloseTo((-dx * 60) / l);
          expect(griffweg(z).imRing).toBe(false);
        }
  });

  it("führt bis zur eingestellten, auch fehlerhaften Achse", () => {
    for (const x of [-5, 0, 5])
      for (let i = -4; i <= 4; i++) {
        const kamera = ansicht(x);
        const soll = new Vector3(i * 0.5, 2.09, 0);
        const a = aufBild(von, kamera, r);
        const z = greifen(1, { x: a.x, y: a.y - 38 }, von, soll, kamera, r);
        expect(handposition(z, kamera, 0.197, 0).distanceTo(von)).toBeLessThan(1e-8);
        fuehren(z, { x: z.ziel.x, y: z.ziel.y });
        expect(griffweg(z)).toMatchObject({ imRing: true, tippen: false });
        expect(handposition(z, kamera, 0.197, 0).distanceTo(soll)).toBeLessThan(1e-8);
      }
  });

  it("trennt Antippen, Zurückziehen und Einrasten auch bei kurzen Griffwegen", () => {
    const k = ansicht(2);
    const b = aufBild(ziel, k, r);
    const start = { x: b.x - 22, y: b.y };
    const z = greifen(1, start, von, ziel, k, r);
    expect(griffweg(z)).toMatchObject({ tippen: true, imRing: false });
    fuehren(z, { x: b.x - 16, y: b.y });
    expect(griffweg(z)).toMatchObject({ tippen: false, imRing: false });
    fuehren(z, { x: b.x + 3, y: b.y });
    expect(griffweg(z).imRing).toBe(true);
    fuehren(z, start);
    expect(griffweg(z)).toMatchObject({ tippen: false, imRing: false });
  });

  it("begrenzt auch weit außerhalb losgelassene Teile auf den Arbeitsraum", () => {
    for (const x of [-6, 0, 6]) {
      const k = ansicht(x);
      const z = greifen(1, { x: 166, y: 510 }, von, ziel, k, r);
      for (const boden of [0.138, 0.197, 0.28, 0.816])
        for (const wand of [-0.42, 0, 0.42]) {
          for (const dx of [-5000, -150, 0, 150, 5000])
            for (const dy of [-5000, -100, 0, 100, 5000]) {
              fuehren(z, { x: 344 + dx, y: 495 + dy });
              const p = handposition(z, k, boden, wand);
              expect(Math.abs(p.x)).toBeLessThanOrEqual(3.76000001);
              expect(p.z).toBeGreaterThanOrEqual(wand - 1e-8);
              expect(p.z).toBeLessThanOrEqual(3.35000001);
              expect(p.y).toBeGreaterThanOrEqual(boden - 1e-8);
              expect(p.y).toBeLessThanOrEqual(4.40000001);
            }
        }
    }
  });
});
