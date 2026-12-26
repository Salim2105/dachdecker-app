"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { Html, Edges, RoundedBox } from "@react-three/drei";
import { useRef, type MutableRefObject } from "react";
import * as T from "three";
import { bewehrung, BODEN, OBERKANTE, RADIUS, STAEBE, QUER, STUETZEN, EINSTICHE, nadelweg, rampenwert } from "@/lib/lf04Beton";
import betonStyles from "./Beton.module.css";
import { useBau } from "./DetailWerkzeug";
import { Schornstein as Kaminbau, Reet as Reetbau } from "./SchornsteinUndReet";
import { Ablauf, Fensterbank } from "./AblaufUndFenster";
import { Solar as Modultisch, Wartung as Instandhaltung } from "./SolarUndWartung";
import { Metallschar } from "./Metallschar";
import { Fassadenschnitt } from "./Fassadenschnitt";
import { Vliesanschluss } from "./Vliesanschluss";
import { Schieferfeld } from "./Schieferfeld";
import { Daemmdach } from "./Daemmdach";
import { Putzwand } from "./Putzwand";
import { Holzwerkstatt } from "./Holzwerkstatt";
import { Moertelbett } from "./Moertelbett";
import { RinnenGriff as ModellGriff } from "./RinnenGriff";
import { BREITE, FUGE, SCHICHT, lotpendel, schichtlage, steinreihe } from "@/lib/lf03Mauer";
import { Deckfeld } from "./Deckfeld";
import { RinnenWerkstatt } from "./RinnenWerkstatt";
import {
  musterKarten,
  saegeblatt,
  werkstattMatte,
  ziegelProfil,
  type Struktur,
} from "./WerkstattMaterial";
import type {
  PraxisVariante,
  SpielBuehneProps,
  SpielPosition,
} from "@/lib/lernspieleTypen";

export interface PraxisProps extends SpielBuehneProps {
  variante: PraxisVariante;
  uhr: MutableRefObject<number>;
}
const C = {
  holz: "#b88750",
  holzhell: "#e2bd7c",
  metall: "#829eaf",
  ziegel: "#da6545",
  beton: "#b1b6b7",
  daemm: "#efcc63",
  blau: "#209fd3",
  harz: "#4daba9",
  gruen: "#59a983",
};
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
function n(p: PraxisProps, id: string, fallback = 0) {
  const raw = p.antwort.werte[id]?.trim();
  return raw &&
    /^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(raw) &&
    Number.isFinite(Number(raw.replace(",", ".")))
    ? Number(raw.replace(",", "."))
    : fallback;
}
function goal(p: PraxisProps, id: string, fallback = 0) {
  return p.variante.felder.find((f) => f.id === id)?.zielVon ?? fallback;
}
function has(p: PraxisProps, id: string, i: number, fallback = 0) {
  return (Math.round(n(p, id, fallback)) & (1 << i)) !== 0;
}
function bit(p: PraxisProps, id: string, i: number) {
  if (!p.variante.felder.some((f) => f.id === id)) return;
  p.onAktion({
    typ: "wert",
    feld: id,
    wert: String(Math.round(n(p, id)) ^ (1 << i)),
  });
}
function zeit(p: PraxisProps) {
  return p.reduziert ? Math.floor(p.uhr.current * 4) / 4 : p.uhr.current;
}
function werkzeugPunkt(
  p: PraxisProps,
  t: number,
  a: SpielPosition,
  b: SpielPosition,
  kind: string,
) {
  const f = p.variante.felder.find((f) => f.steuerung === "maske"),
    model = p.variante.modell;
  if (f && (["lf06", "lf10"].includes(model) || kind === "lupe")) {
    const count = Math.round(Math.log2(f.max + 1)),
      v = t * (count - 1),
      i = Math.floor(v),
      j = Math.min(count - 1, i + 1),
      frac = v - i;
    const punkt = (k: number): T.Vector3 => {
      const x = k % f.spalten,
        y = Math.floor(k / f.spalten);
      let pt: SpielPosition;
      if (kind === "lupe") {
        pt = tileAt(k, 3);
        return new T.Vector3(...pt)
          .applyAxisAngle(new T.Vector3(1, 0, 0), 0.43)
          .add(new T.Vector3(0, 2.2, 0));
      }
      if (model === "lf06")
        pt =
          f.id === "sauber"
            ? [-1.4 + x * 2.8, 1 + y * 2, 0.6]
            : [-2 + x * 1.33, 0.65 + y * 1.28, 0.6];
      else
        pt =
          f.id === "grund"
            ? [-1.5 + x * 3, 0.65, -0.7 + y * 1.4]
            : f.id === "blasen"
              ? [-1.7 + k * 1.7, 0.8, 0]
              : [-1.7 + x * 1.7, 0.7, -0.8 + y * 1.6];
      return new T.Vector3(...pt);
    };
    return punkt(i).lerp(punkt(j), frac);
  }
  return new T.Vector3(...a).lerp(new T.Vector3(...b), t);
}
function Mat({
  color,
  alpha = 1,
  struktur,
}: {
  color: string;
  alpha?: number;
  struktur?: Struktur;
}) {
  const metall = struktur === "stahl";
  const harz = color === C.harz;
  return (
    <meshStandardMaterial
      map={struktur ? musterKarten[struktur] : null}
      roughness={metall ? 0.33 : harz ? 0.28 : struktur === "ton" ? 0.59 : 0.82}
      metalness={metall ? 0.36 : 0}
      color={color}
      transparent={alpha < 1}
      opacity={alpha}
      side={T.DoubleSide}
    />
  );
}
function Block({
  at = [0, 0, 0],
  size = [1, 1, 1],
  color = C.holz,
  rot,
  alpha = 1,
  click,
  outline = false,
  struktur,
}: {
  at?: SpielPosition;
  size?: SpielPosition;
  color?: string;
  rot?: SpielPosition;
  alpha?: number;
  click?: () => void;
  outline?: boolean;
  struktur?: Struktur;
}) {
  const holz = color === C.holz || color === C.holzhell;
  const laengs = size[0] < Math.max(size[1], size[2]);
  const muster = struktur ?? (holz ? (laengs ? "laengsholz" : "holz") : undefined);
  return (
    <RoundedBox
      args={size}
      radius={Math.min(...size) * 0.14}
      smoothness={2}
      bevelSegments={2}
      position={at}
      rotation={rot}
      castShadow
      receiveShadow
      onClick={
        click
          ? (e) => {
              e.stopPropagation();
              click();
            }
          : undefined
      }
    >
      <Mat color={color} alpha={alpha} struktur={muster} />
      {outline && <Edges color="#253e4b" threshold={25} />}
    </RoundedBox>
  );
}
function Ball({
  at = [0, 0, 0],
  r = 0.1,
  color = C.blau,
  alpha = 1,
}: {
  at?: SpielPosition;
  r?: number;
  color?: string;
  alpha?: number;
}) {
  return (
    <mesh position={at} castShadow>
      <sphereGeometry args={[r, 12, 8]} />
      <Mat color={color} alpha={alpha} />
    </mesh>
  );
}
function Rod({
  a,
  b,
  r = 0.045,
  color = C.metall,
  struktur,
}: {
  a: SpielPosition;
  b: SpielPosition;
  r?: number;
  color?: string;
  struktur?: Struktur;
}) {
  const av = new T.Vector3(...a),
    bv = new T.Vector3(...b),
    d = bv.clone().sub(av);
  return (
    <mesh
      position={av.add(bv).multiplyScalar(0.5)}
      quaternion={new T.Quaternion().setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        d.clone().normalize(),
      )}
      castShadow
    >
      <cylinderGeometry args={[r, r, d.length(), r < 0.08 ? 12 : 24]} />
      <Mat color={color} struktur={struktur ?? (color === C.metall ? "stahl" : undefined)} />
    </mesh>
  );
}
function Label({
  at,
  children,
  textRef,
}: {
  at: SpielPosition;
  children: React.ReactNode;
  textRef?: MutableRefObject<HTMLSpanElement | null>;
}) {
  const canvas = useThree((s) => s.gl.domElement),
    content = useRef<HTMLSpanElement>(null);
  return (
    <Html
      position={at}
      center
      style={{ pointerEvents: "none" }}
      calculatePosition={(object, camera) => {
        const v = new T.Vector3()
            .setFromMatrixPosition(object.matrixWorld)
            .project(camera),
          w = canvas.clientWidth,
          h = canvas.clientHeight,
          cw = Math.min(content.current?.offsetWidth ?? 120, w - 12),
          ch = content.current?.offsetHeight ?? 25;
        return [
          clamp(((v.x + 1) * w) / 2, 6 + cw / 2, w - 6 - cw / 2),
          clamp(((1 - v.y) * h) / 2, 6 + ch / 2, h - 55 - ch / 2),
        ];
      }}
    >
      <span
        data-scene-label={
          typeof children === "number" || /^\d+(?: ✓)?$/.test(String(children))
            ? "number"
            : "text"
        }
        ref={(node) => {
          content.current = node;
          if (textRef) textRef.current = node;
        }}
        style={{
          display: "block",
          padding: "3px 5px",
          background: "#fff9e9ef",
          borderRadius: 5,
          font: "600 10px/1.25 system-ui",
          color: "#254654",
          whiteSpace: "normal",
          width: "max-content",
          maxWidth: 150,
        }}
      >
        {children}
      </span>
    </Html>
  );
}
function Base() {
  return (
    <>
      <directionalLight position={[5, 5, 6]} intensity={0.88} color="#e3f2ff" />
      <Block at={[0, -0.44, 0]} size={[9, 0.52, 7]} color="#25445c" />
      <Block at={[0, -0.15, 0]} size={[8.96, 0.06, 6.96]} color="#eeb763" />
      <Block at={[0, -0.06, 0]} size={[9, 0.12, 7]} color="#49677c" />
      <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[8.84, 6.84]} />
        <meshStandardMaterial map={werkstattMatte} color="#a6c8ce" roughness={0.94} />
      </mesh>
    </>
  );
}
function Build({
  p,
  i = 0,
  total = 4,
  children,
  at = [0, 0, 0],
}: {
  p: PraxisProps;
  i?: number;
  total?: number;
  children: React.ReactNode;
  at?: SpielPosition;
}) {
  const ref = useRef<T.Group>(null),
    enter = useRef(0),
    invalidate = useThree((s) => s.invalidate);
  useFrame((_, dt) => {
    if (!ref.current || document.hidden) return;
    let t =
      p.testSignal > 0
        ? clamp((zeit(p) - (i / Math.max(1, total - 1)) * 0.5) / 0.2, 0, 1)
        : 1;
    if (p.reduziert) t = p.testSignal > 0 ? Math.floor(t * 4) / 4 : 1;
    else if (p.testSignal === 0) {
      enter.current = Math.min(1, enter.current + Math.min(dt, 0.1) * 4);
      t = enter.current;
      if (t < 1) invalidate();
    }
    ref.current.visible = t > 0;
    ref.current.position.set(at[0], at[1] + (1 - t) * 1.2, at[2]);
  });
  return (
    <group ref={ref} position={at}>
      {children}
    </group>
  );
}
function Flow({
  p,
  points,
  color = C.blau,
  always = false,
  ab = 0.1,
}: {
  p: PraxisProps;
  points: SpielPosition[];
  color?: string;
  always?: boolean;
  ab?: number;
}) {
  const refs = useRef<(T.Mesh | null)[]>([]),
    curve = new T.CatmullRomCurve3(points.map((pt) => new T.Vector3(...pt)));
  useFrame(() => {
    for (let i = 0; i < refs.current.length; i++) {
      const m = refs.current[i];
      if (!m) continue;
      m.visible = (p.testSignal > 0 && zeit(p) > ab && zeit(p) < 1) || always;
      const phase = p.reduziert ? Math.floor(zeit(p) * 8) / 8 : zeit(p);
      const v = curve.getPoint(
        (Math.max(0, (phase - ab) / Math.max(0.1, 1 - ab)) * 1.7 + i * 0.13) %
          1,
      );
      m.position.copy(v);
    }
  });
  return (
    <>
      {Array.from({ length: 5 }, (_, i) => (
        <mesh
          key={i}
          ref={(r) => {
            refs.current[i] = r;
          }}
        >
          <sphereGeometry args={[0.075, 10, 6]} />
          <Mat color={color} />
        </mesh>
      ))}
    </>
  );
}
function Tool({
  p,
  kind,
  a,
  b,
}: {
  p: PraxisProps;
  kind:
    | "kelle"
    | "roller"
    | "saege"
    | "ruettler"
    | "klopfer"
    | "stift"
    | "mass"
    | "hammer"
    | "lupe";
  a: SpielPosition;
  b: SpielPosition;
}) {
  const ref = useRef<T.Group>(null);
  useFrame(() => {
    if (!ref.current) return;
    const time = p.reduziert ? Math.floor(zeit(p) * 8) / 8 : zeit(p);
    const t =
      p.testSignal > 0
        ? kind === "hammer" || kind === "saege"
          ? Math.sin(time * Math.PI * 4.5) * 0.5 + 0.5
          : clamp(time, 0, 1)
        : 0;
    ref.current.position.copy(werkzeugPunkt(p, t, a, b, kind));
    ref.current.rotation.z = kind === "kelle" ? Math.sin(time * 20) * 0.2 : 0;
  });
  return (
    <group ref={ref} position={a}>
      {kind === "lupe" ? (
        <>
          <mesh rotation={[-Math.PI / 3, 0, 0]}>
            <torusGeometry args={[0.34, 0.055, 10, 24]} />
            <Mat color="#425b6b" />
          </mesh>
          <Rod
            a={[0.25, -0.2, 0.1]}
            b={[0.7, -0.6, 0.3]}
            r={0.06}
            color="#ce974e"
          />
        </>
      ) : kind === "stift" ? (
        <>
          <Rod a={[0, 0, 0]} b={[0, 0.6, 0.15]} r={0.055} color="#ebbd4c" />
          <Ball r={0.04} color="#283e45" />
        </>
      ) : kind === "mass" ? (
        <>
          <Block size={[0.6, 0.1, 0.15]} color="#bdc9d0" />
          <Rod a={[-0.25, 0, 0]} b={[-0.25, -0.5, 0]} />
          <Rod a={[0.25, 0, 0]} b={[0.25, -0.5, 0]} />
        </>
      ) : kind === "hammer" ? (
        <>
          <Rod a={[0, 0, 0]} b={[0, 0.8, 0]} r={0.06} color={C.holz} />
          <Block at={[0, 0.8, 0]} size={[0.6, 0.2, 0.23]} color="#aebdc5" />
        </>
      ) : kind === "saege" ? (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0.08]} castShadow receiveShadow>
            <extrudeGeometry args={[saegeblatt, { depth: 0.04, bevelEnabled: false }]} />
            <Mat color="#d9e0e0" struktur="stahl" />
          </mesh>
          <Block at={[0.94, 0.02, -0.05]} size={[0.44, 0.17, 0.46]} color="#db9b3b" />
          <Rod a={[0.85,-0.09,0]} b={[0.85,0.12,0]} r={0.04} color={C.metall} />
        </>
      ) : kind === "roller" ? (
        <>
          <Rod a={[0, 0, 0]} b={[0, 0.7, 0.3]} color="#777f88" />
          <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.13, 0.13, 0.9, 12]} />
            <Mat color="#e3e8d3" />
          </mesh>
          <Block at={[0, 0.85, 0.3]} size={[0.18, 0.4, 0.18]} color="#e4863b" />
        </>
      ) : kind === "ruettler" ? (
        <>
          <Rod a={[0, -1, 0]} b={[0, 1.1, 0]} r={0.11} color="#697b87" />
          <Block at={[0, 1, 0]} size={[0.45, 0.3, 0.35]} color="#eabd45" />
        </>
      ) : kind === "klopfer" ? (
        <>
          <Block size={[1, 0.18, 0.65]} color="#c99855" />
          <Rod a={[0, 0, 0]} b={[0, 0.8, 0]} r={0.08} color="#765438" />
        </>
      ) : (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.55, 0.05, 3]} />
            <Mat color="#b8c9d3" />
          </mesh>
          <Rod a={[0, 0.1, 0]} b={[0, 0.5, 0.2]} color="#546776" />
          <Block at={[0, 0.5, 0.2]} size={[0.5, 0.18, 0.2]} color="#c28d51" />
        </>
      )}
    </group>
  );
}
const ziegelOptionen = {
  depth: 1.38, curveSegments: 4, bevelSegments: 1, bevelSize: 0.006, bevelThickness: 0.008,
};

function Tile({
  at,
  click,
  color = C.ziegel,
  cracked = false,
}: {
  at: SpielPosition;
  click?: () => void;
  color?: string;
  cracked?: boolean;
}) {
  return (
    <group position={at}>
      <mesh
        castShadow
        receiveShadow
        position={[0, 0, -0.69]}
        onClick={click ? (event) => {
          event.stopPropagation();
          click();
        } : undefined}
      >
        <extrudeGeometry args={[ziegelProfil, ziegelOptionen]} />
        <Mat color={color} struktur="ton" />
      </mesh>
      {cracked && (
        <>
          <Rod
            a={[-0.45, 0.17, -0.35]}
            b={[0.15, 0.17, 0.1]}
            color="#263f4a"
            r={0.04}
          />
          <Rod
            a={[0.15, 0.17, 0.1]}
            b={[0.3, 0.17, 0.45]}
            color="#263f4a"
            r={0.04}
          />
        </>
      )}
    </group>
  );
}
function Roof({ children }: { children?: React.ReactNode }) {
  return (
    <group position={[0, 1.7, 0]} rotation={[0.43, 0, 0]}>
      <Block size={[5.8, 0.15, 5.3]} color="#768e9a" />
      {[-2, 0, 2].map((x) => (
        <Block
          key={x}
          at={[x, -0.25, 0]}
          size={[0.16, 0.4, 5.4]}
          color={C.holz}
        />
      ))}
      {children}
    </group>
  );
}
const tileAt = (i: number, cols = 4): SpielPosition => [
  -(cols - 1) * 0.65 + (i % cols) * 1.3,
  0.2 + Math.floor(i / cols) * 0.04,
  1.85 - Math.floor(i / cols) * 1.25,
];

// LF2: lath layout, actually filled tile field, and a cut tile that separates.
function Ziegeldach(p: PraxisProps) {
  const s = p.variante.station,
    dist = n(p, "latte", 33.5) / 100,
    line = n(p, "schnitt", 62) / 100,
    rest = useRef<T.Group>(null),
    blade = useRef<T.Group>(null);
  useFrame(() => {
    if (rest.current)
      rest.current.position.x =
        3 + (p.testSignal > 0 ? T.MathUtils.smoothstep(zeit(p),.82,1)*.65 : 0);
    if (blade.current)
      blade.current.position.z = -1.42 + (p.testSignal > 0 ? T.MathUtils.smoothstep(zeit(p),.04,.8) * 2.84 : 0);
  });
  return (
    <>
      <Base />
      {s === 1 ? <>
        <Roof/>
        <Deckfeld p={p} maske={Math.round(n(p,"ziegel"))} wechsel={i=>bit(p,"ziegel",i)}/>
      </> : s === 0 ? (
        <Roof>
          {Array.from({ length: 11 }, (_, i) => (
            <Build key={i} p={p} i={i} total={11}>
              <Block
                at={[0, 0.13, 2.4 - i * dist]}
                size={[5.6, 0.1, 0.12]}
                color={C.holzhell}
              />
            </Build>
          ))}
          <Label at={[2, 0.5, 1]}>
            Lattenabstand {n(p, "latte", 33.5)} cm
          </Label>
          <Rod a={[-2.85,.21,2.4-goal(p,"latte")/10]} b={[2.85,.21,2.4-goal(p,"latte")/10]} r={.018} color="#fdb732"/>
        </Roof>
      ) : (
        <>
          <Block at={[0, 0.6, 0]} size={[6, 0.25, 3.3]} color={C.holz} />
          <group position={[-1, 0.9, 0]}>
            <Block
              at={[line * 1.5, 0, 0]}
              size={[line * 3, 0.18, 2.4]}
              color={C.ziegel} struktur="ton"
            />
            <Rod
              a={[line * 3, 0.2, -1.2]}
              b={[line * 3, 0.2, 1.2]}
              color="#ffe04c"
              r={0.035}
            />
            <Rod
              a={[(goal(p, "schnitt", 62) / 100) * 3, 0.25, -1.25]}
              b={[(goal(p, "schnitt", 62) / 100) * 3, 0.25, 1.25]}
              color="#316e9a"
              r={0.025}
            />
            <group ref={rest} position={[3, 0, 0]}>
              <Block
                at={[-(1 - line) * 1.5, 0, 0]}
                size={[(1 - line) * 3, 0.18, 2.4]}
                color="#d69783" struktur="ton"
              />
            </group>
            <group ref={blade} position={[line * 3, 0.3, -1.2]}>
              <Block
                at={[0, 0.3, 0]}
                size={[0.08, 0.65, 0.6]}
                color="#c4d1d8"
              />
              <Block
                at={[0, 0.7, 0]}
                size={[0.25, 0.2, 0.65]}
                color="#ecaa43"
              />
            </group>
          </group>
          <Label at={[0, 1.5, 1.6]}>Gelb: dein Anriss · Blau: Schablone</Label>
        </>
      )}
    </>
  );
}

// LF3 · Die geraden Schichten schließen mit passenden Endstücken ab.
function Mauerwerk(p: PraxisProps) {
  const s=p.variante.station;
  const versatz=n(p,"versatz"), winkel=n(p,"neigung");
  const lot=useRef<T.Group>(null);
  const bau=s===0?p:{...p,testSignal:0};
  const flucht=(i:number)=>s===2?schichtlage(i,winkel):0;
  useFrame(()=>{
    if(lot.current)lot.current.rotation.z=p.testSignal && !p.reduziert?lotpendel(zeit(p)):0;
  });
  return <>
    <Base/>
    {s===1 ? <Moertelbett p={p} maske={n(p,"moertel")}/> : <>
      {[0,1,2,3,4].map(reihe=>{
        const verschoben=reihe%2===1;
        const steine=steinreihe(verschoben?(s===0?versatz:50):0);
        const x=flucht(reihe);
        return <Build key={reihe} p={bau} i={reihe} total={5} at={[x,SCHICHT*reihe,0]}>
          <Block at={[0,.03,0]} size={[BREITE,.06,.63]} color="#c7c4af" struktur="moertel"/>
          {steine.map((stein,i)=><group key={i}>
            <Block at={[stein.x,.32,0]} size={[stein.breite,.52,.65]}
              color={verschoben?"#d8956e":"#c37955"} struktur="ton"/>
            {i>0 && <Block at={[stein.x-stein.breite/2-FUGE/2,.32,0]} size={[FUGE,.52,.62]}
              color="#c7c4af" struktur="moertel"/>}
          </group>)}
        </Build>;
      })}
      {s===0 ? <>
        <ModellGriff p={p} feld="versatz" ort={[-1.65+versatz*.011,2.88,.4]} wert={versatz} achse={[1,0,0]}/>
        <Label at={[0,3.35,0]}>Versatz {versatz.toLocaleString("de-DE")} %</Label>
      </> : <>
        <ModellGriff p={p} feld="neigung" ort={[flucht(4),2.85,.35]} wert={winkel} achse={[-1,0,0]}/>
        <Rod a={[3.56,0,-.52]} b={[3.56,3.96,-.52]} r={.063} color="#405964"/>
        <Rod a={[3.56,3.96,-.52]} b={[3.56,3.96,.5]} r={.063} color="#405964"/>
        <group ref={lot} position={[3.56,3.96,.5]}>
          <Rod a={[0,0,0]} b={[0,-3.45,0]} r={.021} color="#ffbc36"/>
          <mesh position={[0,-3.63,0]} rotation={[Math.PI,0,0]}>
            <coneGeometry args={[.145,.36,20]}/><Mat color="#31495a" struktur="stahl"/>
          </mesh>
        </group>
        {[0,4].map(i=><Rod key={i} a={[BREITE/2+flucht(i),.32+i*SCHICHT,.35]}
          b={[3.56,.32+i*SCHICHT,.35]} r={.018} color="#177e86"/>)}
        <Label at={[3.56,4.35,.5]}>Lot ausschwingen lassen</Label>
      </>}
    </>}
  </>;
}
function Beton(p: PraxisProps) {
  const s=p.variante.station;
  const mm=n(p,"deckung",10);
  const lage=bewehrung(s===0?mm:30);
  const maske=n(p,"verdichtet");
  const folie=n(p,"folie")===1, feucht=n(p,"feuchte")===1;
  const guss=useRef<T.Group>(null), nadel=useRef<T.Group>(null);
  const luft=useRef<(T.Group|null)[]>([]);
  const bahn=useRef<T.Group>(null), rolle=useRef<T.Group>(null);
  const pflege=useRef<T.Group>(null);
  const canvas=useThree(state=>state.gl.domElement);
  useFrame(()=>{
    const t=p.testSignal ? (p.reduziert?Math.floor(p.uhr.current*16)/16:p.uhr.current) : 1;
    if(guss.current){
      const h=s===0?rampenwert(t,.64,.98):1;
      guss.current.visible=h>0;
      guss.current.scale.y=Math.max(.001,h);
    }
    if(nadel.current){
      const weg=nadelweg(maske, t);
      nadel.current.position.set(weg.x,weg.y,weg.z);
      for(const [i,g] of luft.current.entries()){
        if(!g)continue;
        const rest=weg.luft[i];
        g.visible=rest>0;
        g.scale.setScalar(Math.max(.001,rest));
        g.position.y=OBERKANTE+(1-rest)*.13;
      }
    }
    if(bahn.current && rolle.current){
      const f=folie?rampenwert(t,.2,.62):0;
      bahn.current.scale.x=Math.max(.001,f);
      bahn.current.visible=f>0;
      rolle.current.visible=f<1;
      rolle.current.position.x=-3.13+6.26*f;
      rolle.current.rotation.z=-f*34;
    }
    if(pflege.current)pflege.current.visible=feucht&&t>=.66;
  });
  return <>
    <Base/>
    <Block at={[0,BODEN/2,0]} size={[6.3,BODEN,4.3]} color={C.holz}/>
    {[-1,1].map(k=><group key={k}>
      <Block at={[k*3.075,.68,0]} size={[.15,1.12,4]} color={C.holz}/>
      {(s!==0||k<0)&&<Block at={[0,.68,k*2.075]} size={[6.3,1.12,.15]} color={C.holzhell}/>}
    </group>)}
    {s===0 && <>
      {STUETZEN.flatMap(x=>[-1.28,1.28].map(z=>
        <Block key={x+":"+z} at={[x,BODEN+lage.hoehe/2,z]} size={[.35,lage.hoehe,.28]} color="#22897f"/>))}
      {STAEBE.map(x=><Rod key={x} a={[x,lage.achse,-1.82]} b={[x,lage.achse,1.82]} r={RADIUS} color="#324c63" struktur="stahl"/>)}
      {QUER.map(z=><Rod key={z} a={[-2.8,lage.quer,z]} b={[2.8,lage.quer,z]} r={RADIUS} color="#667a88" struktur="stahl"/>)}
      <Rod a={[0,BODEN,1.94]} b={[0,lage.unten,1.94]} r={.024} color="#ffac29"/>
      {[BODEN,lage.unten].map(y=><Rod key={y} a={[-.19,y,1.94]} b={[.19,y,1.94]} r={.022} color="#ffac29"/>)}
      <ModellGriff p={p} feld="deckung" ort={[-1.8,lage.achse,1.4]} wert={mm} achse={[0,1,0]}/>
    </>}
    <group ref={guss} position={[0,BODEN,0]}>
      <Block at={[0,.56,0]} size={[6,1.12,4]} color={C.beton} struktur="moertel" alpha={s===0?.25:1}/>
    </group>
    {s===1 && <>
      {EINSTICHE.map(([x,z],i)=>{
        const aktiv=!!(maske&(1<<i));
        return <group key={i} position={[x,0,z]}>
          <group ref={g=>{luft.current[i]=g;}} position={[0,OBERKANTE,0]}>
            {[-1.03,-.89,.91,1.05].map((u,j)=><Ball key={j} at={[u,.015,j%2?.29:-.24]} r={j%2?.11:.08} color="#47555e"/>)}
          </group>
          <mesh rotation={[-Math.PI/2,0,0]} position={[0,OBERKANTE+.012,0]} onClick={e=>{e.stopPropagation();bit(p,"verdichtet",i);}}>
            <ringGeometry args={[.45,.52,40]}/><meshBasicMaterial color={aktiv?"#136053":"#aa481a"}/>
          </mesh>
          <Html center position={[0,OBERKANTE+.03,0]} zIndexRange={[5,4]} calculatePosition={(o,c)=>{
            const v=new T.Vector3().setFromMatrixPosition(o.matrixWorld).project(c);
            return [(1+v.x)*canvas.clientWidth/2,(1-v.y)*canvas.clientHeight/2];
          }}>
            <button type="button" className={betonStyles.punkt} aria-label={"Rüttelnadel an Stelle "+(i+1)}
              aria-pressed={aktiv} onClick={e=>{e.stopPropagation();bit(p,"verdichtet",i);}}>{i+1}{aktiv?" ✓":""}</button>
          </Html>
        </group>;
      })}
      <Block at={[3.77,.09,0]} size={[.91,.18,1]} color={C.holz}/>
      <Rod a={[3.77,.18,0]} b={[3.77,1.58,0]} r={.13} color="#455e6d"/>
      <Rod a={[3.77,1.58,0]} b={[3.77,1.64,0]} r={.19} color="#dd9137"/>
      <group ref={nadel}>
        <Rod a={[0,0,0]} b={[0,1.42,0]} r={.092} struktur="stahl"/>
        <Rod a={[0,1.42,0]} b={[0,2.1,0]} r={.068} color="#293b44"/>
        <Rod a={[0,1.58,0]} b={[0,1.93,0]} r={.125} color="#ff982e"/>
      </group>
    </>}
    {s===2 && <>
      <group ref={pflege}>
        <Block at={[0,1.247,0]} size={[5.98,.012,3.98]} color="#528295" struktur="moertel"/>
      </group>
      <group ref={bahn} position={[-3.13,1.27,0]}>
        <Block at={[3.13,0,0]} size={[6.26,.025,4.25]} color="#8ad6ec" alpha={.49}/>
        {[-2.05,2.05].map(z=><Block key={z} at={[3.13,.015,z]} size={[6.26,.025,.085]} color="#1e8497"/>)}
      </group>
      <group ref={rolle} position={[-3.13,1.46,0]}>
        <Rod a={[0,0,-2.14]} b={[0,0,2.14]} r={.18} color="#91c6cf"/>
        <Rod a={[0,0,-2.26]} b={[0,0,2.26]} r={.075} color={C.holz}/>
        <Rod a={[.18,0,-2.1]} b={[.18,0,2.1]} r={.018} color="#18769b"/>
      </group>
    </>}
  </>;
}
function Holz(p: PraxisProps) {
  // Gespeicherte Einzelaufträge der früheren Fassung behalten ihre Bedienung.
  if ((p.variante.station===0 && p.variante.felder[0]?.max===85) ||
      (p.variante.station===1 && !("schnittmass" in p.antwort.werte))) return <HolzArchiv {...p}/>;
  return <><Base/><Holzwerkstatt p={p}/></>;
}
function HolzArchiv(p: PraxisProps) {
  const s = p.variante.station,
    x = -3 + (n(p, "anriss", 62) / 100) * 6,
    cut = n(p, "saege") / 100,
    saw = useRef<T.Group>(null),
    rest = useRef<T.Group>(null),
    invalidate = useThree((s) => s.invalidate);
  useFrame((_, dt) => {
    if (!saw.current || document.hidden) return;
    const target =
      p.testSignal > 0
        ? Math.sin(zeit(p) * Math.PI * 4.5) * 0.4
        : Math.sin(cut * Math.PI * 4.5) * 0.4;
    saw.current.position.z = p.reduziert
      ? target
      : T.MathUtils.damp(saw.current.position.z, target, 12, Math.min(dt, 0.1));
    if (Math.abs(saw.current.position.z - target) > 0.002) invalidate();
    if (rest.current) {
      const end = cut >= 1 && (p.testSignal === 0 || zeit(p) > 0.7) ? 0.65 : 0;
      rest.current.position.z = p.reduziert
        ? end
        : T.MathUtils.damp(rest.current.position.z, end, 10, Math.min(dt, 0.1));
      if (Math.abs(rest.current.position.z - end) > 0.002) invalidate();
    }
  });
  return (
    <>
      <Base />
      <Block at={[0, 0.5, 0]} size={[7, 0.15, 3]} color="#7e9a9f" />
      {s === 1 ? (
        <>
          <Block
            at={[-1.1, 1, 0]}
            size={[3.8, 0.7, 1.1]}
            color={C.holzhell}
            outline
          />
          <group ref={rest}>
            <Block
              at={[1.9, 1, 0]}
              size={[2.2, 0.7, 1.1]}
              color={C.holzhell}
              outline
            />
          </group>
        </>
      ) : (
        <Block
          at={[0, 1 + (s === 2 ? n(p, "abstand") / 80 : 0), 0]}
          size={[6, 0.7, 1.1]}
          color={C.holzhell}
          outline
        />
      )}
      {[-2, 2].map((k) => (
        <Block
          key={k}
          at={[k, 0.6 + (s === 2 ? n(p, "abstand") / 80 / 2 : 0), 0]}
          size={[0.35, 0.1 + (s === 2 ? n(p, "abstand") / 80 : 0), 1.1]}
          color="#758b8f"
        />
      ))}
      {s === 0 && (
        <>
          <Rod a={[x, 1.4, -0.7]} b={[x, 1.4, 0.7]} color="#273e4b" r={0.025} />
          <Block at={[x, 1.5, -0.65]} size={[0.08, 0.3, 1.5]} color="#a1b8c5" struktur="stahl" />
          <Label at={[x, 2, 0.5]}>{n(p, "anriss")} cm ab linker Kante</Label>
          <Tool p={p} kind="stift" a={[x, 1.45, -0.6]} b={[x, 1.45, 0.6]} />
        </>
      )}
      {s === 1 && (
        <>
          {n(p, "gespannt") === 1 &&
            [-1, 1].map((k) => (
              <group key={k}>
                <Block
                  at={[k * 1.8, 1, -0.7]}
                  size={[0.18, 1, 0.18]}
                  color="#317f92"
                />
                <Block
                  at={[k * 1.8, 1.5, -0.25]}
                  size={[0.18, 0.12, 0.9]}
                  color="#317f92"
                />
              </group>
            ))}
          <group ref={saw} position={[0.8, 1.5, 0]}>
            {n(p, "gespannt") === 1 && (
              <Tool p={p} kind="saege" a={[0, 0, 0]} b={[0, 0, 0.05]} />
            )}
          </group>
          <Block
            at={[0.8, 1.37, 0]}
            size={[0.04, 0.06, 0.1 + cut]}
            color="#453d35"
          />
          <Label at={[0, 2.4, 0]}>Schnittfortschritt {n(p, "saege")} %</Label>
        </>
      )}
      {s === 2 && (
        <>
          <Block
            at={[0, 0.61, 0]}
            size={[6, 0.03, 1.4]}
            color="#359ec9"
            alpha={0.55}
          />
          <Label at={[0, 2.2, 0]}>
            Abstand zur nassen Fläche: {n(p, "abstand")} mm
          </Label>
          <Flow
            p={p}
            points={[
              [-2.8, 0.65, 0],
              [0, 0.65, 0],
              [2.8, 0.65, 0],
            ]}
          />
        </>
      )}
    </>
  );
}
function Putz(p: PraxisProps) {
  const {gl}=useThree();
  const dicke = n(p,"dicke",10);
  const tiefe = .048*dicke;
  const s = p.variante.station;
  return (
    <>
      <Base />
      <Block at={[0, 2, 0]} size={[5.7, 4, 0.4]} color="#9c9e93" struktur="putz" />
      {"haftprobe" in p.antwort.werte ? <Putzwand p={p}/> : s === 0 ? (
        Array.from({ length: 4 }, (_, i) => (
          <group key={i} position={[-1.98 + (i % 2) * 3.96, 3.28 - Math.floor(i / 2) * 2.56, 0]}>
          <Block
            at={[0,0,.25]}
            size={[1.30,1.26,.1]}
            color={has(p, "sauber", i) ? "#bdbbb0" : "#554b41"} struktur="putz"
            click={() => bit(p, "sauber", i)}
          />
          <Html center calculatePosition={(o,c)=>{
            const v=new T.Vector3().setFromMatrixPosition(o.matrixWorld).project(c);
            return [(v.x+1)*gl.domElement.clientWidth/2,(1-v.y)*gl.domElement.clientHeight/2];
          }} position={[0,0,.32]} zIndexRange={[4,3]} style={{pointerEvents:"none"}}>
            <span style={{display:"inline-block",whiteSpace:"nowrap",fontWeight:700,fontSize:13,color:"white",background:has(p,"sauber",i)?"#07614b":"#472b1f",borderRadius:6,padding:4}}>{i+1}{has(p,"sauber",i)?" ✓":""}</span>
          </Html>
          </group>
        ))
      ) : s === 1 ? (
        Array.from({ length: 12 }, (_, i) => (
          <Build key={i} p={p} i={i} total={12}>
            <Block
              at={[-2 + (i % 4) * 1.33, 0.65 + Math.floor(i / 4) * 1.28, 0.3]}
              size={[1.29, 1.24, has(p, "putz", i) ? 0.13 : 0.03]}
              color={has(p, "putz", i) ? "#f0dec0" : "#9c9e93"} struktur="moertel"
              click={() => bit(p, "putz", i)}
            />
          </Build>
        ))
      ) : (
        <>
          <Block
            at={[0,2,.2+tiefe/2]}
            size={[5.7,4,tiefe]}
            color="#f0d7b3" struktur="putz"
          />
          <Block at={[3.04,1.7,.8]} size={[.09,.16,1.52]} color="#e8ac36"/>
          {Array.from({length:26},(_,i)=><Block key={i} at={[3.1,1.79,.2+i*.048]}
            size={[.02,i%5===0?.19:.09,.013]} color="#283441"/>)}
          <Block at={[3,2,.18]} size={[.24,.55,.04]} color="#27333d"/>
          <Block at={[3,2,.22+tiefe]} size={[.24,.55,.04]} color="#00786c"/>
          <ModellGriff p={p} feld="dicke" ort={[3.12,2.26,.22+tiefe]} wert={dicke} achse={[0,0,1]}/>
        </>
      )}
      {s < 2 && !("haftprobe" in p.antwort.werte) && (
        <Tool p={p} kind="kelle" a={[-2, 1, 0.65]} b={[2, 3.4, 0.65]} />
      )}
    </>
  );
}
function Channel({
  tilt = 0,
  children,
}: {
  tilt?: number;
  children?: React.ReactNode;
}) {
  return (
    <group rotation={[0, 0, tilt]}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.5, 0.5, 6, 20, 1, true, Math.PI, Math.PI]} />
        <Mat color="#98b8c4" struktur="stahl" />
      </mesh>
      {[-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((x) => (
        <Rod key={x} a={[x, -0.35, -0.3]} b={[x, 0.7, -0.8]} color="#637d89" />
      ))}
      {children}
    </group>
  );
}
function Daemmung(p: PraxisProps) {
  if (p.daemmplan) return <><Base/><Daemmdach p={p} plan={p.daemmplan}/></>;
  const s = p.variante.station,
    thick = n(p, "daemmstaerke", 18) / 100;
  return (
    <>
      <Base />
      <Roof>
        {[-2, -0.7, 0.7, 2].map((x) => (
          <Block
            key={x}
            at={[x, 0.2, 0]}
            size={[0.14, 0.5, 5]}
            color={C.holz}
          />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <Block
            key={i}
            at={[-1.35 + (i % 3) * 1.35, 0.17, 0.9 - Math.floor(i / 3) * 2]}
            size={[1.18, s === 2 ? thick * 2.5 : 0.3, 2]}
            alpha={s === 0 && !has(p, "daemmung", i) ? 0.18 : 1}
            color={s === 0 && !has(p, "daemmung", i) ? "#8a6c50" : C.daemm} struktur="daemmstoff"
            click={s === 0 ? () => bit(p, "daemmung", i) : undefined}
          />
        ))}
        {s === 1 && (
          <>
            <Block
              at={[0, 0.55, 0]}
              size={[5.6, 0.035, 4.8]}
              color="#d2e4df"
              alpha={0.7}
            />
            {Array.from({ length: 4 }, (_, i) => (
              <Build key={i} p={p} i={i}>
                <Block
                  at={[-1.95 + i * 1.3, 0.6, 0]}
                  size={[0.16, 0.035, 4.7]}
                  color={has(p, "luftdicht", i) ? "#efba3e" : "#64594c"}
                  click={() => bit(p, "luftdicht", i)}
                />
              </Build>
            ))}
          </>
        )}
        {s !== 1 &&
          [0, 1, 2].map((i) => (
            <Flow
              key={"warm" + i}
              p={p}
              color="#eab64b"
              points={[
                [-1.5 + i * 1.5, -0.2, 0],
                [-1.5 + i * 1.5, 0.3, 0],
                [-1.5 + i * 1.5, 0.8, 0],
              ]}
            />
          ))}
        {Array.from(
          { length: s === 1 ? 4 : 6 },
          (_, i) =>
            ((s === 0 && !has(p, "daemmung", i)) ||
              (s === 1 && !has(p, "luftdicht", i))) && (
              <Flow
                key={i}
                p={p}
                color="#ef7248"
                points={[
                  [-2 + i * 0.8, -0.3, 1],
                  [-2 + i * 0.8, 0.9, 1],
                  [-2 + i * 0.8, 2, 1],
                ]}
              />
            ),
        )}
      </Roof>
      {s === 2 && (
        <Label at={[0, 3.8, 0]}>
          U-Modell: {(1 / (0.17 + thick / 0.035)).toFixed(3)} W/(m²K)
        </Label>
      )}
    </>
  );
}
function Schiefer(p: PraxisProps) {
  if(p.schieferplan) return <><Base/><Schieferfeld p={p} plan={p.schieferplan}/></>;
  const s = p.variante.station,
    dir = n(p, "richtung", 1),
    slope = (n(p, "steigung", 10) * Math.PI) / 180;
  return (
    <>
      <Base />
      {s < 2 ? (
        <Roof>
          {Array.from({ length: 3 }, (_, r) =>
            Array.from({ length: 5 }, (_, c) => (
              <Build key={r + "-" + c} p={p} i={r} total={3}>
                <Block
                  at={[
                    -2.2 + c * 1.1 + dir * r * 0.13,
                    0.2 + r * 0.035,
                    1.6 - r * 1.1 + c * Math.sin(slope) * 0.7,
                  ]}
                  size={[1.2, 0.09, 1.6]}
                  color={r % 2 ? "#546878" : "#40586b"} struktur="schiefer"
                  rot={[0, dir * 0.06, 0]}
                  outline
                />
              </Build>
            )),
          )}
          <Flow
            p={p}
            points={[
              [0, 0.6, -2],
              [dir * 0.4, 0.5, 0],
              [dir * 0.8, 0.4, 2.5],
            ]}
          />
        </Roof>
      ) : (
        <>
          <Block at={[0, 0.4, 0]} size={[5, 0.3, 3.8]} color={C.holz} />
          <Block
            at={[0, 0.62, 0]}
            size={[3, 0.12, 3]}
            color="#435e72" struktur="schiefer"
            outline
          />
          <Block
            at={[0, 0.7, -1]}
            size={[3, 0.08, 1]}
            color="#8196a4"
            alpha={0.6}
          />
          <Ball
            at={[
              -1.5 + (n(p, "nagelx", 50) / 100) * 3,
              0.83,
              1.5 - (n(p, "nagely", 30) / 100) * 3,
            ]}
            r={0.1}
            color="#ffd243"
          />
          <Ball
            at={[-1.5 + (goal(p, "nagelx", 35) / 100) * 3, 0.8, -0.75]}
            r={0.055}
            color="#e87553"
          />
          <Tool
            p={p}
            kind="hammer"
            a={[
              -1.5 + (n(p, "nagelx", 50) / 100) * 3,
              1.1,
              1.5 - (n(p, "nagely", 30) / 100) * 3,
            ]}
            b={[
              -1.5 + (n(p, "nagelx", 50) / 100) * 3,
              0.85,
              1.5 - (n(p, "nagely", 30) / 100) * 3,
            ]}
          />
          <Label at={[0, 1.4, 2]}>
            Gelber Punkt: deine Befestigung · geschützter Streifen oben
          </Label>
        </>
      )}
    </>
  );
}
function Fluessig(p: PraxisProps) {
  if(p.anschluss)return <><Base/><Vliesanschluss p={p} plan={p.anschluss}/></>;
  const s = p.variante.station,
    coverage = n(p, "vlies", 100) / 100;
  return (
    <>
      <Base />
      <Block at={[0, 0.1, 0]} size={[6, 0.2, 4]} color="#879b9e" struktur="moertel" />
      <Block at={[0, 1.2, -1.8]} size={[6, 2.2, 0.2]} color="#a7b4b0" struktur="moertel" />
      {s === 0 ? (
        Array.from({ length: 4 }, (_, i) => (
          <Block
            key={i}
            at={[-1.5 + (i % 2) * 3, 0.25, -0.7 + Math.floor(i / 2) * 1.4]}
            size={[2.5, 0.06, 1.1]}
            color={has(p, "grund", i) ? "#a6bbb7" : "#5e685f"}
            click={() => bit(p, "grund", i)}
          />
        ))
      ) : (
        <>
          {Array.from({ length: 6 }, (_, i) => (
            <Build key={i} p={p} i={i} total={6}>
              <Block
                at={[-1.7 + (i % 3) * 1.7, 0.3, -0.8 + Math.floor(i / 3) * 1.6]}
                size={[1.6 * coverage, 0.055, 1.5]}
                color={s === 1 && !has(p, "harz", i) ? "#faf0d2" : C.harz}
                click={s === 1 ? () => bit(p, "harz", i) : undefined}
              />
            </Build>
          ))}
          <Block at={[0, 0.65, -1.65]} size={[5.3, 0.9, 0.06]} color={C.harz} />
          {s === 2 && (
            <>
              <Block
                at={[0, 0.37, 0]}
                size={[5.2, 0.015, 3.2]}
                color={C.harz}
                alpha={n(p, "deckharz", 20) / 100}
              />
              {Array.from(
                { length: 3 },
                (_, i) =>
                  has(p, "blasen", i, 7) && (
                    <mesh
                      key={i}
                      position={[-1.7 + i * 1.7, 0.4, 0]}
                      onClick={(e) => {
                        e.stopPropagation();
                        bit(p, "blasen", i);
                      }}
                    >
                      <sphereGeometry
                        args={[0.27, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]}
                      />
                      <Mat color="#d6ddc8" />
                    </mesh>
                  ),
              )}
            </>
          )}
        </>
      )}
      <Tool
        p={p}
        kind={s === 0 ? "kelle" : "roller"}
        a={[-2, 0.65, -0.6]}
        b={[2, 0.65, 0.7]}
      />
      <Flow
        p={p}
        points={[
          [0, 2, -1.5],
          [0, 0.5, -1.4],
          [0, 0.48, 1.8],
          [0, -0.3, 2.4],
        ]}
      />
    </>
  );
}
function Fassade(p: PraxisProps) {
  if(p.fassade)return <><Base/><Fassadenschnitt p={p} plan={p.fassade}/></>;
  const s = p.variante.station,
    gap = n(p, "luftspalt", 30) / 45,
    open = n(p, "unten") == 1 && n(p, "oben") == 1,
    bau = s === 0 ? p : { ...p, testSignal: 0 };
  return (
    <>
      <Base />
      <Block at={[0, 2, -0.8]} size={[5.4, 4, 0.4]} color="#b3a999" struktur="moertel" />
      <Block at={[0, 2, -0.47]} size={[5.3, 3.9, 0.25]} color={C.daemm} struktur="daemmstoff" />
      {Array.from(
        { length: 4 },
        (_, i) =>
          (s !== 0 || has(p, "anker", i)) && (
            <Build key={i} p={bau} i={i}>
              <Rod
                a={[-1.8 + (i % 2) * 3.6, 0.8 + Math.floor(i / 2) * 2.4, -0.9]}
                b={[
                  -1.8 + (i % 2) * 3.6,
                  0.8 + Math.floor(i / 2) * 2.4,
                  0.5 + gap,
                ]}
                r={0.07}
                color="#678897" struktur="stahl"
              />
            </Build>
          ),
      )}
      {s !== 0 && (
        <>
          <Block
            at={[0, 2, 0.15 + gap]}
            size={[5.3, 3.5, 0.12]}
            color="#619aa9"
            alpha={0.68}
          />
          <Block
            at={[0, 0.2, 0.1 + gap / 2]}
            size={[5.4, 0.18, 0.2 + gap]}
            color={n(p, "unten", s === 2 ? 0 : 1) ? "#83c49e" : "#664f3e"}
            click={
              s === 2
                ? () =>
                    p.onAktion({
                      typ: "wert",
                      feld: "unten",
                      wert: String(1 - n(p, "unten")),
                    })
                : undefined
            }
          />
          <Block
            at={[0, 3.9, 0.1 + gap / 2]}
            size={[5.4, 0.18, 0.2 + gap]}
            color={n(p, "oben", s === 2 ? 0 : 1) ? "#83c49e" : "#664f3e"}
            click={
              s === 2
                ? () =>
                    p.onAktion({
                      typ: "wert",
                      feld: "oben",
                      wert: String(1 - n(p, "oben")),
                    })
                : undefined
            }
          />
          <Flow
            p={p}
            color="#e8bc56"
            points={
              open || s === 1
                ? [
                    [0, 0.1, 0.1 + gap / 2],
                    [0, 2, 0.1 + gap / 2],
                    [0, 4.5, 0.1 + gap / 2],
                  ]
                : [
                    [0, 0.1, 0.1 + gap / 2],
                    [0, 0.7, 0.1 + gap / 2],
                    [0.6, 0.7, 0.1 + gap / 2],
                  ]
            }
          />
        </>
      )}
      {s === 0 &&
        Array.from(
          { length: 4 },
          (_, i) =>
            !has(p, "anker", i) && (
              <Ball
                key={i}
                at={[-1.8 + (i % 2) * 3.6, 0.8 + Math.floor(i / 2) * 2.4, -0.2]}
                r={0.15}
                color="#ecbc44"
              />
            ),
        )}
      <Label at={[3, 2.2, 1]}>Wand → Dämmung → Luft → Bekleidung</Label>
    </>
  );
}
function Metall(p: PraxisProps) {
  if(p.schar)return <><Base/><Metallschar p={p} schar={p.schar}/></>;
  return <MetallArchiv {...p}/>;
}
function MetallArchiv(p: PraxisProps) {
  const s = p.variante.station,
    angle = (n(p, "winkel", 90) * Math.PI) / 180,
    moving = useRef<T.Group>(null),
    bend = useRef<T.Group>(null);
  useFrame(() => {
    if (bend.current)
      bend.current.rotation.x =
        angle * (s === 0 && p.testSignal > 0 ? clamp(zeit(p) * 2, 0, 1) : 1);
    if (moving.current)
      moving.current.scale.x =
        1 + (s === 2 && p.testSignal > 0 ? zeit(p) * 0.22 : 0);
  });
  return (
    <>
      <Base />
      <Block at={[0, 0.35, 0]} size={[6, 0.6, 3.5]} color={C.holz} />
      <group ref={moving}>
        <Block at={[0, 0.7, 0]} size={[5.5, 0.06, 2.6]} color="#8faebe" struktur="stahl" />
        <group ref={bend} position={[0, 0.7, -1.3]} rotation={[angle, 0, 0]}>
          <Block
            at={[0, 0.03, -0.35]}
            size={[5.5, 0.06, 0.7]}
            color="#a9c2cc" struktur="stahl"
          />
        </group>
      </group>
      {s === 1 &&
        Array.from({ length: 5 }, (_, i) => (
          <Build key={i} p={p} i={i} total={5} at={[-2.2 + i * 1.1, 0.85, 0.8]}>
            <Block
              size={[0.25, 0.3, 0.6]}
              color={n(p, "fest", 1) === i + 1 ? "#e68b50" : "#4fa7ad"}
              click={() =>
                p.onAktion({ typ: "wert", feld: "fest", wert: String(i + 1) })
              }
            />
            <Label at={[0, 0.6, 0]}>{i + 1}</Label>
          </Build>
        ))}
      {s === 2 && (
        <>
          <Block
            at={[3 + n(p, "gleitweg") / 10, 0.9, 0]}
            size={[0.1, 0.6, 2.7]}
            color="#e7ad45"
          />
          <Label at={[0, 2.2, 0]}>
            Längenzunahme beim Erwärmen · Bewegung deutlich überhöht
          </Label>
        </>
      )}
      {s === 0 && (
        <Label at={[0, 2, 0]}>Aufkantung {n(p, "winkel", 20)}°</Label>
      )}
    </>
  );
}
function Schornstein(p: PraxisProps) {
  const s = p.variante.station;
  return (
    <>
      <Base />
      <Roof>
        <Block
          at={[0, 1.3, 0]}
          size={[1.5, 2.8, 1.4]}
          color="#bd8969" struktur="ton"
          outline
        />
        {Array.from({ length: 6 }, (_, i) => (
          <Block
            key={i}
            at={[0, 0.15 + i * 0.4, 0.715]}
            size={[1.5, 0.025, 0.025]}
            color="#d5b795"
          />
        ))}
        {s === 0 && (
          <Build p={p}>
            <Block
              at={[0, 0.2, 1.2]}
              size={[2.3, 0.08, n(p, "schuerze", 50) / 50]}
              color="#a5bbc7" struktur="stahl"
            />
          </Build>
        )}
        {s === 1 &&
          Array.from(
            { length: 6 },
            (_, i) =>
              has(p, "nocken", i) && (
                <Build key={i} p={p} i={i} total={6}>
                  <Block
                    at={[
                      (i % 2 ? 1 : -1) * 0.85,
                      0.25 + Math.floor(i / 2) * 0.04,
                      0.7 - Math.floor(i / 2) * 0.6,
                    ]}
                    size={[0.55, 0.25, 0.85]}
                    color="#8eafbf" struktur="stahl"
                  />
                </Build>
              ),
          )}
        {s === 2 && (
          <Block
            at={[0, 0.2, -1]}
            size={[2.5, 0.1, 0.8]}
            rot={[0, 0, -n(p, "ruecken") * 0.025]}
            color="#8eafbf" struktur="stahl"
          />
        )}
        <Flow
          p={p}
          ab={s < 2 ? 0.7 : 0.1}
          points={
            s === 2 && n(p, "ruecken") == 0
              ? [
                  [0, 0.7, -2],
                  [0, 0.4, -0.8],
                  [0, -1, -0.6],
                ]
              : [
                  [0, 0.7, -2],
                  [1, 0.4, -1],
                  [1, 0.4, 1],
                  [0, 0.4, 2.4],
                ]
          }
        />
      </Roof>
    </>
  );
}
function Bundle({
  at,
  dark = false,
  bent = false,
  click,
}: {
  at: SpielPosition;
  dark?: boolean;
  bent?: boolean;
  click?: () => void;
}) {
  return (
    <group
      position={at}
      rotation={[0, bent ? 0.25 : 0, bent ? 0.15 : 0]}
      onClick={
        click
          ? (e) => {
              e.stopPropagation();
              click();
            }
          : undefined
      }
    >
      {Array.from({ length: 9 }, (_, i) => (
        <Rod
          key={i}
          a={[-0.3 + (i % 3) * 0.26, 0.08 + Math.floor(i / 3) * 0.13, -0.9]}
          b={[-0.3 + (i % 3) * 0.26, 0.08 + Math.floor(i / 3) * 0.13, 0.9]}
          r={0.055}
          color={dark ? "#6b6348" : "#d9bd76"} struktur="laengsholz"
        />
      ))}
      <Block
        at={[0, 0.2, 0]}
        size={[0.95, 0.15, 0.12]}
        color="#78835d"
        click={click}
      />
    </group>
  );
}
function SortBundle({ p, i }: { p: PraxisProps; i: number }) {
  const ref = useRef<T.Group>(null),
    selected = has(p, "bunde", i),
    good = Boolean(goal(p, "bunde", 21) & (1 << i));
  useFrame(() => {
    if (ref.current)
      ref.current.position.z = selected
        ? -(p.testSignal > 0 ? clamp(zeit(p) * 2, 0, 1) : 1) * 1.5
        : 0;
  });
  return (
    <group ref={ref}>
      <Bundle
        at={[-2.8 + i * 1.4, 0.2, 0]}
        dark={!good}
        bent={!good}
        click={() => bit(p, "bunde", i)}
      />
      <Label at={[-2.8 + i * 1.4, 1.3, 0]}>
        {i + 1}
        {selected ? " ✓" : ""}
      </Label>
    </group>
  );
}
function Reet(p: PraxisProps) {
  const s = p.variante.station;
  return (
    <>
      <Base />
      {s === 0 ? (
        Array.from({ length: 5 }, (_, i) => <SortBundle key={i} p={p} i={i} />)
      ) : (
        <Roof>
          {Array.from(
            { length: 6 },
            (_, i) =>
              (s === 2 || has(p, "reet", i)) && (
                <Build key={i} p={p} i={i} total={6}>
                  <group
                    position={[
                      -1.6 + (i % 3) * 1.6,
                      0.2,
                      0.9 - Math.floor(i / 3) * 2,
                    ]}
                    scale={[1, n(p, "reetdicke", 30) / 30, 1]}
                    rotation={[0, (n(p, "halme", 0) * Math.PI) / 180, 0]}
                  >
                    <Bundle at={[0, 0, 0]} />
                    <Bundle at={[0.5, 0.2, 0]} />
                  </group>
                </Build>
              ),
          )}
          {s === 2 &&
            Array.from(
              { length: 3 },
              (_, i) =>
                has(p, "bindung", i) && (
                  <Rod
                    key={i}
                    a={[-2.5, 0.8, 1.3 - i * 1.3]}
                    b={[2.5, 0.8, 1.3 - i * 1.3]}
                    r={0.035}
                    color="#5b6e77"
                  />
                ),
            )}
          {s === 2 && (
            <Tool p={p} kind="klopfer" a={[-2, 0.5, 2]} b={[2, 0.5, 2]} />
          )}
        </Roof>
      )}
    </>
  );
}
function Flachdach(p: PraxisProps) {
  const s = p.variante.station,
    x = n(p, "ablauf", -2),
    r = useRef<T.Group>(null),
    entry = 0.55 + n(p, "nothoehe", 10) / 20;
  useFrame(() => {
    if (r.current)
      r.current.position.y =
        p.testSignal > 0
          ? Math.min(0.55 + zeit(p) * 1.1, n(p, "notfrei") === 1 ? entry : 1.65)
          : 0.55;
  });
  return (
    <>
      <Base />
      <Block at={[0, 0.25, 0]} size={[6, 0.5, 4.5]} color="#b2b9b5" struktur="moertel" />
      {s === 0 ? (
        <>
          <mesh position={[x, 0.55, 0]}>
            <cylinderGeometry args={[0.35, 0.35, 0.14, 24]} />
            <Mat color="#385562" />
          </mesh>
          <Label at={[goal(p, "ablauf", -2), 1, -1.5]}>
            Tiefpunkt laut Plan
          </Label>
          <Flow
            p={p}
            points={
              x === goal(p, "ablauf", -2)
                ? [
                    [2.7, 0.8, -1.5],
                    [x, 0.7, 0],
                    [x, -0.3, 0],
                  ]
                : [
                    [2.7, 0.8, -1.5],
                    [goal(p, "ablauf", -2), 0.8, 0],
                    [goal(p, "ablauf", -2), 0.8, 1],
                  ]
            }
          />
        </>
      ) : s === 1 ? (
        <>
          <Rod a={[0, 0.5, 0]} b={[0, 3, 0]} r={0.35} color="#b9c7c9" struktur="stahl" />
          <Build p={p}>
            <mesh position={[0, 0.57, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry
                args={[
                  0.35,
                  1.1,
                  40,
                  1,
                  0,
                  (n(p, "manschette", 90) * Math.PI) / 180,
                ]}
              />
              <Mat color={C.harz} />
            </mesh>
            <mesh position={[0, 0.6 + n(p, "aufkantung", 50) / 150, 0]}>
              <cylinderGeometry
                args={[0.39, 0.39, n(p, "aufkantung", 50) / 75, 30, 1, true]}
              />
              <Mat color={C.harz} />
            </mesh>
          </Build>
        </>
      ) : (
        <>
          <Block
            at={[-1.2, 1.25, -2.2]}
            size={[3.6, 1.5, 0.18]}
            color="#a3aaa5" struktur="moertel"
          />
          <Block
            at={[2.2, 1.25, -2.2]}
            size={[1.6, 1.5, 0.18]}
            color="#a3aaa5" struktur="moertel"
          />
          <Block
            at={[1, (0.5 + entry - 0.15) / 2, -2.2]}
            size={[0.8, Math.max(0.01, entry - 0.65), 0.18]}
            color="#a3aaa5" struktur="moertel"
          />
          <Block
            at={[1, (2 + entry + 0.15) / 2, -2.2]}
            size={[0.8, Math.max(0.01, 1.85 - entry), 0.18]}
            color="#a3aaa5" struktur="moertel"
          />
          <group ref={r}>
            <Block size={[5.8, 0.03, 4.1]} color="#239fc9" alpha={0.55} />
          </group>
          <Block
            at={[1, entry, -2.2]}
            size={[0.78, 0.3, 0.16]}
            color={n(p, "notfrei") === 1 ? "#28536b" : "#da946c"}
            alpha={n(p, "notfrei") === 1 ? 0.08 : 1}
            click={() =>
              p.onAktion({
                typ: "wert",
                feld: "notfrei",
                wert: String(1 - n(p, "notfrei")),
              })
            }
          />
          {n(p, "notfrei") === 1 ? (
            <Flow
              p={p}
              ab={(entry - 0.55) / 1.1}
              points={[
                [0, entry, 0],
                [1, entry, -2.15],
                [1, entry - 0.4, -3.1],
              ]}
            />
          ) : (
            <Label at={[1, 2.4, -2.2]}>Notwasserweg verschlossen</Label>
          )}
        </>
      )}
    </>
  );
}
function Fenster(p: PraxisProps) {
  const s = p.variante.station,
    angle = (n(p, "bankwinkel", 5) * Math.PI) / 180,
    dist = n(p, "tropf", 30) / 60;
  return (
    <>
      <Base />
      <Block at={[0, 2, -0.5]} size={[6, 4.3, 0.35]} color="#d6c9ad" struktur="moertel" />
      <Block
        at={[0, 2.8, -0.25]}
        size={[3, 2.2, 0.18]}
        color="#418fa8"
        outline
      />
      {[-1, 1].map((k) => (
        <Block
          key={k}
          at={[k * 1.55, 2.8, 0]}
          size={[0.18, 2.5, 0.3]}
          color="#f7edce"
        />
      ))}
      <Block at={[0, 3.95, 0]} size={[3.3, 0.18, 0.3]} color="#f7edce" />
      <group position={[0, 1.6, 0]} rotation={[angle, 0, 0]}>
        <Block
          at={[0, 0, 0.45 + dist]}
          size={[3.6, 0.08, 1.3 + dist]}
          color="#a6bdc8" struktur="stahl"
        />
        {s === 1 &&
          [-1, 1].map(
            (k, i) =>
              has(p, "endstuecke", i) && (
                <Build key={k} p={p} i={i} total={2}>
                  <Block
                    at={[k * 1.75, 0.2, 0.5]}
                    size={[0.08, 0.4, 1.35]}
                    color="#a6bdc8" struktur="stahl"
                  />
                </Build>
              ),
          )}
      </group>
      <Flow
        p={p}
        points={
          s === 0 && n(p, "bankwinkel", -3) < 0
            ? [
                [0, 3.5, 0.3],
                [0, 1.7, 0.6],
                [0, 0.5, 0],
              ]
            : [
                [0, 3.5, 0.3],
                [0, 1.7, 1],
                [0, 0.2, 1.3 + dist],
              ]
        }
      />
      {s === 2 && dist < 0.3 && (
        <Block at={[0, 0.6, -0.25]} size={[1.2, 1, 0.03]} color="#958568" />
      )}
    </>
  );
}
function Solar(p: PraxisProps) {
  const s = p.variante.station,
    h = n(p, "schiene", 40) / 100,
    angle = (n(p, "modul", 30) * Math.PI) / 180,
    modul = useRef<T.Group>(null),
    meter = useRef<HTMLSpanElement>(null),
    structure = s === 2 ? { ...p, testSignal: 0 } : p;
  const cy = 1.7 + (1 + h) * Math.cos(0.43),
    cz = (1 + h) * Math.sin(0.43),
    sunZ = cz + (4.8 - cy) * Math.tan((goal(p, "modul", 30) * Math.PI) / 180);
  useFrame(() => {
    const shown =
      angle * (s === 2 && p.testSignal > 0 ? clamp(zeit(p) * 2, 0, 1) : 1);
    if (modul.current) modul.current.rotation.x = -0.43 + shown;
    if (meter.current)
      meter.current.textContent = `Geometrischer Vergleich: ${Math.round(Math.cos(shown - (goal(p, "modul", 30) * Math.PI) / 180) * 100)} %`;
  });
  const panel = (
    <group ref={modul} position={[0, 1 + h, 0]} rotation={[angle - 0.43, 0, 0]}>
      <Block size={[3.8, 0.12, 2.5]} color="#294d7e" outline />
      {[-1.3, -0.65, 0, 0.65, 1.3].map((x) => (
        <Block
          key={x}
          at={[x, 0.075, 0]}
          size={[0.025, 0.025, 2.5]}
          color="#94c5d5"
        />
      ))}
    </group>
  );
  return (
    <>
      <Base />
      <Roof>
        {Array.from({ length: 9 }, (_, i) => (
          <group key={i}>
            <Tile
              at={tileAt(i, 3)}
              click={s === 0 ? () => bit(p, "haken", i) : undefined}
            />
            {(s !== 0 ? Boolean(325 & (1 << i)) : has(p, "haken", i)) && (
              <Build p={structure} i={i} total={9}>
                <Rod
                  a={[tileAt(i, 3)[0], 0, tileAt(i, 3)[2]]}
                  b={[tileAt(i, 3)[0], 0.7 + h, tileAt(i, 3)[2]]}
                  r={0.055}
                  color="#617f91" struktur="stahl"
                />
              </Build>
            )}
          </group>
        ))}
        {s !== 0 && (
          <>
            {[-0.5, 1.5].map((z) => (
              <Build key={z} p={p} i={2} total={4}>
                <Block
                  at={[0, 0.75 + h, z]}
                  size={[4, 0.1, 0.13]}
                  color="#9cb4c2" struktur="stahl"
                />
              </Build>
            ))}
            {s === 1 ? (
              <Build p={structure} i={3} total={4}>
                {panel}
              </Build>
            ) : (
              panel
            )}
          </>
        )}
      </Roof>
      {s === 2 && (
        <>
          <Ball at={[0, 4.8, sunZ]} r={0.35} color="#ffe66f" />
          <Rod
            a={[0, 4.4, sunZ]}
            b={[0, cy + 0.1, cz]}
            color="#f3ce58"
            r={0.025}
          />
          <Label at={[0, 4.8, sunZ]}>Sonnenrichtung des Schulmodells</Label>
          <Label textRef={meter} at={[0, cy + 1, cz + 1]}>
            Geometrischer Vergleich:{" "}
            {Math.round(
              Math.cos(
                ((n(p, "modul") - goal(p, "modul", 30)) * Math.PI) / 180,
              ) * 100,
            )}{" "}
            %
          </Label>
        </>
      )}
    </>
  );
}
function Wartung(p: PraxisProps) {
  const s = p.variante.station,
    damage = goal(p, s === 1 ? "ersetzt" : "schaden", 290);
  return (
    <>
      <Base />
      <Roof>
        {Array.from({ length: 9 }, (_, i) => (
          <group key={i}>
            <Tile
              at={tileAt(i, 3)}
              cracked={
                s < 2 &&
                Boolean(damage & (1 << i)) &&
                (s === 0 || !has(p, "ersetzt", i))
              }
              color={s === 1 && has(p, "ersetzt", i) ? "#ed8c5b" : C.ziegel}
              click={
                s < 2
                  ? () => bit(p, s === 0 ? "schaden" : "ersetzt", i)
                  : undefined
              }
            />
            {s === 0 && has(p, "schaden", i) && (
              <Ball
                at={[tileAt(i, 3)[0], 0.5, tileAt(i, 3)[2]]}
                r={0.12}
                color="#ffe05a"
              />
            )}
          </group>
        ))}
        <Flow
          p={p}
          points={
            s === 1 && (Math.round(n(p, "ersetzt")) & damage) !== damage
              ? [
                  [0, 0.6, -2],
                  [0, 0.3, 0],
                  [0, -1.5, 0],
                ]
              : [
                  [0, 0.6, -2],
                  [0, 0.5, 0],
                  [0, 0.4, 2.7],
                ]
          }
        />
      </Roof>
      <Tool p={p} kind="lupe" a={[-2, 3.2, -0.6]} b={[2, 2.5, 1.5]} />
      <group position={[0, 0.7, 3]}>
        <Channel />
        {s === 2 &&
          Array.from(
            { length: 3 },
            (_, i) =>
              has(p, "wartung", i, 7) && (
                <Block
                  key={i}
                  at={[-1.8 + i * 1.8, 0.15, 0]}
                  size={[0.65, 0.08, 0.5]}
                  color="#805a39"
                  click={() => bit(p, "wartung", i)}
                />
              ),
          )}
        <Flow
          p={p}
          points={
            s === 2 && n(p, "wartung", 7) !== 0
              ? [
                  [-2, 0.2, 0],
                  [0, 0.35, 0],
                  [0, -0.5, 0.6],
                ]
              : [
                  [-2, 0.2, 0],
                  [2, 0.1, 0],
                  [2, -1, 0],
                ]
          }
        />
      </group>
    </>
  );
}

function Feldnummern(p: PraxisProps) {
  if (p.daemmplan || p.anschluss || p.fassade || p.schar) return null;
  if (p.variante.modell==="lf06" && (p.variante.station===0 || "haftprobe" in p.antwort.werte)) return null;
  return (
    <>
      {p.variante.felder
        .filter((f) => f.steuerung === "maske" && f.id !== "bunde" && f.id !== "bauteile" && f.id !== "ziegel" && f.id !== "moertel" && f.id !== "verdichtet")
        .map((f) => {
          const count = Math.round(Math.log2(f.max + 1)),
            cols = f.spalten;
          let roof = false;
          const positions: SpielPosition[] = Array.from(
            { length: count },
            (_, i) => {
              const col = i % cols,
                row = Math.floor(i / cols);
              switch (p.variante.modell) {
                case "lf06":
                  return f.id === "sauber"
                    ? [-1.4 + col * 2.8, 1 + row * 2, 0.5]
                    : [-2 + col * 1.33, 0.65 + row * 1.28, 0.55];
                case "lf07":
                  return [-2.3 + i * 1.5, 2.6, 0];
                case "lf08":
                  roof = true;
                  return f.id === "luftdicht"
                    ? [-1.95 + i * 1.3, 0.9, 1.8]
                    : [-1.35 + col * 1.35, 0.9, 0.9 - row * 2];
                case "lf10":
                  return f.id === "grund"
                    ? [-1.5 + col * 3, 0.6, -0.7 + row * 1.4]
                    : f.id === "blasen"
                      ? [-1.7 + i * 1.7, 0.9, 0]
                      : [-1.7 + col * 1.7, 0.65, -0.8 + row * 1.6];
                case "lf11":
                  return [-1.8 + col * 3.6, 0.8 + row * 2.4, 0.4];
                case "lf13a":
                  roof = true;
                  return [
                    (i % 2 ? 1 : -1) * 1.2,
                    0.7,
                    0.7 - Math.floor(i / 2) * 0.6,
                  ];
                case "lf13b":
                  roof = true;
                  return f.id === "bindung"
                    ? [2.5, 1, 1.3 - i * 1.3]
                    : [-1.6 + col * 1.6, 0.9, 0.9 - row * 2];
                case "lf15":
                  return [(i ? 1 : -1) * 1.8, 2.2, 1];
                case "lf16":
                  roof = true;
                  return [tileAt(i, 3)[0] + 0.4, 0.6, tileAt(i, 3)[2] + 0.3];
                case "lf17":
                  if (f.id === "wartung") return [-1.8 + i * 1.8, 1.25, 3];
                  roof = true;
                  return [tileAt(i, 3)[0] + 0.4, 0.6, tileAt(i, 3)[2] + 0.3];
                default:
                  return [0, 0, 0];
              }
            },
          );
          const labels = positions.map((at, i) => (
            <Label key={i} at={at}>
              {i + 1}
            </Label>
          ));
          return roof ? (
            <group key={f.id} position={[0, 1.7, 0]} rotation={[0.43, 0, 0]}>
              {labels}
            </group>
          ) : (
            <group key={f.id}>{labels}</group>
          );
        })}
    </>
  );
}

const MODELLE = {
  lf02: Ziegeldach,
  lf03: Mauerwerk,
  lf04: Beton,
  lf05: Holz,
  lf06: Putz,
  lf07: RinnenWerkstatt,
  lf08: Daemmung,
  lf09: Schiefer,
  lf10: Fluessig,
  lf11: Fassade,
  lf12: Metall,
  lf13a: Schornstein,
  lf13b: Reet,
  lf14: Flachdach,
  lf15: Fenster,
  lf16: Solar,
  lf17: Wartung,
};
const VERBUND = {lf13a:Kaminbau,lf13b:Reetbau,lf14:Ablauf,lf15:Fensterbank,lf16:Modultisch,lf17:Instandhaltung};
function Detailmodell(p:PraxisProps) {
  const bau=useBau(p);
  const Modell=VERBUND[p.variante.modell as keyof typeof VERBUND];
  return <group name={"praxis-"+p.variante.modell}><Base/><Modell bau={bau}/></group>;
}
export function PraxisSzene(p: PraxisProps) {
  if(p.verbund)return <Detailmodell key={p.variante.id} {...p}/>;
  const Modell = MODELLE[p.variante.modell];
  return (
    <group name={"praxis-" + p.variante.modell}>
      <Modell {...p} />
      <Feldnummern {...p} />
    </group>
  );
}
