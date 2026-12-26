"use client";

import { Html } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Vector3 } from "three";
import { BAND_DM, KANTE_DM, meter, teilstrich, type Bandpunkt, type Rinnenband } from "@/lib/lf07Anriss";
import { aufBild } from "@/lib/lf07Zug";
import styles from "./Rinnenmass.module.css";

type Profil = { rand: (x: number) => number; neigung: number };
const z = 0.39;
const abstand = 46;

export function Achsstrich({ x, rand }: { x: number; rand: Profil["rand"] }) {
  // Am vorderen Wulst der Rinne, auch nach dem Einsetzen sichtbar.
  return <group position={[x, rand(x), z]}>
    <mesh position={[0, -.095, 0]}>
      <boxGeometry args={[.054, .36, .025]} />
      <meshBasicMaterial color="#fbfbef" />
    </mesh>
    <mesh position={[0, -.095, .02]}>
      <boxGeometry args={[.027, .36, .022]} />
      <meshBasicMaterial color="#a51a08" />
    </mesh>
    <mesh position={[0, .09, 0]} rotation={[0, 0, Math.PI]}>
      <coneGeometry args={[.088, .15, 4]} />
      <meshBasicMaterial color="#d54113" />
    </mesh>
  </group>;
}

export function Rinnenband3D({ band, rand, neigung }: Profil & { band: Rinnenband }) {
  const { camera, gl } = useThree();
  const zug = useRef<{ id: number; start: number; skala: Bandpunkt[]; dx: number; dy: number } | null>(null);
  const x = (KANTE_DM - band.dm) / 10;
  const ende = KANTE_DM / 10;
  const laenge = band.dm / 10;
  const teilung = useMemo(() => {
    const werte: number[] = [];
    for (let dm = 0; dm <= band.dm; dm++) {
      const px = -dm / 10;
      const strich = dm % 10 === 0 ? .164 : dm % 5 === 0 ? .115 : .066;
      werte.push(px, .09, .019, px, .09 - strich, .019);
    }
    return new Float32Array(werte);
  }, [band.dm]);

  function ziehen(id: number, x: number, y: number) {
    const hand = zug.current;
    if (!hand || hand.id !== id) return;
    const dm = teilstrich(hand.skala, { x: x - hand.dx, y: y - hand.dy });
    if (dm !== null) band.einstellen(dm);
  }
  return <>
    <group position={[ende, rand(ende), z]} rotation={[0, 0, -Math.atan(neigung)]} scale={[Math.hypot(1,neigung), 1, 1]}>
      {band.dm > 0 && <>
        <mesh position={[-laenge / 2, 0, 0]}>
          <boxGeometry args={[laenge, .195, .031]} />
          <meshBasicMaterial color="#ffd653" />
        </mesh>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[teilung, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color="#132c35" />
        </lineSegments>
      </>}
      <mesh position={[.02, 0, 0]}>
        <boxGeometry args={[.055, .31, .12]} />
        <meshStandardMaterial color="#273743" />
      </mesh>
    </group>
    <mesh position={[x, rand(x), z + .03]}>
      <boxGeometry args={[.048, .32, .04]} />
      <meshBasicMaterial color="#da3817" />
    </mesh>
    <Html center position={[x, rand(x), z]} zIndexRange={[8, 7]} calculatePosition={(obj, c) => {
      const punkt = new Vector3().setFromMatrixPosition(obj.matrixWorld).project(c);
      return [(1 + punkt.x) * gl.domElement.clientWidth / 2, (1 - punkt.y) * gl.domElement.clientHeight / 2 - abstand];
    }}>
      <button className={styles.griff} type="button" role="slider" aria-label="Bandgriff an der Rinne"
        aria-valuetext={meter(laenge) + " von rechts"} aria-valuemin={0} aria-valuemax={BAND_DM} aria-valuenow={band.dm}
        onPointerDown={e => {
          if (!e.isPrimary || e.button !== 0 || zug.current) return;
          e.stopPropagation();
          const bild = gl.domElement.getBoundingClientRect();
          const skala = Array.from({ length: BAND_DM + 1 }, (_, dm) => {
            const ort = (KANTE_DM - dm) / 10;
            const p = aufBild(new Vector3(ort, rand(ort), z), camera, bild);
            return { dm, x: p.x, y: p.y };
          });
          const start = skala[band.dm];
          zug.current = { id: e.pointerId, start: band.dm, skala, dx: e.clientX - start.x, dy: e.clientY - start.y };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={e => ziehen(e.pointerId, e.clientX, e.clientY)}
        onPointerUp={e => {
          if (e.pointerId !== zug.current?.id) return;
          ziehen(e.pointerId, e.clientX, e.clientY);
          zug.current = null;
        }}
        onLostPointerCapture={e => {
          if (e.pointerId !== zug.current?.id) return;
          band.einstellen(zug.current.start);
          zug.current = null;
        }}
        onKeyDown={e => {
          const schritt: Record<string,number> = { ArrowLeft: 1, ArrowRight: -1,
            ArrowUp: 1, ArrowDown: -1, PageUp: 5, PageDown: -5 };
          const taste = e.key;
          if (Object.hasOwn(schritt, taste)) {
            e.preventDefault();
            band.einstellen(dm => dm + schritt[taste]);
          } else if (taste === "Home" || taste === "End") {
            e.preventDefault();
            band.einstellen(taste === "Home" ? 0 : BAND_DM);
          }
        }}>↔ {meter(laenge)}</button>
    </Html>
  </>;
}
