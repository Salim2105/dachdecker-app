"use client";
import { Html } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import * as T from "three";
import { bekleidung, DAEMMKANTE, luftprobe, raster, type Fassadenplan } from "@/lib/lf11Fassade";
import type { PraxisProps } from "./PraxisSzenen";
import { musterKarten } from "./WerkstattMaterial";
import styles from "./Fassadenschnitt.module.css";

type Punkt = [number,number,number];
const stahl="#7895a3", kante=DAEMMKANTE;
const plaetze=[[-1.42,3.8],[1.42,3.8],[-1.42,1.18],[1.42,1.18]];

function Teil({ort,mass,farbe,karte}:{ort:Punkt;mass:Punkt;farbe:string;karte?:"moertel"|"daemmstoff"|"holz"}) {
  return <mesh position={ort} castShadow receiveShadow>
    <boxGeometry args={mass}/>
    <meshStandardMaterial color={farbe} map={karte && musterKarten[karte]} roughness={karte ? .89 : .44}
      metalness={karte ? 0 : .27}/>
  </mesh>;
}

function Marke({ort,children}:{ort:Punkt;children:ReactNode}) {
  const {gl}=useThree();
  function position(o:T.Object3D,c:T.Camera):[number,number] {
    const v=new T.Vector3().setFromMatrixPosition(o.matrixWorld).project(c);
    return [(v.x+1)*gl.domElement.clientWidth/2,(1-v.y)*gl.domElement.clientHeight/2];
  }
  return <Html center position={ort} calculatePosition={position} zIndexRange={[7,6]}>{children}</Html>;
}

function Konsole({p,ort}:{p:PraxisProps;ort:Punkt}) {
  const gruppe=useRef<T.Group>(null);
  useFrame(()=>{
    if(!gruppe.current)return;
    const t=p.testSignal && !p.reduziert ? p.uhr.current : 1;
    gruppe.current.position.z=ort[2]+.82*(1-T.MathUtils.smoothstep(t,.12,.43));
  });
  return <group ref={gruppe} position={ort}>
    <Teil ort={[0,0,.052]} mass={[.65,.83,.104]} farbe={stahl}/>
    <Teil ort={[.27,0,.46]} mass={[.11,.83,.83]} farbe="#dbe3e7"/>
    {[-.225,.225].map(y=><mesh key={y} position={[-.065,y,.146]} rotation-x={Math.PI/2}>
      <cylinderGeometry args={[.092,.092,.092,6]}/>
      <meshStandardMaterial color="#354358" metalness={.6}/>
    </mesh>)}
  </group>;
}

function Massgriff({p,mm,anzeigen}:{p:PraxisProps;mm:number;anzeigen:(wert:number|null)=>void}) {
  const {camera,gl}=useThree();
  const zug=useRef<{id:number;start:number;mass:number}|null>(null);
  function ort(e:PointerEvent<HTMLButtonElement>) {
    const r=gl.domElement.getBoundingClientRect();
    const ray=new T.Raycaster();
    ray.setFromCamera(new T.Vector2(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height),camera);
    return ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,0,1),-1.3),new T.Vector3())?.x;
  }
  function bewegen(e:PointerEvent<HTMLButtonElement>) {
    const s=zug.current;
    if(!s || s.id!==e.pointerId)return;
    const x=ort(e);
    if(x===undefined)return;
    const neu=raster(bekleidung(s.mass)+x-s.start);
    anzeigen(neu);
    return neu;
  }
  function ende(){zug.current=null;anzeigen(null);}
  return <Marke ort={[bekleidung(mm)+.28,5.08,1.3]}>
    <button className={styles.griff} type="button" role="slider" aria-label="Bekleidung verschieben"
      aria-valuemin={0} aria-valuemax={60} aria-valuenow={mm} aria-valuetext={mm+" Millimeter"}
      onKeyDown={e=>{
        if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key))return;
        e.preventDefault();
        p.onAktion({typ:"spaltTaste",taste:e.key});
      }}
      onPointerDown={e=>{
        const x=ort(e);
        if(!e.isPrimary || e.button!==0 || x===undefined)return;
        e.stopPropagation();
        zug.current={id:e.pointerId,start:x,mass:mm};
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={bewegen} onPointerCancel={ende} onLostPointerCapture={ende}
      onPointerUp={e=>{
        const neu=bewegen(e);
        if(neu!==undefined)p.onAktion({typ:"wert",feld:"luftspalt",wert:String(neu)});
        ende();
      }}>↔ {mm} mm</button>
  </Marke>;
}

function Luftweg({p,mm}:{p:PraxisProps;mm:number}) {
  const breite=mm/40;
  const radius=Math.min(.115,breite*.36);
  const gruppe=useRef<T.Group>(null);
  useFrame(()=>{
    const g=gruppe.current;
    if(!g)return;
    const zeit=p.testSignal && !p.reduziert ? p.uhr.current*3 : 0;
    for(const [i,pfeil] of g.children.entries()){
      pfeil.position.y=.12+((i+.5+zeit*6)%6)*.83;
    }
  });
  return <group ref={gruppe} position={[kante+breite/2,0,1.12]}>
    {Array.from({length:6},(_,i)=><group key={i}>
      <mesh><cylinderGeometry args={[radius*.29,radius*.29,.35,12]}/><meshBasicMaterial color="#004785"/></mesh>
      <mesh position={[0,.245,0]}><coneGeometry args={[radius,.21,16]}/><meshBasicMaterial color="#004785"/></mesh>
    </group>)}
  </group>;
}

function Schnitt({p,plan}:{p:PraxisProps;plan:Fassadenplan}) {
  const [vorschau,anzeigen]=useState<number|null>(null);
  const [front,wechseln]=useState(false);
  const gruppe=useRef<T.Group>(null);
  const {invalidate}=useThree();
  const probe=luftprobe(plan);
  const mm=vorschau??(probe.gueltig ? plan.spalt! : 0);
  const aussen=bekleidung(mm), mitte=(aussen+kante)/2;
  const messen=p.variante.station===1;
  function schalten(feld:"kanalfrei"|"unten"|"oben",aktiv:boolean){
    p.onAktion({typ:"wert",feld,wert:aktiv?"0":"1"});
  }
  useFrame((_,dt)=>{
    const g=gruppe.current;
    if(!g)return;
    const ziel=front ? -Math.PI*.465 : 0;
    g.rotation.y=p.reduziert ? ziel : T.MathUtils.damp(g.rotation.y,ziel,8,Math.min(.1,dt));
    if(Math.abs(g.rotation.y-ziel)>.001)invalidate();
    else g.rotation.y=ziel;
  });
  return <>
    <group ref={gruppe}>
      <Teil ort={[-2.35,2.4,0]} mass={[.8,4.8,2.46]} farbe="#b6a48e" karte="moertel"/>
      <Teil ort={[-.95,2.4,0]} mass={[2,4.8,2.4]} farbe="#e5b651" karte="daemmstoff"/>
      {plaetze.map(([x,y],i)=>{
        const z=x*.56;
        return plan.konsolen&(1<<i) ? <group key={i}>
          <Teil ort={[(aussen-2.28)/2,y,z]} mass={[aussen+2.28,.092,.12]} farbe="#4e626f"/>
          <Teil ort={[aussen-.01,y,z]} mass={[.052,.33,.32]} farbe={stahl}/>
        </group> : <group key={i}>
          <Teil ort={[-2.02,y,z]} mass={[.13,.3,.28]} farbe="#a43517"/>
        </group>;
      })}
      {[-1,1].map(seite=><Teil key={seite} ort={[aussen+.018,2.4,seite*.7952]}
        mass={[.036,4.76,.14]} farbe={stahl}/>)}
      {Array.from({length:8},(_,i)=><group key={i} position={[aussen,.3+i*.6,0]}>
        <Teil ort={[.136,0,0]} mass={[.2,.574,2.48]} farbe={i%2?"#8e492f":"#ae6242"} karte="holz"/>
        {[-1,1].map(seite=><mesh key={seite} position={[.247,0,seite*.7952]} rotation-z={Math.PI/2}>
          <cylinderGeometry args={[.033,.033,.026,10]}/>
          <meshStandardMaterial color="#243538" metalness={.5}/>
        </mesh>)}
      </group>)}
      {!plan.kanal && mm>0 && <Teil ort={[mitte,2.39,0]} mass={[mm/40,.29,2.41]} farbe="#e05512"/>}
      {!messen && <>
        {!plan.unten && mm>0 && <Teil ort={[mitte,.112,0]} mass={[mm/40,.22,2.46]} farbe="#9f311f"/>}
        {!plan.oben && mm>0 && <Teil ort={[mitte,4.69,0]} mass={[mm/40,.22,2.46]} farbe="#9f311f"/>}
        {probe.durchgang && <Luftweg p={p} mm={mm}/>}
      </>}
      {messen && !front && <>
        <Teil ort={[kante+.75,4.35,1.265]} mass={[1.54,.038,.03]} farbe="#152f43"/>
        {Array.from({length:13},(_,i)=><Teil key={i} ort={[kante+i/8,4.27,1.265]}
          mass={[.019,i%2?.1:.22,.03]} farbe="#152f43"/>)}
        <Teil ort={[aussen,4.27,1.3]} mass={[.038,.37,.03]} farbe="#f39a27"/>
      </>}
    </group>
    {!front && plaetze.map(([x,y],i)=><Marke key={i} ort={[-1.42+x*.35,y,1.26]}>
      <span className={styles.punkt} data-fehlt={probe.fehlt.includes(i+1)}>{i+1}</span>
    </Marke>)}
    {messen && <>
      <Massgriff p={p} mm={mm} anzeigen={anzeigen}/>
      <Marke ort={[-.96,2.42,1.25]}><span className={styles.mass}>80 mm</span></Marke>
      <Marke ort={[2.38,2.38,1.24]}>
        <button type="button" className={styles.griff} aria-label="Reststück entfernen" aria-pressed={plan.kanal}
          onClick={()=>schalten("kanalfrei",plan.kanal)}>{plan.kanal?"✓ Frei":"Reststück"}</button>
      </Marke>
    </>}
    {!messen && <>
      {!front && (["oben","unten"] as const).map(feld=><Marke key={feld} ort={[2.32,feld==="oben"?4.36:.61,1.25]}>
        <button type="button" aria-label={feld==="oben"?"Austritt öffnen":"Eintritt öffnen"}
          className={styles.griff} aria-pressed={plan[feld]} onClick={()=>schalten(feld,plan[feld])}>
          {feld==="oben"?"Oben":"Unten"} {plan[feld]?"✓":"×"}
        </button>
      </Marke>)}
      <Marke ort={[-1.98,5.24,.15]}>
        <button type="button" className={styles.griff} onClick={()=>wechseln(!front)}>
          {front?"Schnitt":"Außenseite"}
        </button>
      </Marke>
    </>}
  </>;
}

export function Fassadenschnitt({p,plan}:{p:PraxisProps;plan:Fassadenplan}) {
  if(p.variante.station!==0)return <Schnitt key={p.variante.station} p={p} plan={plan}/>;
  return <>
    <Teil ort={[0,2.46,-.56]} mass={[5.65,4.92,.66]} farbe="#c2afa0" karte="moertel"/>
    {plaetze.map(([x,y],i)=>{
      const sitzt=!!(plan.konsolen&(1<<i));
      return <group key={i}>
        {sitzt && <Konsole p={p} ort={[x,y,-.23]}/>}
        {!sitzt && [-.225,.225].map(dy=><mesh key={dy} position={[x-.065,y+dy,-.22]}>
          <ringGeometry args={[.06,.107,24]}/><meshBasicMaterial color="#ffcd64"/>
        </mesh>)}
        <Marke ort={[x-.92,y,.25]}>
          <button type="button" className={styles.ziel} aria-label={"Konsole "+(i+1)+" einsetzen"} aria-pressed={sitzt}
            onClick={()=>p.onAktion({typ:"wert",feld:"anker",wert:String(plan.konsolen^(1<<i))})}>{i+1}</button>
        </Marke>
      </group>;
    })}
  </>;
}
