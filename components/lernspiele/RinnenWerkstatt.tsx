"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as T from "three";
import { schulplan } from "@/lib/lf07Missionen";
import { Messband } from "./AufmassBand";
import { RohrMontage } from "./RohrMontage";
import { Achsstrich, Rinnenband3D } from "./Rinnenband3D";
import { RinnenGriff } from "./RinnenGriff";
import type { PraxisProps } from "./PraxisSzenen";
import type { SpielPosition } from "@/lib/lernspieleTypen";
import {
  montageSchritte,
  montierbar,
  rinnenSituation,
  rinnenGeometrie,
  BOGEN,
  laubstellen,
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
function Gutter({ hole = 1.5, schnitt = 3, markiert = false }: { hole?: number; schnitt?: number; markiert?: boolean }) {
  const surface = useMemo(() => {
    // Continuous gutter sides; only the floor has an opening for the outlet.
    const positions: number[] = [],
      normals: number[] = [],
      indices: number[] = [];
    const radius = schnitt === 0 ? 0 : schnitt === 1 ? .052 : .17;
    const columns = 180,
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
        if ((x - hole) ** 2 + z ** 2 < radius ** 2) continue;
        const a = i * (segments + 1) + j,
          b = a + segments + 1;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
    g.setIndex(indices);
    return g;
  }, [hole,schnitt]);
  useEffect(() => () => surface.dispose(), [surface]);
  return (
    <>
      {markiert && <Pipe r={schnitt===2?.016:.008} color={schnitt===3?"#8af5d6":"#ff962e"}
        points={Array.from({length:49}, (_,i): [number,number,number] => {
          const a = i * Math.PI / 24;
          const z = .17 * Math.sin(a);
          return [hole + .17*Math.cos(a), -Math.sqrt(.34**2 - z**2) + .008, z];
        })} />}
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
  gesichert = false, farbe = "#376e81" }: { gesichert?: boolean; slope: number; stellen?: number[]; drehen?: boolean; farbe?: string }) {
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
          {gesichert && <Box at={[x, .06 - x * slope, .325]} size={[.105, .042, .16]} color="#dfa542"/>}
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
/** Das Profil wird vom Bock angehoben, zur Traufe geführt und abgesenkt.
 * Nur in der Aufnahme und mit richtiger Öffnung kann es einrasten. */
function ProfilMontage({ p, hoehe, neigung, loch, winkel, montiert }: {
  p: PraxisProps; hoehe: number; neigung: number; loch: number; winkel: number; montiert: boolean;
}) {
  const gruppe = useRef<T.Group>(null);
  const invalidate = useThree(s => s.invalidate);
  const canvas = useThree(s => s.gl.domElement);
  const camera = useThree(s => s.camera);
  const zug = useRef<{ id: number; x: number; y: number; dx: number; dy: number; start: number } | null>(null);
  const t = useRef(montiert ? 1 : 0);
  const grad = useRef(winkel);
  const [heben, setHeben] = useState<number | null>(null);
  const aktiv = p.variante.station === 4;
  const passt = !p.werkstueck?.profil || p.werkstueck.profil===2;
  const setzen = (feld:string, wert:number) => p.onAktion({typ:"wert",feld,wert:String(wert)});
  const ziel = heben ?? (montiert ? 1 : 0);
  useFrame((_,dt) => {
    const g = gruppe.current;
    if (!g) return;
    const schritt = p.reduziert ? 1 : Math.min(.09,dt*1.6);
    t.current = heben!==null ? heben : t.current + T.MathUtils.clamp(ziel-t.current,-schritt,schritt);
    grad.current += T.MathUtils.clamp(winkel-grad.current, -schritt*220, schritt*220);
    const u = t.current;
    const schub = T.MathUtils.smoothstep(u,.43,.91);
    const hub = T.MathUtils.smoothstep(u,0,.53);
    g.position.set(0, .66 + (hoehe-.66)*hub + .44*(hub-T.MathUtils.smoothstep(u,.88,1)),2.65*(1-schub));
    g.rotation.set(grad.current*Math.PI/180,0,-Math.atan(neigung)*schub,"ZXY");
    g.updateWorldMatrix(true,true);
    if (Math.abs(u-ziel)>.00001 || grad.current!==winkel) invalidate();
  }, -1);
  return <>
    {(aktiv || !montiert) && [ -2.35, 2.35 ].map(x=><group key={x} position={[x,0,2.65]}>
      <Box at={[0,.135,0]} size={[.24,.27,.87]} color="#93613c"/>
      <Box at={[0,.292,0]} size={[.28,.045,.94]} color="#284759"/>
      {[-1,1].map(side=><Box key={side} at={[0,.45,.4*side]} size={[.18,.34,.08]} color="#d09351"/>)}
    </group>)}
    <group ref={gruppe} position={[0,montiert?hoehe:.66,montiert?0:2.65]}>
      {p.werkstueck?.profil===3 ? <>
        <Box at={[0,-.31,0]} size={[6,.035,.68]} color={metal}/>
        {[-1,1].map(n=><Box key={n} at={[0,-.15,.325*n]} size={[6,.32,.035]} color={metal}/>)}
      </> : <group scale={[p.werkstueck?.profil===1?5/6:1,1,1]}><Gutter hole={loch}
        schnitt={aktiv ? 0 : p.werkstueck?.montage?.schnitt}
        markiert={p.variante.station===5 && !!p.werkstueck?.montage && !p.werkstueck.montage.achseOffen && !p.rinnenband}/></group>}
      {aktiv && passt && <Html center position={[0,-.08,.4]} zIndexRange={[7,6]}
        calculatePosition={(objekt,kamera)=>{
          // Wie bei den übrigen Griffen CSS-Zoom nur einmal anwenden.
          const punkt = new T.Vector3().setFromMatrixPosition(objekt.matrixWorld).project(kamera);
          return [(1+punkt.x)*canvas.clientWidth/2, (1-punkt.y)*canvas.clientHeight/2];
        }}>
        <button type="button" aria-label={montiert?"Rinne vom Halter zurück auf den Bock legen":"Rinne greifen und zur Traufe ziehen"}
          title={montiert?"Zurück auf den Bock":"Ziehen oder antippen · Mit den Pfeiltasten drehen"}
          style={{touchAction:"none", border:"2px solid white", background:"#0a5374", color:"white",
            height:44,width:44,borderRadius:24,cursor:"grab",fontSize:24}}
          onPointerDown={e=>{
            if(!e.isPrimary || e.button!==0)return;
            e.stopPropagation();
            const r=canvas.getBoundingClientRect();
            const von=new T.Vector3(0,.66,2.65).project(camera);
            const bis=new T.Vector3(0,hoehe,0).project(camera);
            const dx=(bis.x-von.x)*r.width/2, dy=(von.y-bis.y)*r.height/2;
            if (Math.hypot(dx,dy)<20) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            zug.current={id:e.pointerId,x:e.clientX,y:e.clientY,dx,dy,start:t.current};
          }}
          onPointerMove={e=>{
            const z=zug.current;
            if(!z||z.id!==e.pointerId)return;
            setHeben(T.MathUtils.clamp(z.start+((e.clientX-z.x)*z.dx+(e.clientY-z.y)*z.dy)/(z.dx*z.dx+z.dy*z.dy),0,1));
            invalidate();
          }}
          onPointerUp={e=>{
            const z=zug.current;
            if (!z||z.id!==e.pointerId)return;
            const ende=z.start+((e.clientX-z.x)*z.dx+(e.clientY-z.y)*z.dy)/(z.dx*z.dx+z.dy*z.dy);
            const quer=Math.abs((e.clientX-z.x)*z.dy-(e.clientY-z.y)*z.dx)/Math.hypot(z.dx,z.dy);
            if(Math.hypot(e.clientX-z.x,e.clientY-z.y)<5){
              if(montiert || winkel===0) setzen("einlegen",montiert?0:1);
            } else if (quer<48 && ende>=.88 && ende<=1.18 && !montiert && winkel===0) setzen("einlegen",1);
            else if (quer<48 && ende>=-.18 && ende<.2 && montiert) setzen("einlegen",0);
            zug.current=null;setHeben(null);invalidate();
          }}
          onLostPointerCapture={()=>{zug.current=null;setHeben(null);invalidate();}}
          onClick={e=>{if(e.detail===0 && (montiert||winkel===0))setzen("einlegen",montiert?0:1);}}
          onKeyDown={e=>{
            if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
              e.preventDefault();p.onAktion({typ:"rinneDrehen",schritt:e.key==="ArrowLeft"?-45:45});
            }
          }}>{heben!==null?"✥":montiert?"↓":"↑"}</button>
      </Html>}
    </group>
  </>;
}

function Rueckstau({p,s}:{p:PraxisProps;s:ReturnType<typeof rinnenSituation>}) {
  const wasser=useRef<T.Mesh>(null);
  const {rand,neigung}=rinnenGeometrie(s);
  const stelle=laubstellen(s).find((x,i)=>x<=(s.oeffnung??s.stutzen) && !!(s.laub & (1<<i)));
  const rechts=s.ueberlast?s.stutzen:stelle;
  useFrame(()=>{
    const w=wasser.current;
    if(!w)return;
    const t=p.uhr.current;
    const pegel=T.MathUtils.smoothstep(t,.12,.48)*(1-T.MathUtils.smoothstep(t,.72,1));
    w.visible=!!p.testSignal && pegel>0;
    w.scale.z=.12+.54*pegel;
    w.position.y=rand(w.position.x)-.30+.31*pegel;
  });
  if(rechts===undefined || !s.halter || !s.rinne || s.gefaelle<=0 || !s.sitz || s.winkel)return null;
  return <mesh ref={wasser} visible={false} position={[(rechts-3)/2,0,0]} rotation={[0,0,-Math.atan(neigung)]}>
    <boxGeometry args={[rechts+3,.03,1]}/>
    <meshStandardMaterial color="#1699bf" transparent opacity={.78} roughness={.15}/>
  </mesh>;
}

function Regen({p}:{p:PraxisProps}) {
  const gruppe=useRef<T.Group>(null);
  useFrame(()=>{
    if(!gruppe.current)return;
    const u=p.uhr.current;
    gruppe.current.visible=!!p.testSignal && u>0 && u<.56;
    gruppe.current.children.forEach((m,i)=>{
      const zeit=(i*.618 + u*6)%1;
      m.position.y=3.38-(m.position.z+2.55)*.34+1.35*(p.reduziert?.5:1-zeit);
    });
  });
  return <group ref={gruppe} visible={false}>{Array.from({length:60},(_,i)=>
    <mesh key={i} position={[-2.85+(i%12)*.51,0,-2.5+Math.floor(i/12)*.41]}>
      <cylinderGeometry args={[.012,.018,.17,5]}/><meshBasicMaterial color="#1682ba"/>
    </mesh>)}</group>;
}

function HalterAuswahl({p,material}:{p:PraxisProps;material?:number}) {
  const canvas=useThree(s=>s.gl.domElement);
  return <group position={[0,.05,2.4]}>
    <Box at={[0,0,0]} size={[6.3,.1,1.35]} color="#24465b"/>
    {[1,2,3].map((n)=><group position={[(n-2)*2,0,0]} key={n}>
      <Box at={[0,.06,0]} size={[1.82,.02,1.22]} color={material===n?"#c3dcd9":"#7798a9"}/>
      {n===1 ? <group position={[0,.27,0]}>
        <mesh castShadow><torusGeometry args={[.17,.032,12,32]}/><meshStandardMaterial color="#24495c"/></mesh>
        <Box at={[0,0,-.21]} size={[.055,.066,.36]} color="#24495c"/>
      </group> : n===2 ? <mesh position={[0,.26,0]} castShadow>
        <cylinderGeometry args={[.29,.129,.37,24,1,true]}/>
        <meshStandardMaterial color={accent} side={T.DoubleSide}/>
      </mesh> : <group position={[0,.48,.21]} rotation={[0,Math.PI/2,0]}><Brackets slope={0} stellen={[0]} farbe="#183f57"/></group>}
      <Html center zIndexRange={[6,5]} calculatePosition={(objekt,kamera)=>{
        const v=new T.Vector3().setFromMatrixPosition(objekt.matrixWorld).project(kamera);
        return [(1+v.x)*canvas.clientWidth/2,(1-v.y)*canvas.clientHeight/2-56];
      }}>
        <button type="button" aria-pressed={material===n} aria-label={"Teil "+n+" am Materialplatz wählen"}
          onClick={()=>p.onAktion({typ:"wert",feld:"material",wert:String(n)})}
          style={{borderRadius:22,width:44,height:44,border:"2px solid white",fontSize:16,fontWeight:700,color:"white",background:material===n?"#097260":"#153c58"}}>{n}</button>
      </Html>
    </group>)}
  </group>;
}

export function RinnenWerkstatt(p: PraxisProps) {
  const v = p.variante;
  const plan = schulplan(v);
  const messen = plan && v.station === 0;
  const setzen = plan && v.station === 2;
  const einlegen = plan && v.station === 4;
  const montage = v.felder.some(f => f.id === "montage");
  const order = montage ? montageSchritte(p.antwort.werte.montage ?? "") : [1, 2, 3, 4];
  const situation = p.werkstueck ?? rinnenSituation(v, p.antwort);
  const { stutzen: st, laub: leaf } = situation;
  const { rand, wasser: h, rohrStart, laenge, neigung, marke, ende, drehung } = rinnenGeometrie(situation);
  const passt = !situation.profil || situation.profil===2;
  const gesichert = passt && !!plan && v.station >= 4 && !!situation.sitz && !situation.winkel;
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
      {setzen && <HalterAuswahl p={p} material={situation.material}/>}
      {messen && <Messband p={p} tiefe={situation.tiefe!} band={situation.band!} flaeche={situation.flaeche!} />}
      {!messen && <>
      <Part
        p={p}
        animate={montage}
        number={1}
        order={order}
        target={[0, rand(0), 0]}
      >
        {plan && v.station>=2 ? <>
          <Brackets slope={neigung} gesichert={gesichert} stellen={[-2.7,-1.6,-0.5,0.6,1.7,2.8].filter(x => x !== plan.halter)} />
          <Box at={[plan.halter, 0.09, -0.6]} size={[0.15,0.18,0.03]} color="#ffcc47" />
          {situation.material === 3 && <Brackets slope={neigung} gesichert={gesichert} stellen={[situation.halterachse!]} drehen={situation.lage === 1} farbe="#f19739" />}
          {setzen && situation.material === 2 && <mesh position={[situation.halterachse!,-.18,0]}>
            <cylinderGeometry args={[.29,.129,.37,24,1,true]}/><meshStandardMaterial color={accent} side={T.DoubleSide}/>
          </mesh>}
          {setzen && situation.material === 1 && <mesh position={[situation.halterachse!,0,0]}><torusGeometry args={[0.16,0.04,10,32]} /><meshStandardMaterial color={accent} /></mesh>}
        </> : <Brackets slope={neigung} />}
      </Part>
      {plan && v.station===3 && <Pipe points={[[-3,rand(-3)+.09,.34],[3,rand(3)+.09,.34]]} r={.013} color="#ffb52e"/>}
      {!setzen && <>
      {plan && v.station>=4 ?
        <ProfilMontage p={p} hoehe={rand(0)} neigung={neigung} loch={situation.oeffnung!}
          winkel={situation.winkel ?? 0} montiert={passt && !!situation.rinne && !situation.winkel}/> :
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
      </Part>}
      {situation.montage ? <RohrMontage p={p} s={situation}/> : !einlegen && (!plan || v.station!==3) && <>
      <Part
        p={p}
        animate={montage}
        number={3}
        order={order}
        target={[st, rand(st), 0]}
      >
        <group rotation={[0,0,situation.auslauf===false ? Math.PI/2 : 0]}><Outlet /></group>
      </Part>
      {(!plan || v.station!==5) && <Part
        p={p}
        animate={montage}
        number={4}
        order={order}
        target={rohrStart}
      >
        <group rotation={[0,0,drehung]}>
          <Downpipe length={laenge} />
        </group>
      </Part>}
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
        laubstellen(situation).map(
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
      {einlegen && <Box at={[0,.015,2.65]} size={[5.6,.02,1.08]} color="#507789"/>}
      <RinnenGriff p={p} feld="gefaelle" achse={[0,-1,0]} ort={[2.8, rand(2.8), 0.42]} wert={situation.gefaelle} />
      {situation.montage ? <>
        {p.rinnenband && <Rinnenband3D band={p.rinnenband} rand={rand} neigung={neigung} />}
        {!situation.montage.achseOffen && !p.rinnenband && gesichert &&
          <Achsstrich x={st} rand={rand} />}
      </> : <RinnenGriff p={p} feld="stutzen" achse={[1,-neigung,0]} ort={[st, rand(st), 0.38]} wert={st} />}
      {!situation.montage && <RinnenGriff p={p} feld="rohr" achse={[Math.sin(drehung),-Math.cos(drehung),0]} ort={ende} wert={situation.rohr} />}
      {setzen && situation.material === 3 && <RinnenGriff p={p} feld="halterachse" achse={[1,-neigung,0]}
        ort={[situation.halterachse!, rand(situation.halterachse!), 0]} wert={situation.halterachse!} />}
      {plan && (v.station===1 || v.station===7) && <Regen p={p}/>}
      {plan && v.station===3 && <Water p={p} points={flow.punkte.slice(0,5)} menge={18}/>}
      {plan && (v.station===1 || v.station===7) && (situation.ueberlast || leaf>0) && <Rueckstau p={p} s={situation}/>}
      {!messen && !setzen && (!plan || v.station!==3) && <Water p={p} points={flow.punkte} start={montage ? 0.78 : 0}
        menge={plan && v.station === 1 ? Math.max(6, Math.round(situation.zufluss! * 11)) : 30} />}
    </group>
  );
}
