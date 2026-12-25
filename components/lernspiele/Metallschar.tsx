"use client";
import { Html } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import * as T from "three";
import { BLECHHALBE, WEGSKALA, haftX, massText, dehnung, type Schar } from "@/lib/lf12Metall";
import type { PraxisProps } from "./PraxisSzenen";
import { musterKarten } from "./WerkstattMaterial";
import styles from "./Metallschar.module.css";

type Punkt=[number,number,number];
const haften=[1,2,3,4,5];

function Marke({ort,children}:{ort:Punkt;children:ReactNode}) {
  const {gl}=useThree();
  function position(o:T.Object3D,c:T.Camera):[number,number] {
    const v=new T.Vector3().setFromMatrixPosition(o.matrixWorld).project(c);
    return [(v.x+1)*gl.domElement.clientWidth/2,(1-v.y)*gl.domElement.clientHeight/2];
  }
  return <Html center position={ort} calculatePosition={position} zIndexRange={[7,6]}>{children}</Html>;
}

function Griff({p,wert,anzeigen}:{p:PraxisProps;wert:number;anzeigen:(wert:number|null)=>void}) {
  const {gl}=useThree();
  const biegen=p.variante.station===0;
  const max=biegen?90:10, schritt=biegen?5:.5;
  const zug=useRef<{id:number;start:number;mass:number}|null>(null);
  const x=(e:PointerEvent<HTMLButtonElement>)=>biegen?-e.clientY:e.clientX;
  function bewegen(e:PointerEvent<HTMLButtonElement>) {
    const s=zug.current;
    if(!s || s.id!==e.pointerId)return;
    const pixel=biegen?gl.domElement.clientHeight*.28:gl.domElement.clientWidth*.19;
    const roh=s.mass+(x(e)-s.start)*max/pixel;
    const mass=T.MathUtils.clamp(Math.round(roh/schritt)*schritt,0,max);
    anzeigen(mass);
    return mass;
  }
  function ende(){zug.current=null;anzeigen(null);}
  const text=massText(wert)+(biegen?"°":" mm");
  const phi=T.MathUtils.degToRad(wert);
  return <Marke ort={biegen ? [1.73,1.89+Math.sin(phi),-.88-Math.cos(phi)] : [-.63+wert*.126,.96,2.64]}>
    <button className={styles.griff} type="button" role="slider"
      aria-label={biegen?"Scharenkante biegen":"Anschläge verschieben"}
      aria-orientation={biegen?"vertical":"horizontal"}
      aria-valuemin={0} aria-valuemax={max} aria-valuenow={wert} aria-valuetext={text}
      onKeyDown={e=>{
        if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;
        e.preventDefault();
        p.onAktion({typ:"blechTaste",taste:e.key});
      }}
      onPointerDown={e=>{
        if(!e.isPrimary || e.button!==0)return;
        e.stopPropagation();
        zug.current={id:e.pointerId,start:x(e),mass:wert};
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={bewegen} onPointerCancel={ende} onLostPointerCapture={ende}
      onPointerUp={e=>{
        const neu=bewegen(e);
        if(neu!==undefined)p.onAktion({typ:"wert",feld:biegen?"winkel":"gleitweg",wert:String(neu)});
        ende();
      }}>{biegen?"↕":"↔"} {text}</button>
  </Marke>;
}

function Anschlag({seite,ort,blockiert}:{seite:number;ort:number;blockiert:boolean}) {
  return <group position={[seite*(BLECHHALBE+ort*WEGSKALA+.066),.92,.17]}>
    <mesh castShadow>
      <boxGeometry args={[.132,.50,2.68]}/>
      <meshStandardMaterial color={blockiert?"#ca311b":"#eba138"} roughness={.5}/>
    </mesh>
    {[-.86,1.12].map(z=><mesh key={z} position={[0,.267,z]}>
      <boxGeometry args={[.135,.035,.15]}/><meshStandardMaterial color="#273c4d"/>
    </mesh>)}
  </group>;
}

// Jeder Abschnitt wächst vom selben Festpunkt aus. Am Anschlag endet die
// sichtbare Bewegung der betroffenen Seite, die Gegenseite bleibt frei.
function Abschnitt({p,plan,seite}:{p:PraxisProps;plan:Schar;seite:-1|1}) {
  const teil=useRef<T.Group>(null),kante=useRef<T.Group>(null);
  const mitte=haftX(plan.fest||3);
  const laenge=BLECHHALBE-seite*mitte;
  useFrame(()=>{
    if(!teil.current || !kante.current)return;
    const t=p.testSignal ? p.uhr.current : 0;
    const last=p.reduziert ? Math.floor(t*4)/4 : t;
    const frei=p.variante.station===1;
    const warm=p.variante.station>0 && plan.fest ? last : 0;
    const weg=dehnung(plan,warm);
    const delta=seite===1 ? (frei?weg.dr:weg.wegRechts) : (frei?weg.dl:weg.wegLinks);
    teil.current.scale.x=1+delta*WEGSKALA/laenge;
    const anteil=p.variante.station===0 && p.testSignal ? Math.min(last*1.6,1) : 1;
    kante.current.rotation.x=T.MathUtils.degToRad(plan.winkel*anteil);
  });
  return <group ref={teil} position={[mitte,.72,0]}>
    <mesh position={[seite*laenge/2,0,.24]} castShadow receiveShadow>
      <boxGeometry args={[laenge,.063,2.24]}/>
      <meshStandardMaterial color="#9bbac6" metalness={.41} roughness={.36}/>
    </mesh>
    <group ref={kante} position={[0,0,-.88]} rotation-x={T.MathUtils.degToRad(plan.winkel)}>
      <mesh position={[seite*laenge/2,0,-.5]} castShadow>
        <boxGeometry args={[laenge,.063,1]}/>
        <meshStandardMaterial color="#b4ccd6" metalness={.48} roughness={.31}/>
      </mesh>
      <mesh position={[seite*laenge/2,0,-1]}>
        <boxGeometry args={[laenge,.074,.052]}/><meshStandardMaterial color="#395469"/>
      </mesh>
    </group>
    <mesh position={[seite*laenge/2,.006,-.88]} rotation-z={Math.PI/2}>
      <cylinderGeometry args={[.043,.043,laenge,16]}/><meshStandardMaterial color="#f0a441"/>
    </mesh>
    {Array.from({length:5},(_,i)=><mesh key={i} position={[seite*laenge*(i+.54)/5,.036,1.21]}>
      <boxGeometry args={[.022,.008,.23]}/><meshBasicMaterial color="#263f50"/>
    </mesh>)}
  </group>;
}

export function Metallschar({p,schar}:{p:PraxisProps;schar:Schar}) {
  const s=p.variante.station;
  const [vorschau,anzeigen]=useState<number|null>(null);
  const plan={...schar,winkel:s===0?vorschau??schar.winkel:schar.winkel,weg:s===2?vorschau??schar.weg:schar.weg};
  const bedarf=dehnung(plan);
  // Bei einer zu flachen Kante liegen die Hafte dahinter bereit.
  const ruecksprung=plan.winkel===90?0:.24+Math.cos(T.MathUtils.degToRad(plan.winkel));
  return <>
    <mesh position={[0,.325,-.57]} castShadow receiveShadow>
      <boxGeometry args={[8.44,.65,5.66]}/>
      <meshStandardMaterial map={musterKarten.holz} color="#bc8654"/>
    </mesh>
    {[-1,1].map(seite=><mesh key={seite} position={[seite*BLECHHALBE,.665,.08]}>
      <boxGeometry args={[.032,.02,4.20]}/><meshBasicMaterial color="#f9de8d"/>
    </mesh>)}
    <Abschnitt p={p} plan={plan} seite={-1}/>
    <Abschnitt p={p} plan={plan} seite={1}/>
    {s>0 && haften.map(i=>{
      const fest=plan.fest===i;
      return <group key={i} position={[haftX(i),.66,-1.34-ruecksprung]}>
        <mesh position={[0,.062,-.075]} castShadow>
          <boxGeometry args={[.61,.12,.87]}/>
          <meshStandardMaterial color={fest?"#d56017":"#17847f"} metalness={.25}/>
        </mesh>
        <mesh position={[0,.137,-.21]}>
          <boxGeometry args={[fest ? .135 : .456,.04,.14]}/><meshStandardMaterial color="#152e41"/>
        </mesh>
        <mesh position={[0,.17,-.21]}>
          <cylinderGeometry args={[.064,.064,.04,6]}/><meshStandardMaterial color="#b6c4cd"/>
        </mesh>
        <mesh position={[0,.61,.384]} castShadow>
          <boxGeometry args={[.48,1.13,.082]}/>
          <meshStandardMaterial color={fest?"#f07e2c":"#269e90"}/>
        </mesh>
        <mesh position={[0,1.15,.473]} castShadow>
          <boxGeometry args={[.48,.07,.26]}/>
          <meshStandardMaterial color={fest?"#f07e2c":"#269e90"}/>
        </mesh>
        <mesh position={[0,1.01,.57]}>
          <boxGeometry args={[.48,.26,.065]}/>
          <meshStandardMaterial color={fest?"#f07e2c":"#269e90"}/>
        </mesh>
        {s===1 && <Marke ort={[(i-3)*.65,2.40,-.66+ruecksprung]}>
          <button type="button" className={styles.haft} aria-label={"Festhaft an Stelle "+i} aria-pressed={fest}
            onClick={()=>p.onAktion({typ:"wert",feld:"fest",wert:String(i)})}>{i}</button>
        </Marke>}
      </group>;
    })}
    {s===2 && <>
      <Anschlag seite={-1} ort={plan.weg} blockiert={!!plan.fest && bedarf.klemmtLinks}/>
      <Anschlag seite={1} ort={plan.weg} blockiert={!!plan.fest && bedarf.klemmtRechts}/>
      {plan.fest>0 && <>
        <Marke ort={[haftX(plan.fest),3.05,-1.69]}><span className={styles.skala}>Fest {plan.fest}</span></Marke>
        {[-1,1].map(seite=><Marke key={seite} ort={[seite*1.6,.94,.21]}>
          <span className={styles.skala} data-blockiert={seite<0?bedarf.klemmtLinks:bedarf.klemmtRechts}>
            {massText(seite<0?bedarf.dl:bedarf.dr)} mm
          </span>
        </Marke>)}
      </>}
    </>}
    {s!==1 && <Griff p={p} wert={s===0?plan.winkel:plan.weg} anzeigen={anzeigen}/>}
  </>;
}
