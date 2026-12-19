"use client";
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as T from "three";
import { schulplan } from "@/lib/lf07Missionen";
import { RinnenGriff } from "./RinnenGriff";
import type { PraxisProps } from "./PraxisSzenen";
import type { SpielPosition } from "@/lib/lernspieleTypen";
import {
  montageSchritte,
  montierbar,
  rinnenSituation,
  rinnenGeometrie,
  BOGEN,
  LAUBSTELLEN,
  rinnenWasserweg,

} from "@/lib/lernspieleRinne";
const metal = "#73aeb9",
  accent = "#dc9b52";
function Box({
  at,
  size,
  color,
  rotation,
}: {
  at: SpielPosition;
  size: SpielPosition;
  color: string;
  rotation?: SpielPosition;
}) {
  return (
    <RoundedBox
      args={size}
      radius={Math.min(...size) * 0.12}
      smoothness={2}
      position={at}
      rotation={rotation}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial color={color} roughness={0.65} />
    </RoundedBox>
  );
}
function Pipe({
  points,
  r = 0.13,
  color = metal,
}: {
  points: SpielPosition[];
  r?: number;
  color?: string;
}) {
  const curve = useMemo(
    () =>
      new T.CatmullRomCurve3(
        points.map((p) => new T.Vector3(...p)),
        false,
        "catmullrom",
        0.1,
      ),
    [points],
  );
  return (
    <mesh castShadow receiveShadow>
      <tubeGeometry args={[curve, 48, r, 16, false]} />
      <meshStandardMaterial color={color} metalness={0.48} roughness={0.3} />
    </mesh>
  );
}
function Gutter({ hole = 1.5 }: { hole?: number }) {
  const surface = useMemo(() => {
    // Continuous gutter sides; only the floor has an opening for the outlet.
    const positions: number[] = [],
      normals: number[] = [],
      indices: number[] = [];
    const columns = 120,
      segments = 32;
    for (let i = 0; i <= columns; i++)
      for (let j = 0; j <= segments; j++) {
        const theta = Math.PI + (j * Math.PI) / segments;
        positions.push(
          -3 + (6 * i) / columns,
          0.34 * Math.sin(theta),
          0.34 * Math.cos(theta),
        );
        normals.push(0, Math.sin(theta), Math.cos(theta));
      }
    for (let i = 0; i < columns; i++)
      for (let j = 0; j < segments; j++) {
        const x = -3 + (6 * (i + 0.5)) / columns,
          theta = Math.PI + ((j + 0.5) * Math.PI) / segments,
          z = 0.34 * Math.cos(theta);
        if (((x - hole) / 0.17) ** 2 + (z / 0.17) ** 2 < 1) continue;
        const a = i * (segments + 1) + j,
          b = a + segments + 1;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
    g.setIndex(indices);
    return g;
  }, [hole]);
  useEffect(() => () => surface.dispose(), [surface]);
  return (
    <>
      <mesh geometry={surface} castShadow receiveShadow>
        <meshStandardMaterial
          color={metal}
          metalness={0.45}
          roughness={0.32}
          side={T.DoubleSide}
        />
      </mesh>
      {[-1, 1].map((side) => (
        <Pipe
          key={side}
          r={0.025}
          points={[
            [-3, 0.01, side * 0.34],
            [3, 0.01, side * 0.34],
          ]}
        />
      ))}
      {[-3, 3].map((x) => (
        <mesh key={x} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <circleGeometry args={[0.34, 32, Math.PI, Math.PI]} />
          <meshStandardMaterial color={metal} side={T.DoubleSide} />
        </mesh>
      ))}
    </>
  );
}
function RoofSurface() {
  const tile = useMemo(() => {
    const shape = new T.Shape();
    shape.moveTo(-0.225, -0.035);
    shape.lineTo(-0.225, 0.035);
    for (let i = 0; i <= 16; i++) {
      const x = -0.225 + (i * 0.45) / 16;
      shape.lineTo(
        x,
        0.045 + 0.033 * Math.cos(((x + 0.225) / 0.45) * Math.PI * 2),
      );
    }
    shape.lineTo(0.225, -0.035);
    shape.closePath();
    const geometry = new T.ExtrudeGeometry(shape, {
      depth: 0.82,
      steps: 1,
      bevelEnabled: true,
      bevelSize: 0.009,
      bevelThickness: 0.009,
      bevelSegments: 1,
    });
    geometry.translate(0, 0, -0.41);
    return geometry;
  }, []);
  useEffect(() => () => tile.dispose(), [tile]);
  return (
    <>
      {Array.from({ length: 3 }, (_, row) =>
        Array.from({ length: 14 }, (_, col) => (
          <mesh
            key={row + "-" + col}
            geometry={tile}
            position={[
              -3.02 + col * 0.465,
              3.13 - row * 0.23,
              -2.3 + row * 0.68,
            ]}
            rotation={[0.35, 0, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              color={(row + col) % 3 ? "#dd8058" : "#edaa72"}
              roughness={0.72}
            />
          </mesh>
        )),
      )}
    </>
  );
}
function Brackets({ slope, stellen = [-2.7, -1.6, -0.5, 0.6, 1.7, 2.8], drehen = false,
  farbe = "#376e81" }: { slope: number; stellen?: number[]; drehen?: boolean; farbe?: string }) {
  const top = 0.05 + slope * 3;
  return (
    <>
      {stellen.map((x) => (
        <group key={x} scale={[1, drehen ? -1 : 1, 1]}>
          <Pipe
            r={0.033}
            color={farbe}
            points={[
              [x, top, -0.8],
              [x, 0.1 - x * slope, -0.39],
              [x, -0.28 - x * slope, -0.23],
              [x, -0.38 - x * slope, 0],
              [x, -0.28 - x * slope, 0.26],
              [x, 0.04 - x * slope, 0.38],
            ]}
          />
          {[top - 0.04, top - 0.1].map((y) => (
            <mesh
              key={y}
              rotation={[Math.PI / 2, 0, 0]}
              position={[x, y, -0.79]}
            >
              <cylinderGeometry args={[0.047, 0.047, 0.08, 12]} />
              <meshStandardMaterial color="#e6e2ce" metalness={0.5} />
            </mesh>
          ))}
        </group>
      ))}
    </>
  );
}
function Outlet() {
  return (
    <>
      <mesh position={[0, -0.42, 0]} castShadow>
        <cylinderGeometry args={[0.19, 0.12, 0.38, 24, 1, true]} />
        <meshStandardMaterial
          color={accent}
          metalness={0.5}
          roughness={0.3}
          side={T.DoubleSide}
        />
      </mesh>
      <Pipe color={accent} points={BOGEN} />
    </>
  );
}
function Downpipe({ length }: { length: number }) {
  return (
    <>
      <mesh
        position={[0, -length / 2, 0]}
        castShadow
      >
        <cylinderGeometry
          args={[0.12, 0.12, length, 24, 1, true]}
        />
        <meshStandardMaterial
          color={metal}
          metalness={0.55}
          roughness={0.28}
          side={T.DoubleSide}
        />
      </mesh>
      {[0.25, 0.75].map((t) => (
        <group
          key={t}
          position={[0, -length * t, 0]}
        >
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.13, 0.025, 8, 24]} />
            <meshStandardMaterial color="#305668" metalness={0.4} />
          </mesh>
          <Box at={[0, 0, -0.22]} size={[0.07, 0.08, 0.3]} color="#305668" />
        </group>
      ))}
    </>
  );
}
function Water({
  p,
  points,
  start = 0,
  menge = 30,
}: {
  p: PraxisProps;
  points: SpielPosition[];
  start?: number;
  menge?: number;
}) {
  const group = useRef<T.Group>(null);
  const curve = useMemo(
    () =>
      new T.CatmullRomCurve3(
        points.map((x) => new T.Vector3(...x)),
        false,
        "catmullrom",
        0.05,
      ),
    [points],
  );
  useFrame(() => {
    if (!group.current) return;
    const time = Math.max(0, (p.uhr.current - start) / (1 - start));
    const u = p.reduziert ? Math.floor(time * 8) / 8 : time;
    group.current.visible = p.testSignal > 0 && u > 0 && u < 1;
    group.current.children.forEach((m, i) => {
      // Die erste Welle wandert vom Dach bis zum tatsächlichen Rohrende.
      const t = u * 2 - i / menge;
      m.visible = t >= 0 && t <= 1;
      if (!m.visible) return;
      m.position.copy(curve.getPointAt(t));
      m.quaternion.setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        curve.getTangentAt(t),
      );
    });
  });
  return (
    <group ref={group} visible={false}>
      {Array.from({ length: menge }, (_, i) => (
        <mesh key={i} renderOrder={5} scale={[1.3, 2.4, 1.3]}>
          <sphereGeometry args={[0.038, 8, 6]} />
          <meshStandardMaterial
            color="#0a92dc"
            emissive="#095f9e"
            emissiveIntensity={0.8}
            transparent opacity={0.88} depthTest={false} depthWrite={false}
            roughness={0.24}
          />
        </mesh>
      ))}
    </group>
  );
}
function NumberLabel({ number }: { number: number }) {
  const canvas = useThree((s) => s.gl.domElement);
  return (
    <Html
      center
      position={[-2.7 + (number - 1) * 1.8, 0.1, 3.5]}
      zIndexRange={[4, 0]}
      style={{ pointerEvents: "none" }}
      calculatePosition={(object, camera, size) => {
        const point = new T.Vector3()
          .setFromMatrixPosition(object.matrixWorld)
          .project(camera);
        const width = canvas.clientWidth || size.width,
          height = canvas.clientHeight || size.height;
        return [
          T.MathUtils.clamp(((point.x + 1) * width) / 2, 15, width - 15),
          T.MathUtils.clamp(((1 - point.y) * height) / 2, 15, height - 75),
        ];
      }}
    >
      <span
        data-scene-label="material"
        style={{
          padding: "3px 5px",
          fontSize: 12,
          lineHeight: 1,
          borderRadius: 6,
          background: "#fff6df",
          color: "#183946",
          fontWeight: 700,
        }}
      >
        {number}
      </span>
    </Html>
  );
}
function Part({
  p,
  number,
  animate,
  order,
  target,
  children,
}: {
  p: PraxisProps;
  number: number;
  animate: boolean;
  order: number[];
  target: SpielPosition;
  children: React.ReactNode;
}) {
  const ref = useRef<T.Group>(null);
  const valid = montierbar(order).includes(number),
    index = order.indexOf(number),
    // Inventory numbers identify parts; they deliberately do not reveal the assembly order.
    inventoryNumber = [0, 3, 1, 4, 2][number],
    floor: SpielPosition = [
      -2.7 + (inventoryNumber - 1) * 1.8,
      number === 4 ? 1.1 : number === 3 ? 0.8 : number === 1 ? 0.7 : 0.35,
      2.45,
    ];
  const scaleX = number > 2 ? 0.9 : 0.28;
  const scaleYZ = number > 2 ? 0.9 : 0.8;
  useFrame(() => {
    if (!ref.current) return;
    const t = valid
      ? p.testSignal && animate
        ? Math.max(0, Math.min(1, (p.uhr.current - index * 0.2) / 0.16))
        : 1
      : 0;
    const k = p.reduziert ? (t >= 1 ? 1 : 0) : t * t * (3 - 2 * t);
    ref.current.position.set(
      T.MathUtils.lerp(floor[0], target[0], k),
      T.MathUtils.lerp(floor[1], target[1], k) + Math.sin(k * Math.PI) * 0.6,
      T.MathUtils.lerp(floor[2], target[2], k),
    );
    ref.current.scale.set(
      scaleX + (1 - scaleX) * k,
      scaleYZ + (1 - scaleYZ) * k,
      scaleYZ + (1 - scaleYZ) * k,
    );
  });
  return (
    <>
      <group ref={ref} position={floor}
        onClick={e => {
          if (!animate || order.includes(number) || e.delta > 5) return;
          e.stopPropagation();
          p.onAktion({ typ: "wert", feld: "montage", wert: [...order, number].join("") });
        }}
      >
        {children}
      </group>
      {animate && !valid && <NumberLabel number={inventoryNumber} />}
    </>
  );
}
function Messband({ p, tiefe, band, flaeche }: {
  p: PraxisProps; tiefe: number; band: number; flaeche: number;
}) {
  const plan = schulplan(p.variante)!;
  const ref = useRef<T.Group>(null);
  useFrame(() => {
    if (!ref.current) return;
    const t = p.testSignal ? Math.min(1, p.uhr.current * 1.7) : 1;
    ref.current.scale.z = Math.max(0.001, p.reduziert ? Math.round(t * 4) / 4 : t);
  });
  const laenge = 2.18 * tiefe / plan.tiefe;
  return (
    <group position={[0, 3.48, -0.54]}>
      {flaeche > 0 && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -1.09 * flaeche / (6 * plan.tiefe)]}>
        <planeGeometry args={[6, 2.18 * flaeche / (6 * plan.tiefe)]} />
        <meshStandardMaterial color="#14bbcc" transparent opacity={0.45} side={T.DoubleSide} />
      </mesh>}
      {[-3, 3].map(x => <Pipe key={x} points={[[x, -0.89, 0], [x, 0, 0], [x, 0, -2.18]]} r={0.017} color="#e0fbff" />)}
      {band > 0 && <group position={[-3, band === 1 ? -0.76 : 0.04, 0]}
        rotation={[band === 1 ? 0.35 : 0, band === 3 ? -Math.PI / 2 : 0, 0]}>
        <Box at={[0, 0.08, 0]} size={[0.38, 0.28, 0.34]} color="#ea9137" />
        <group ref={ref}>
          <mesh position={[0,0,-laenge/2]}>
            <boxGeometry args={[0.17, 0.028, Math.max(0.01, laenge)]} />
            <meshStandardMaterial color="#ffd354" />
          </mesh>
          {Array.from({ length: Math.floor(tiefe) }, (_, i) =>
            <Box key={i} at={[0, 0.02, -2.18 * (i+1) / plan.tiefe]} size={[0.12,0.012,0.02]} color="#082930" />)}
        </group>
      </group>}
    </group>
  );
}

export function RinnenWerkstatt(p: PraxisProps) {
  const v = p.variante;
  const plan = schulplan(v);
  const messen = plan && v.station === 0;
  const setzen = plan && v.station === 2;
  const einlegen = plan && v.station === 4;
  const montage = v.felder.some(f => f.id === "montage");
  const order = montage ? montageSchritte(p.antwort.werte.montage ?? "") : [1, 2, 3, 4];
  const situation = rinnenSituation(v, p.antwort);
  const { stutzen: st, laub: leaf } = situation;
  const { rand, wasser: h, rohrStart, laenge, neigung, marke, ende, drehung } = rinnenGeometrie(situation);
  const flow = rinnenWasserweg(situation);
  return (
    <group>
      <Box at={[0, -0.25, 0]} size={[9, 0.45, 7]} color="#356079" />
      <Box at={[0, -0.07, 0]} size={[8.85, 0.14, 6.85]} color="#c2d5da" />
      {Array.from({ length: 13 }, (_, i) =>
        <Box key={i} at={[i * 0.5 - 3, 0.005, 1.35]} size={[0.022, 0.01, i % 2 ? 0.12 : 0.24]} color="#406373" />
      )}
      <Box at={[0, 1.05, -1.3]} size={[6.3, 2.1, 1.2]} color="#eee2c6" />
      <Box
        at={[0, 2.75, -1.55]}
        size={[6.5, 0.15, 2.5]}
        color="#7a5245"
        rotation={[0.35, 0, 0]}
      />
      <RoofSurface />
      {Array.from({length: 7}, (_, i) => <Box key={i}
        at={[i - 3, 2.18, -1.54]} size={[0.16, 0.26, 2.05]}
        color="#ab704c" rotation={[0.35, 0, 0]} />)}
      <Box at={[0, 2.5, -0.68]} size={[6.5, 0.3, 0.15]} color="#ad7545" />
      {messen && <Messband p={p} tiefe={situation.tiefe!} band={situation.band!} flaeche={situation.flaeche!} />}
      {!messen && <>
      <Part
        p={p}
        animate={montage}
        number={1}
        order={order}
        target={[0, rand(0), 0]}
      >
        {setzen ? <>
          <Brackets slope={neigung} stellen={[-2.7,-1.6,-0.5,0.6,1.7,2.8].filter(x => x !== plan.halter)} />
          <Box at={[plan.halter, 0.09, -0.6]} size={[0.15,0.18,0.03]} color="#ffcc47" />
          {situation.material === 3 && <Brackets slope={neigung} stellen={[situation.halterachse!]} drehen={situation.lage === 1} farbe="#f19739" />}
          {situation.material === 2 && <group position={[situation.halterachse!,0,0]}><Outlet /></group>}
          {situation.material === 1 && <mesh position={[situation.halterachse!,0,0]}><torusGeometry args={[0.16,0.04,10,32]} /><meshStandardMaterial color={accent} /></mesh>}
        </> : <Brackets slope={neigung} />}
      </Part>
      {!setzen && <>
      <Part
        p={p}
        animate={montage}
        number={2}
        order={order}
        target={[0, rand(0), 0]}
      >
        <group rotation={[0, 0, -Math.atan(neigung)]} scale={[Math.hypot(1, neigung), 1, 1]}>
          <group rotation={[(situation.winkel ?? 0) * Math.PI / 180, 0, 0]}
            position={[0, einlegen && !situation.sitz ? 0.72 : 0, 0]}>
            <Gutter hole={situation.oeffnung ?? st} />
          </group>
        </group>
      </Part>
      {!einlegen && <>
      <Part
        p={p}
        animate={montage}
        number={3}
        order={order}
        target={[st, rand(st), 0]}
      >
        <Outlet />
      </Part>
      <Part
        p={p}
        animate={montage}
        number={4}
        order={order}
        target={rohrStart}
      >
        <group rotation={[0,0,drehung]}>
          <Downpipe length={laenge} />
        </group>
      </Part>
      </>}
      </>}
      </>}
      {((!plan && v.station === 1) || (plan && v.station >= 6)) && (
        <group position={marke}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.22, 0.025, 8, 32]} />
            <meshStandardMaterial
              color="#0b69a7"
              emissive="#0b69a7"
              emissiveIntensity={0.3}
            />
          </mesh>
        </group>
      )}
      {!montage &&
        leaf > 0 &&
        LAUBSTELLEN.map(
          (x, i) =>
            (leaf & (1 << i)) !== 0 && (
              <Box
                key={i}
                at={[x, h(x) + 0.05, 0]}
                size={[0.4, 0.05, 0.4]}
                color="#925a2d"
              />
            ),
        )}
      <RinnenGriff p={p} feld="gefaelle" achse={[0,-1,0]} ort={[2.8, rand(2.8), 0.42]} wert={situation.gefaelle} />
      <RinnenGriff p={p} feld="stutzen" achse={[1,-neigung,0]} ort={[st, rand(st), 0.38]} wert={st} />
      <RinnenGriff p={p} feld="rohr" achse={[Math.sin(drehung),-Math.cos(drehung),0]} ort={ende} wert={situation.rohr} />
      {setzen && situation.material === 3 && <RinnenGriff p={p} feld="halterachse" achse={[1,-neigung,0]}
        ort={[situation.halterachse!, rand(situation.halterachse!), 0]} wert={situation.halterachse!} />}
      {!messen && !setzen && <Water p={p} points={flow.punkte} start={montage ? 0.78 : 0}
        menge={plan && v.station === 1 ? Math.max(6, Math.round(situation.zufluss! * 11)) : 30} />}
    </group>
  );
}
