"use client";
import { Html } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as T from "three";
import { dachpunkt, deckplatz, DECKFELD, HOEHE, HUB, PLATZ, ziegelprobe } from "@/lib/lf02Deckfeld";
import type { SpielPosition } from "@/lib/lernspieleTypen";
import type { PraxisProps } from "./PraxisSzenen";
import { musterKarten } from "./WerkstattMaterial";
import styles from "./Deckfeld.module.css";

// Dünnwandiges Schulprofil mit zwei Wellen. Die rechte Lippe übergreift
// den abgesenkten linken Rand des nächsten Ziegels.
const kontur = new T.Shape();
const oben = Array.from({length:65},(_,i)=>{
  const x = -.68+i*.019;
  const d = Math.max(0,1-Math.abs(Math.abs(x)-.32)/.14);
  return new T.Vector2(x,.045+.105*Math.sin(d*Math.PI/2)**2);
});
oben.push(new T.Vector2(.575,.045), new T.Vector2(.609,.128), new T.Vector2(.68,.128));
kontur.setFromPoints([...oben,...oben.map(p=>new T.Vector2(p.x,p.y-.05)).reverse()]);
kontur.closePath();
const form = new T.ExtrudeGeometry(kontur,{depth:1.38,bevelEnabled:false});
form.translate(0,0,-.69);
const farben=["#ca5534","#d4643b","#cb502e","#e57545"];

function Pfanne({i}:{i:number}){
  return <mesh geometry={form} castShadow receiveShadow>
    <meshStandardMaterial color={farben[(i+Math.floor(i/4))%4]} roughness={.73} map={musterKarten.ton}/>
  </mesh>;
}

function Regenbahn({p,punkte,offen}:{p:PraxisProps;punkte:SpielPosition[];offen:boolean}){
  const gruppe=useRef<T.Group>(null),treffer=useRef<T.Mesh>(null);
  useFrame(()=>{
    if(!gruppe.current || !treffer.current)return;
    const t=p.uhr.current;
    gruppe.current.visible=!!p.testSignal && t>.05 && t<1;
    treffer.current.visible=!!p.testSignal && t>.38;
    gruppe.current.children.forEach((m,i)=>{
      const u=(p.reduziert?i/7:(t*2.7+i/7)%1)*(punkte.length-1);
      const k=Math.floor(u);
      const a=punkte[k], b=punkte[k+1];
      m.position.set(T.MathUtils.lerp(a[0],b[0],u-k),T.MathUtils.lerp(a[1],b[1],u-k),T.MathUtils.lerp(a[2],b[2],u-k));
    });
  });
  const ende=punkte.at(-1)!;
  return <>
    <group ref={gruppe} visible={false}>
      {Array.from({length:7},(_,i)=><mesh key={i}>
        <sphereGeometry args={[.054,10,8]}/><meshBasicMaterial color="#1ab9f3"/>
      </mesh>)}
    </group>
    <mesh ref={treffer} position={ende} rotation={[-Math.PI/2,0,0]} visible={false}>
      <ringGeometry args={[.12,.18,24]}/><meshBasicMaterial color={offen?"#eb4821":"#0b89b6"} side={T.DoubleSide}/>
    </mesh>
  </>;
}

export function Deckfeld({p,maske,wechsel}:{p:PraxisProps;maske:number;wechsel:(i:number)=>void}) {
  const {camera,gl,invalidate}=useThree();
  const wurzel=useRef<T.Group>(null);
  const beweglich=useRef<T.Group>(null);
  const zug=useRef<number|null>(null);
  const [ziel,markiere]=useState(-1);
  const [bereit,anheben]=useState(false);
  const rest=DECKFELD.filter((_,i)=>!(maske&(1<<i))).length;
  const hoch:SpielPosition=[PLATZ[0],PLATZ[1]+Math.min(3,rest-1)*.18,PLATZ[2]];
  const frei=(i:number)=>i>=0 && !(maske&(1<<i));
  function schliessen(){
    zug.current=null;markiere(-1);anheben(false);
    if(beweglich.current){
      beweglich.current.position.set(...hoch);
      beweglich.current.rotation.x=0;
    }
    invalidate();
  }
  function ort(x:number,y:number) {
    const r=gl.domElement.getBoundingClientRect();
    const strahl=new T.Raycaster();
    strahl.setFromCamera(new T.Vector2((x-r.left)*2/r.width-1,1-(y-r.top)*2/r.height),camera);
    const normal=new T.Vector3(0,Math.cos(.43),Math.sin(.43));
    const ebene=new T.Plane().setFromNormalAndCoplanarPoint(normal,new T.Vector3(...dachpunkt([0,HOEHE+.12,0])));
    const welt=strahl.ray.intersectPlane(ebene,new T.Vector3());
    if(!welt||!wurzel.current)return -1;
    const lokal=wurzel.current.worldToLocal(welt.clone());
    const i=deckplatz(lokal.x,lokal.z);
    const teil=beweglich.current;
    if(teil){
      if(frei(i))teil.position.set(...dachpunkt(DECKFELD[i]));
      else teil.position.set(...dachpunkt([T.MathUtils.clamp(lokal.x,-3,3.8),.54,T.MathUtils.clamp(lokal.z,-2,2.8)]));
      teil.position.y+=.21;
      teil.rotation.x=.43-HUB;
      invalidate();
    }
    return i;
  }
  function setzen(i:number) {
    if(!bereit || frei(i))wechsel(i);
    schliessen();
  }
  return <>
    <group ref={wurzel} position={[0,1.7,0]} rotation={[.43,0,0]}>
      {[0,1,2].map(n=><mesh key={n} position={[0,.13,1.85-1.25*n-.54]} castShadow receiveShadow>
        <boxGeometry args={[5.62,.10,.12]}/><meshStandardMaterial color="#efc385" map={musterKarten.holz}/>
      </mesh>)}
      {DECKFELD.map((pt,i)=><group key={i} position={pt} rotation={[-HUB,0,0]}
        onClick={e=>{e.stopPropagation();setzen(i);}}>
        {frei(i)?<mesh>
          <boxGeometry args={[1.22,.025,1.18]}/>
          <meshStandardMaterial color={ziel===i?"#5ee6c7":"#d4ebed"} transparent opacity={ziel===i?.85:.22}/>
        </mesh>:<Pfanne i={i}/>}
        <Html center position={[0,.12,0]} zIndexRange={[3,2]} style={{pointerEvents:"none"}}
          calculatePosition={(o,c)=>{
            const v=new T.Vector3().setFromMatrixPosition(o.matrixWorld).project(c);
            return [(v.x+1)*gl.domElement.clientWidth/2,(1-v.y)*gl.domElement.clientHeight/2];
          }}>
          <span data-deckplatz={i+1} className={styles.nummer} data-ziel={ziel===i} hidden={!frei(i)}>{i+1}</span>
        </Html>
      </group>)}
      {ziegelprobe(maske).map(({punkte,luecke},i)=><Regenbahn key={i} p={p} punkte={punkte} offen={luecke!==undefined}/>)}
    </group>
    <mesh position={[PLATZ[0],.059,PLATZ[2]]} receiveShadow>
      <boxGeometry args={[1.47,.118,1.55]}/><meshStandardMaterial color="#b4824a" map={musterKarten.holz}/>
    </mesh>
    {Array.from({length:Math.min(3,Math.max(0,rest-1))},(_,i)=>
      <group key={i} position={[PLATZ[0],PLATZ[1]+i*.18,PLATZ[2]]}><Pfanne i={i}/></group>)}
    {rest>0 && <>
      <group ref={beweglich} position={hoch}><Pfanne i={0}/></group>
      <Html center position={hoch} zIndexRange={[8,7]} calculatePosition={(o,c)=>{
        const v=new T.Vector3().setFromMatrixPosition(o.matrixWorld).project(c);
        return [(v.x+1)*gl.domElement.clientWidth/2,(1-v.y)*gl.domElement.clientHeight/2];
      }}>
        <button type="button" className={styles.griff} aria-label="Ziegel von der Palette nehmen"
          aria-pressed={bereit} onClick={e=>{e.stopPropagation();if(e.detail===0)anheben(!bereit);}}
          onPointerDown={e=>{
            if(!e.isPrimary || e.button!==0)return;
            e.stopPropagation();
            zug.current=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={e=>{if(e.pointerId===zug.current)markiere(ort(e.clientX,e.clientY));}}
          onPointerUp={e=>{
            if(e.pointerId!==zug.current)return;
            const r=e.currentTarget.getBoundingClientRect();
            const tipp=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)<r.width*.62;
            const i=ort(e.clientX,e.clientY);
            schliessen();
            if(tipp)anheben(!bereit);
            else if(frei(i))wechsel(i);
          }}
          onPointerCancel={schliessen} onLostPointerCapture={()=>{if(zug.current!==null)schliessen();}}>
          {bereit?"✓":"↖"}
        </button>
      </Html>
    </>}
  </>;
}
