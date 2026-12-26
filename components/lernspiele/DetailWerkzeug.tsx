"use client";
import { Html } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useState, type ReactNode, type PointerEvent } from "react";
import * as T from "three";
import { gesetzt, reihe, werkteil, type Werkteil } from "@/lib/dachdetails";
import type { SpielPosition } from "@/lib/lernspieleTypen";
import type { PraxisProps } from "./PraxisSzenen";
import { musterKarten, type Struktur } from "./WerkstattMaterial";
import styles from "./DetailWerkzeug.module.css";

export type Ort = SpielPosition;
export type Bau = { p: PraxisProps; teil: Werkteil; zeige: (v: { feld: string; wert: number } | null) => void };
export function useBau(p: PraxisProps): Bau {
  const [vorschau, zeige] = useState<{ feld: string; wert: number } | null>(null);
  const teil = werkteil(p.variante, p.antwort);
  if (vorschau) teil.ist[vorschau.feld] = vorschau.wert;
  return { p, teil, zeige };
}
export function stufe(p: PraxisProps) {
  if (!p.testSignal) return 0;
  return p.reduziert ? Math.floor(p.uhr.current * 4) / 4 : p.uhr.current;
}

export function Teil({
  ort,
  mass,
  farbe,
  art,
  dreh,
}: {
  ort: Ort;
  mass: Ort;
  farbe: string;
  art?: Struktur;
  dreh?: Ort;
}) {
  return (
    <mesh position={ort} rotation={dreh} castShadow receiveShadow>
      <boxGeometry args={mass} />
      <meshStandardMaterial
        color={farbe}
        map={art ? musterKarten[art] : null}
        metalness={art === "stahl" ? 0.23 : 0.02}
        roughness={art === "stahl" ? 0.41 : 0.83}
      />
    </mesh>
  );
}
export function Rohr({ a, b, r, farbe }: { a: Ort; b: Ort; r: number; farbe: string }) {
  const weg = new T.Vector3(...b).sub(new T.Vector3(...a));
  const len = weg.length();
  if (len < 0.0001) return null;
  const mitte = new T.Vector3(...a).addScaledVector(weg, 0.5);
  const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), weg.normalize());
  return (
    <mesh position={mitte} quaternion={q} castShadow>
      <cylinderGeometry args={[r, r, len, 12]} />
      <meshStandardMaterial color={farbe} roughness={0.5} />
    </mesh>
  );
}

export function Marke({ ort, children }: { ort: Ort; children: ReactNode }) {
  const { gl } = useThree();
  return (
    <Html
      center
      position={ort}
      zIndexRange={[7, 6]}
      calculatePosition={(o, c) => {
        const v = new T.Vector3().setFromMatrixPosition(o.matrixWorld).project(c);
        return [((v.x + 1) * gl.domElement.clientWidth) / 2, ((1 - v.y) * gl.domElement.clientHeight) / 2];
      }}
    >
      {children}
    </Html>
  );
}
export function Punkt({
  bau,
  feld,
  i,
  ort,
  name,
  anzeige,
}: {
  bau: Bau;
  feld: string;
  i: number;
  ort: Ort;
  name: string;
  anzeige?: string;
}) {
  const aktiv = gesetzt(bau.teil.ist[feld], i);
  return (
    <Marke ort={ort}>
      <button
        type="button"
        className={styles.wahl}
        aria-label={name}
        aria-pressed={aktiv}
        onClick={() => bau.p.onAktion({ typ: "werkzeug", feld, taste: i })}
      >
        {anzeige ?? i + 1}
      </button>
    </Marke>
  );
}

export function Griff({
  bau,
  feld,
  ort,
  name,
  achse = "x",
}: {
  bau: Bau;
  feld: string;
  ort: Ort;
  name: string;
  achse?: "x" | "hoch" | "runter";
}) {
  const { gl } = useThree();
  const zug = useRef<{ id: number; start: number; mass: number } | null>(null);
  const { p, teil, zeige } = bau;
  const f = p.variante.felder.find((f) => f.id === feld)!;
  const wert = teil.ist[feld];
  const x = (e: PointerEvent<HTMLButtonElement>) =>
    achse === "x" ? e.clientX : achse === "hoch" ? -e.clientY : e.clientY;
  function bewegen(e: PointerEvent<HTMLButtonElement>) {
    const z = zug.current;
    if (!z || e.pointerId !== z.id) return;
    const rect = gl.domElement.getBoundingClientRect();
    const pixel = Math.max(110, (achse === "x" ? rect.width : rect.height) * 0.44);
    const roh = z.mass + ((x(e) - z.start) * (f.max - f.min)) / pixel;
    const neu = T.MathUtils.clamp(f.min + Math.round((roh - f.min) / f.schritt) * f.schritt, f.min, f.max);
    zeige({ feld, wert: neu });
    return neu;
  }
  function ende() {
    zug.current = null;
    zeige(null);
  }
  const text = wert.toLocaleString("de-DE") + (f.einheit === "°" ? "" : " ") + f.einheit;
  return (
    <Marke ort={ort}>
      <button
        type="button"
        role="slider"
        className={styles.griff}
        aria-label={name}
        aria-orientation={achse === "x" ? "horizontal" : "vertical"}
        aria-valuemin={f.min}
        aria-valuemax={f.max}
        aria-valuenow={wert}
        aria-valuetext={text}
        onKeyDown={(e) => {
          if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
          e.preventDefault();
          p.onAktion({ typ: "werkzeug", feld, taste: e.key });
        }}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          e.stopPropagation();
          zug.current = { id: e.pointerId, start: x(e), mass: wert };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={bewegen}
        onLostPointerCapture={ende}
        onPointerCancel={ende}
        onPointerUp={(e) => {
          const neu = bewegen(e);
          if (neu !== undefined) p.onAktion({ typ: "wert", feld, wert: String(neu) });
          ende();
        }}
      >
        {achse === "x" ? "↔" : "↕"} {text}
      </button>
    </Marke>
  );
}

// Die Tropfen folgen den tatsächlich vorhandenen Teilstücken. Die letzte
// Position bleibt als Kontrolle nach dem Test sichtbar.
export function Spur({
  p,
  punkte,
  fehler = false,
  start = 0,
  bis = 1,
  farbe = "#087fc0",
}: {
  p: PraxisProps;
  punkte: Ort[];
  fehler?: boolean;
  start?: number;
  bis?: number;
  farbe?: string;
}) {
  const ref = useRef<T.Group>(null);
  const weg = new T.CurvePath<T.Vector3>();
  punkte.slice(1).forEach((b, i) => {
    const a = new T.Vector3(...punkte[i]),
      ziel = new T.Vector3(...b);
    if (a.distanceTo(ziel) > 0.0001) weg.add(new T.LineCurve3(a, ziel));
  });
  const ziel = useRef<T.Mesh>(null);
  useFrame(() => {
    if (!ref.current || !ziel.current) return;
    const t = T.MathUtils.clamp((stufe(p) - start) / (bis - start), 0, 1);
    ref.current.visible = t > 0 && weg.curves.length > 0;
    ziel.current.visible = t >= 0.91 && fehler;
    if (!ref.current.visible) return;
    ref.current.children.forEach((m, i) => {
      const u = t * 1.04 - i * 0.047;
      m.visible = u > 0;
      if (u > 0) m.position.copy(weg.getPoint(Math.min(1, u)));
    });
  });
  return (
    <>
      <group ref={ref} visible={false}>
        {reihe(11).map((i) => (
          <mesh key={i}>
            <sphereGeometry args={[i ? 0.074 : 0.12, 10, 8]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? "#a8f4ff" : farbe}
              emissive={farbe}
              emissiveIntensity={0.42}
            />
          </mesh>
        ))}
      </group>
      <mesh ref={ziel} visible={false} position={punkte.at(-1)} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.21, 0.06, 8, 24]} />
        <meshBasicMaterial color="#ff3825" />
      </mesh>
    </>
  );
}

export function Unterbau({ neigung = 0.3 }: { neigung?: number }) {
  return (
    <>
      {[-2.63, 2.63].map((x) => (
        <group key={x}>
          {[-1.85, 1.85].map((z) => {
            const hoehe = 1.38 - Math.tan(neigung) * z - 0.19;
            return <Teil key={z} ort={[x, hoehe / 2, z]} mass={[0.28, hoehe, 0.28]} farbe="#b57e46" art="holz" />;
          })}
        </group>
      ))}
      <group position={[0, 1.38, 0]} rotation-x={neigung}>
        <Teil ort={[0, -0.17, 0]} mass={[7.48, 0.3, 5.48]} farbe="#a46d3b" art="holz" />
        <Teil ort={[0, 0, 0]} mass={[7.5, 0.05, 5.5]} farbe="#304958" />
      </group>
    </>
  );
}

export function Ziegel({ x, z, farbe = "#c85834" }: { x: number; z: number; farbe?: string }) {
  return (
    <group position={[x, 0.09, z]}>
      <Teil ort={[0, 0, 0]} mass={[0.81, 0.11, 0.73]} farbe={farbe} art="ton" />
      <Rohr a={[-0.345, 0.05, -0.36]} b={[-0.345, 0.05, 0.36]} r={0.063} farbe={farbe} />
    </group>
  );
}
