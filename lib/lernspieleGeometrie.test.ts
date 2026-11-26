import { describe, expect, it } from "vitest";
import { getLernspiel } from "@/lib/lernspieleInhalte";
import { spielGeometrie, spielZahl } from "@/lib/lernspieleGeometrie";
import { neueSpielAntwort } from "@/lib/lernspieleLogik";
import type { SpielArt, SpielVariante } from "@/lib/lernspieleTypen";

function variante<T extends SpielArt>(art: T): Extract<SpielVariante, { art: T }> {
  return getLernspiel(`lf01-${art}`)!.auftraege[0].varianten[0] as Extract<SpielVariante, { art: T }>;
}

describe("identische Eingabewerte in 3D und Ersatzansicht", () => {
  it.each([["12", 12], ["16", 16], ["-12", -12], ["30", 30], ["-2,75", -2.75], [".5", 0.5]])("bewahrt %s als %s", (text, value) => {
    expect(spielZahl(String(text), 9)).toBe(value);
  });

  it.each([undefined, "", " ", "1.", "1,", "1e2", "12m", "Infinity", "NaN"])("zeichnet bei unvollständigem Text %s die Vorschau", text => {
    expect(spielZahl(text, 3.5)).toBe(3.5);
  });

  it.each([12, 16, 30])("passt den Kranrahmen auf echte %s m statt einer 10-m-Ersatzposition an", radius => {
    const v = variante("kran"), antwort = neueSpielAntwort(v);
    antwort.werte.radius = String(radius);
    const scene = spielGeometrie(v, antwort);
    expect(scene.radius).toBe(radius);
    expect(scene.darstellbar).toBe(true);
    expect(scene.grenzen.minX).toBe(-7);
    expect(scene.grenzen.maxX).toBeGreaterThanOrEqual(-4 + radius);
  });

  it("zeigt einen 30-m-Anbau mit derselben Länge und vollständigem Kamerarahmen", () => {
    const v = variante("plan"), antwort = neueSpielAntwort(v);
    antwort.werte.laenge = "30";
    const scene = spielGeometrie(v, antwort);
    expect(scene.laenge).toBe(30);
    expect(scene.grenzen.minX).toBeLessThan(1 - 30);
    expect(scene.darstellbar).toBe(true);
  });

  it("bewahrt negative und außerhalb des Standrasters liegende Punktkoordinaten", () => {
    const v = variante("winkel"), antwort = neueSpielAntwort(v);
    antwort.werte.x = "-12"; antwort.werte.y = "-20";
    const scene = spielGeometrie(v, antwort);
    expect(scene).toMatchObject({ x: -12, y: -20, darstellbar: true });
    expect(scene.grenzen.minX).toBeLessThan(-12);
    expect(scene.grenzen.maxZ).toBeGreaterThan(20);
  });

  it("fokussiert das tatsächliche Dreieck mit Messrand statt die gesamte Messfläche", () => {
    const v = variante("winkel");
    const scene = spielGeometrie(v, neueSpielAntwort(v));
    expect(scene.grenzen).toEqual({ minX: -2, maxX: v.basisM + 2, minZ: -3, maxZ: 3 });
    expect(scene.spannweite).toBeLessThan(24);
  });

  it("meldet eine extreme Eingabe ausdrücklich und erhält ihren Wert", () => {
    const v = variante("kran"), antwort = neueSpielAntwort(v);
    antwort.werte.radius = "1001";
    const scene = spielGeometrie(v, antwort);
    expect(scene).toMatchObject({ radius: 1001, darstellbar: false });
    expect(scene.hinweis).toContain("1000 m");
    expect(scene.spannweite).toBe(20);
    expect(antwort.werte.radius).toBe("1001");
  });

  it("ersetzt eine negative Baukörperlänge nicht durch eine vermeintlich richtige positive Länge", () => {
    const v = variante("plan"), antwort = neueSpielAntwort(v);
    antwort.werte.laenge = "-3";
    expect(spielGeometrie(v, antwort)).toMatchObject({ laenge: -3, darstellbar: false });
  });
});
