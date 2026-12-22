"use client";

import { Html } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { Vector3, type Camera } from "three";
import { useRef, useLayoutEffect } from "react";
import type { PraxisProps } from "./PraxisSzenen";
import type { SpielPosition } from "@/lib/lernspieleTypen";
import styles from "./SpielBuehne.module.css";

type Griff = "daemmstaerke" | "dicke" | "abstand" | "anriss" | "deckung" | "versatz" | "neigung" | "stutzen" | "rohr" | "gefaelle" | "halterachse";

// Ein Bediengriff liegt auf dem Teil. Außerhalb des Griffs bleibt die Kamera frei.
export function RinnenGriff({ p, feld, ort, wert, achse }: {
  p: PraxisProps;
  feld: Griff;
  ort: SpielPosition;
  wert: number;
  achse: SpielPosition;
}) {
  const canvas = useThree(state => state.gl.domElement);
  const kamera = useThree(state => state.camera);
  const pfeil = useRef<HTMLSpanElement>(null);
  const zug = useRef<{ id: number; x: number; y: number; dx: number; dy: number; wert: number } | null>(null);
  // Eingaben können schneller eintreffen, als der nächste 3D-Frame gerendert wird.
  const eingabe = useRef(wert);
  useLayoutEffect(() => { eingabe.current = wert; }, [wert]);
  const f = p.variante.felder.find(f => f.id === feld);
  if (!f) return null;
  const quer = feld === "daemmstaerke" || feld === "dicke" || feld === "anriss" || feld === "versatz" || feld === "neigung" || feld === "stutzen" || feld === "halterachse";
  // Richtung der realen Bauteilachse im aktuellen Kamerabild. Bei einem Blick
  // genau auf das Achsenende bleibt die übliche Bedienrichtung nutzbar.
  const richtung = (camera: Camera) => {
    const a = new Vector3(...ort);
    const b = a.clone().add(new Vector3(...achse)).project(camera);
    a.project(camera);
    const dx = (b.x - a.x) * canvas.clientWidth;
    const dy = (a.y - b.y) * canvas.clientHeight;
    const n = Math.hypot(dx, dy);
    if (n < 4 || !Number.isFinite(n)) return quer ? { dx: 1, dy: 0 } : { dx: 0, dy: 1 };
    return { dx: dx / n, dy: dy / n };
  };
  const setzen = (n: number) => {
    const ziel = Math.max(f.min, Math.min(f.max, Number(n.toFixed(3))));
    if (ziel === eingabe.current) return;
    eingabe.current = ziel;
    p.onAktion({ typ: "wert", feld, wert: String(ziel) });
  };
  return (
    <Html center position={ort} zIndexRange={[6, 5]}
      calculatePosition={(object, camera) => {
        // CSS-Zoom der App ist in der WebGL-Größe bereits enthalten.
        const v = new Vector3().setFromMatrixPosition(object.matrixWorld).project(camera);
        const x = (1 + v.x) * canvas.clientWidth / 2;
        const y = (1 - v.y) * canvas.clientHeight / 2;
        if (pfeil.current) {
          const { dx, dy } = richtung(camera);
          pfeil.current.style.transform = "rotate(" + Math.atan2(dy, dx) + "rad)";
        }
        return [x, y + (feld === "rohr" ? 27 : -27)];
      }}
    >
      <button type="button" className={styles.rinnenGriff}
        role="slider" aria-label={f.label + " am Modell"} title={f.label}
        aria-orientation={quer ? "horizontal" : "vertical"}
        aria-valuenow={wert} aria-valuemin={f.min} aria-valuemax={f.max}
        aria-valuetext={wert.toLocaleString("de-DE") + " " + f.einheit}
        onPointerDown={e => {
          e.stopPropagation();
          if (!e.isPrimary || e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          zug.current = { id: e.pointerId, x: e.clientX, y: e.clientY, wert: eingabe.current, ...richtung(kamera) };
        }}
        onLostPointerCapture={() => { zug.current = null; }}
        onPointerMove={e => {
          e.stopPropagation();
          const z = zug.current;
          if (!z || z.id !== e.pointerId) return;
          const weg = (e.clientX - z.x) * z.dx + (e.clientY - z.y) * z.dy;
          const schritte = Math.round(weg / (feld === "halterachse" ? 4 : feld === "gefaelle" ? 5 : feld==="anriss" ? Math.max(3,canvas.getBoundingClientRect().width/98) : feld==="abstand" || feld==="deckung" || feld==="versatz" || feld==="neigung" ? 8 : 18));
          setzen(z.wert + schritte * f.schritt);
        }}
        onKeyDown={e => {
          const tasten: Record<string, number> = {
            ArrowLeft: eingabe.current - f.schritt, ArrowRight: eingabe.current + f.schritt,
            ArrowUp: eingabe.current + (feld==="deckung"||feld==="abstand"?1:-1)*f.schritt, ArrowDown: eingabe.current + (feld==="deckung"||feld==="abstand"?-1:1)*f.schritt,
            Home: f.min, End: f.max,
          };
          if (Object.hasOwn(tasten, e.key)) {
            e.preventDefault();
            setzen(tasten[e.key]);
          }
        }}
      ><span ref={pfeil} aria-hidden="true">↔</span></button>
    </Html>
  );
}
