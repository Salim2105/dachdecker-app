"use client";
import { Html } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useState, type PointerEvent } from "react";
import * as T from "three";
import { kellenzug, SCHADSTELLEN, wandfeld, type Wandpunkt } from "@/lib/lf06Putz";
import { musterKarten } from "./WerkstattMaterial";
import type { PraxisProps } from "./PraxisSzenen";
import styles from "./Moertelbett.module.css";

type Spur = {id:number; x:number; y:number; weg:number; maske:number; punkt:Wandpunkt|null};
const flaeche = new T.Plane(new T.Vector3(0,0,1), -.37);
const mitte = (i:number) => [-1.98 + (i % 4) * 1.32, 3.28 - Math.floor(i / 4) * 1.28] as const;

function Schicht({lose, reduziert}:{lose:boolean; reduziert:boolean}) {
  const rand = useRef<T.Group>(null);
  const {invalidate} = useThree();
  useFrame((_, dt) => {
    const g = rand.current;
    if (!g) return;
    const ziel = lose ? .56 : 0;
    g.rotation.x = reduziert ? ziel : T.MathUtils.damp(g.rotation.x, ziel, 6, Math.min(.09, dt));
    if (Math.abs(g.rotation.x - ziel) > .001) invalidate();
    else g.rotation.x = ziel;
  });
  return <group ref={rand} position={[0,-.619,.09]}>
    <mesh position={[0,.619,0]} castShadow receiveShadow>
      <boxGeometry args={[1.316,1.276,.12]}/>
      <meshStandardMaterial map={musterKarten.putz} color={lose?"#eda065":"#f6e1bb"} roughness={.95}/>
    </mesh>
    {lose && <mesh position={[0,.64,.065]}>
      <boxGeometry args={[.68,.086,.01]}/><meshStandardMaterial color="#812a13"/>
    </mesh>}
  </group>;
}

export function Putzwand({p}:{p:PraxisProps}) {
  const {camera, gl, invalidate} = useThree();
  function position(o:T.Object3D, c:T.Camera):[number,number] {
    const v=new T.Vector3().setFromMatrixPosition(o.matrixWorld).project(c);
    return [(v.x+1)*gl.domElement.clientWidth/2,(1-v.y)*gl.domElement.clientHeight/2];
  }
  const spur = useRef<Spur|null>(null);
  const werkzeug = useRef<T.Group>(null);
  const [vorschau, zeigen] = useState<number|null>(null);
  const [abnehmen, wechseln] = useState(false);
  const {putz, haftgrund, haftprobe} = p.antwort.werte;
  const maske = Number(putz), sichtbar = vorschau ?? maske;
  const auftragen = (wert:number) => p.onAktion({typ:"wert",feld:"putz",wert:String(wert)});

  function bewegen(e:PointerEvent<HTMLButtonElement>) {
    const s = spur.current;
    if (!s || s.id !== e.pointerId) return;
    const r = gl.domElement.getBoundingClientRect();
    const ray = new T.Raycaster();
    ray.setFromCamera(new T.Vector2(2*(e.clientX-r.left)/r.width-1, 1-2*(e.clientY-r.top)/r.height), camera);
    const punkt = ray.ray.intersectPlane(flaeche, new T.Vector3());
    s.weg = Math.max(s.weg, Math.hypot(e.clientX-s.x, e.clientY-s.y));
    if (!punkt || wandfeld(punkt)<0) { s.punkt=null; invalidate(); return; }
    s.maske = kellenzug(s.maske, s.punkt ?? punkt, punkt, abnehmen);
    s.punkt = punkt;
    zeigen(s.maske);
    invalidate();
  }
  function ende() {
    spur.current = null;
    zeigen(null);
    invalidate();
  }
  useFrame(() => {
    const g = werkzeug.current;
    if (!g) return;
    const punkt = spur.current?.punkt;
    const u = p.uhr.current;
    if (punkt) g.position.set(punkt.x, punkt.y, .46);
    else if (p.testSignal && u < 1 && !p.reduziert) {
      const t = u*3, reihe = Math.floor(t), anteil = t-reihe;
      const x = T.MathUtils.smoothstep(anteil,0,.81);
      g.position.set((reihe===1 ? 1-x : x)*4.6-2.3,3.28-1.28*(reihe+T.MathUtils.smoothstep(anteil,.81,1)),.5);
    } else g.position.set(3.12,1.75,.65);
    g.rotation.y = abnehmen ? -.24 : .24;
  });
  return <>
    {Array.from({length:12},(_,i) => {
      const [x,y] = mitte(i);
      const j = SCHADSTELLEN.findIndex(f=>f===i);
      const belegt = !!(sichtbar & (1<<i));
      const lose = j>=0 && !((belegt ? Number(haftgrund) : p.putzgrund??0) & (1<<j));
      const geloest = lose && belegt && haftprobe==="1" && vorschau===null;
      return <group key={i} position={[x,y,.218]} onClick={e=>{e.stopPropagation();auftragen(maske^(1<<i));}}>
        <mesh receiveShadow>
          <boxGeometry args={[1.30,1.26,.04]}/>
          <meshStandardMaterial color={lose?"#514d47":"#b3b0a7"} map={musterKarten.putz}/>
        </mesh>
        {belegt && <Schicht lose={geloest} reduziert={p.reduziert}/>}
        {(!belegt || geloest) && <Html center calculatePosition={position} position={[0,.03,geloest ? .74 : .035]} zIndexRange={[4,3]} style={{pointerEvents:"none"}}>
          <span className={styles.marke}>{i+1}</span>
        </Html>}
      </group>;
    })}
    <group ref={werkzeug} position={[3.12,1.75,.65]}>
      <mesh castShadow>
        <boxGeometry args={[.86,1.18,.04]}/>
        <meshStandardMaterial color="#cad9df" roughness={.31} metalness={.57}/>
      </mesh>
      {[-.24,.24].map(y=><mesh key={y} position={[0,y,.145]}>
        <boxGeometry args={[.09,.075,.29]}/><meshStandardMaterial color="#4d6574"/>
      </mesh>)}
      <mesh position={[0,0,.30]} castShadow>
        <cylinderGeometry args={[.081,.09,.71,16]}/>
        <meshStandardMaterial color="#d68b48" map={musterKarten.holz}/>
      </mesh>
    </group>
    <Html center calculatePosition={position} position={[3.12,2.60,.95]} zIndexRange={[7,6]}>
      <button className={styles.griff} type="button" aria-label="Putz mit der Glättkelle abnehmen" aria-pressed={abnehmen}
        title="Über die Wand ziehen. Antippen wechselt zwischen Aufziehen und Abnehmen."
        onClick={e=>{e.stopPropagation(); if(e.detail===0)wechseln(!abnehmen);}}
        onPointerDown={e=>{
          if (!e.isPrimary || e.button!==0) return;
          e.stopPropagation();
          spur.current={id:e.pointerId,x:e.clientX,y:e.clientY,weg:0,maske,punkt:null};
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={bewegen} onPointerCancel={ende} onLostPointerCapture={ende}
        onPointerUp={e=>{
          const s=spur.current;
          if(!s || s.id!==e.pointerId)return;
          bewegen(e);
          if(s.weg<6) wechseln(!abnehmen);
          else if(s.maske!==maske) auftragen(s.maske);
          ende();
        }}>{abnehmen?"−":"+"}</button>
    </Html>
  </>;
}
