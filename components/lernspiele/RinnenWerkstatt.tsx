"use client";
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as T from "three";
import type { PraxisProps } from "./PraxisSzenen";
import type { SpielPosition } from "@/lib/lernspieleTypen";
import {
  montageSchritte,
  montierbar,
  rinnenWasserweg,
  RINNEN_ROHRMASSSTAB,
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
function Brackets({ fall }: { fall: number }) {
  const top = 0.15 + (fall * 3) / 200;
  return (
    <>
      {[-2.7, -1.6, -0.5, 0.6, 1.7, 2.8].map((x) => (
        <group key={x}>
          <Pipe
            r={0.033}
            color="#376e81"
            points={[
              [x, top, -0.8],
              [x, 0.1 - (x * fall) / 200, -0.39],
              [x, -0.28 - (x * fall) / 200, -0.23],
              [x, -0.38 - (x * fall) / 200, 0],
              [x, -0.28 - (x * fall) / 200, 0.26],
              [x, 0.04 - (x * fall) / 200, 0.38],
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
      <Pipe
        color={accent}
        points={[
          [0, -0.55, 0],
          [0, -0.65, 0.16],
          [0, -0.65, 0.48],
          [0, -0.78, 0.65],
        ]}
      />
    </>
  );
}
function Downpipe({ length }: { length: number }) {
  return (
    <>
      <mesh
        position={[0, -0.65 - (length * RINNEN_ROHRMASSSTAB) / 2, 0.65]}
        castShadow
      >
        <cylinderGeometry
          args={[0.12, 0.12, length * RINNEN_ROHRMASSSTAB, 24, 1, true]}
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
          position={[0, -0.65 - length * RINNEN_ROHRMASSSTAB * t, 0.65]}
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
}: {
  p: PraxisProps;
  points: SpielPosition[];
  start?: number;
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
      const t = (u * 1.4 + i / 30) % 1;
      m.position.copy(curve.getPoint(t));
      m.quaternion.setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        curve.getTangent(t),
      );
    });
  });
  return (
    <group ref={group} visible={false}>
      {Array.from({ length: 30 }, (_, i) => (
        <mesh key={i} scale={[0.6, 1.65, 0.6]}>
          <sphereGeometry args={[0.038, 8, 6]} />
          <meshStandardMaterial
            color="#0a92dc"
            emissive="#095f9e"
            emissiveIntensity={0.12}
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
        data-scene-label="number"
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
      number === 4 ? 1.7 : number === 3 ? 0.8 : number === 1 ? 0.7 : 0.35,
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
      <group ref={ref} position={floor}>
        {children}
      </group>
      {animate && !valid && <NumberLabel number={inventoryNumber} />}
    </>
  );
}
export function RinnenWerkstatt(p: PraxisProps) {
  const v = p.variante,
    n = (key: string, fallback: number) =>
      Number((p.antwort.werte[key] ?? String(fallback)).replace(",", "."));
  const montage = v.station === 2 && v.felder.some((f) => f.id === "montage");
  const order = montage
      ? montageSchritte(p.antwort.werte.montage ?? "")
      : [1, 2, 3, 4],
    valid = montierbar(order);
  const g = v.station === 0 ? n("gefaelle", 20) : 20,
    st = v.station === 1 ? n("stutzen", 1.5) : 2.5,
    len = v.station === 1 ? n("rohr", 3) : 2.35;
  const h = (x: number) => 2.25 - ((x + 3) * g) / 200,
    axis = h(st),
    leaf = v.station === 2 && !montage ? n("laub", 0) : 0;
  const flow = rinnenWasserweg({
    gefaelle: g,
    stutzen: st,
    rohr: len,
    laub: leaf,
    halter: valid.includes(1),
    rinne: valid.includes(2),
    auslauf: valid.includes(3),
    fallrohr: valid.includes(4),
  });
  const marker = v.felder.find((f) => f.id === "stutzen")?.zielVon ?? 2.5;
  const targetLen = v.felder.find((f) => f.id === "rohr")?.zielVon ?? 2.35;
  return (
    <group>
      <Box at={[0, -0.25, 0]} size={[9, 0.45, 7]} color="#769a81" />
      <Box at={[0, 1.05, -1.3]} size={[6.3, 2.1, 1.2]} color="#eee2c6" />
      <Box
        at={[0, 2.75, -1.55]}
        size={[6.5, 0.15, 2.5]}
        color="#7a5245"
        rotation={[0.35, 0, 0]}
      />
      <RoofSurface />
      <Box at={[0, 2.5, -0.68]} size={[6.5, 0.3, 0.15]} color="#ad7545" />
      <Part
        p={p}
        animate={montage}
        number={1}
        order={order}
        target={[0, 2.55 - (g * 3) / 200, 0]}
      >
        <Brackets fall={g} />
      </Part>
      <Part
        p={p}
        animate={montage}
        number={2}
        order={order}
        target={[0, 2.55 - (g * 3) / 200, 0]}
      >
        <group rotation={[0, 0, -Math.atan(g / 200)]}>
          <Gutter hole={st} />
        </group>
      </Part>
      <Part
        p={p}
        animate={montage}
        number={3}
        order={order}
        target={[st, axis + 0.3, 0]}
      >
        <Outlet />
      </Part>
      <Part
        p={p}
        animate={montage}
        number={4}
        order={order}
        target={[st, axis + 0.3, 0]}
      >
        <Downpipe length={len} />
      </Part>
      {v.station === 1 && (
        <group
          position={[
            marker,
            h(marker) + 0.3 - 0.65 - targetLen * RINNEN_ROHRMASSSTAB,
            0.65,
          ]}
        >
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
        [-2.3, -0.8, 0.7, 2.2].map(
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
      <Water p={p} points={flow.punkte} start={montage ? 0.78 : 0} />
    </group>
  );
}
