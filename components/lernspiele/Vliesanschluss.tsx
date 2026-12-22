"use client";
import { Html } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useState, type PointerEvent } from "react";
import * as T from "three";
import { breite, ECKEN, rollen, vliesFeld, type Anschluss, type Bahn } from "@/lib/lf10Abdichtung";
import { musterKarten } from "./WerkstattMaterial";
import type { PraxisProps } from "./PraxisSzenen";
import styles from "./Moertelbett.module.css";

type Zug = {id:number; x:number; y:number; weg:number; maske:number; punkt:Bahn|null; drehung:number};
const wand = new T.Plane(new T.Vector3(0,0,1),1.05);
const boden = new T.Plane(new T.Vector3(0,1,0),-.25);

function treffer(strahl:T.Ray) {
  const w=strahl.intersectPlane(wand,new T.Vector3());
  const b=strahl.intersectPlane(boden,new T.Vector3());
  if(w && w.y>=.25 && w.y<=2.45 && strahl.direction.z<0)
    return {x:w.x,y:2.45-w.y};
  if(b && b.z>=-1.05 && b.z<=1.55 && strahl.direction.y<0)
    return {x:b.x,y:3.25+b.z};
  return null;
}

function Walze({p,zug}:{p:PraxisProps;zug:{current:Zug|null}}) {
  const g=useRef<T.Group>(null),rolle=useRef<T.Mesh>(null);
  useFrame(()=>{
    if(!g.current || !rolle.current)return;
    const hand=zug.current;
    const t=p.uhr.current;
    const probe=p.testSignal && !p.reduziert && t<1 && !hand;
    const spalte=Math.min(2,Math.floor(t*3));
    const lauf=T.MathUtils.smoothstep(t*3-spalte,0,.8);
    const punkt=hand?.punkt ?? (probe ? {
      x:(spalte-1+(spalte<2?T.MathUtils.smoothstep(t*3-spalte,.8,1):0))*1.6,
      y:.18+4.44*(spalte===1?1-lauf:lauf),
    }:null);
    if(!punkt) {
      g.current.position.set(3.14,.42,.26);
      g.current.rotation.x=0;
      return;
    }
    const {x,y}=punkt;
    // Der Zylinder berührt die jeweils aktive Fläche und dreht an der Kehle.
    g.current.position.set(x,Math.max(.43,2.45-y),Math.max(-.87,y-3.25));
    g.current.rotation.x=(1-T.MathUtils.smoothstep(y,2.02,2.38))*Math.PI/2;
    rolle.current.rotation.y=-(hand?.drehung ?? y/.16);
  });
  return <group ref={g}>
    <group rotation-z={Math.PI/2}><mesh ref={rolle} castShadow>
      <cylinderGeometry args={[.16,.16,.84,30]}/>
      <meshStandardMaterial color="#53b7af" map={musterKarten.moertel}/>
    </mesh></group>
    <mesh position={[.46,.17,0]}>
      <boxGeometry args={[.05,.39,.05]}/><meshStandardMaterial color="#aabbcb" metalness={.5}/>
    </mesh>
    <mesh position={[.23,.36,0]}>
      <boxGeometry args={[.51,.05,.05]}/><meshStandardMaterial color="#aabbcb" metalness={.5}/>
    </mesh>
    <mesh position={[0,.62,0]}>
      <cylinderGeometry args={[.074,.095,.57,16]}/><meshStandardMaterial color="#ec9042"/>
    </mesh>
  </group>;
}

export function Vliesanschluss({p,plan}:{p:PraxisProps;plan:Anschluss}) {
  const s=p.variante.station;
  const {camera,gl,invalidate}=useThree();
  function position(o:T.Object3D,c:T.Camera):[number,number] {
    const v=new T.Vector3().setFromMatrixPosition(o.matrixWorld).project(c);
    return [(v.x+1)*gl.domElement.clientWidth/2,(1-v.y)*gl.domElement.clientHeight/2];
  }
  const zug=useRef<Zug|null>(null);
  const [vorschau,zeigen]=useState<number|null>(null);
  const harz=vorschau??plan.harz, breit=breite(plan.vlies);
  const w=p.antwort.werte;
  const setze=(feld:string,wert:number)=>p.onAktion({typ:"wert",feld,wert:String(wert)});
  function bewegen(e:PointerEvent<HTMLButtonElement>){
    const a=zug.current;
    if(!a || a.id!==e.pointerId)return;
    const r=gl.domElement.getBoundingClientRect();
    const ray=new T.Raycaster();
    ray.setFromCamera(new T.Vector2(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height),camera);
    a.weg=Math.max(a.weg,Math.hypot(e.clientX-a.x,e.clientY-a.y));
    const ort=treffer(ray.ray);
    if(!ort || vliesFeld(ort,plan.vlies)<0){a.punkt=null;invalidate();return;}
    a.maske=rollen(a.maske,a.punkt??ort,ort,plan.vlies);
    if(a.punkt)a.drehung+=(ort.y-a.punkt.y)/.16;
    a.punkt=ort;
    zeigen(a.maske);
    invalidate();
  }
  function ende(){zug.current=null;zeigen(null);invalidate();}
  function weiter(){if(plan.harz<63)setze("harz",plan.harz|(plan.harz+1));}
  return <>
    <mesh position={[0,.125,.23]} receiveShadow>
      <boxGeometry args={[7.3,.25,3.16]}/>
      <meshStandardMaterial color="#adb5ac" map={musterKarten.moertel}/>
    </mesh>
    <mesh position={[0,1.52,-1.16]} receiveShadow>
      <boxGeometry args={[7.3,2.54,.22]}/>
      <meshStandardMaterial color="#b4b8aa" map={musterKarten.moertel}/>
    </mesh>
    {[0,1].map(reihe=><group key={reihe} position={reihe?[0,.25,.25]:[0,1.35,-1.05]}
      rotation-x={reihe?-Math.PI/2:0}>
      {[-1,1].map(seite=><mesh key={seite} position={[seite*2.41,0,.064]}>
        <boxGeometry args={[.039,reihe?2.65:2.28,.008]}/><meshBasicMaterial color="#ffca31"/>
      </mesh>)}
      {[0,1,2].map(j=>{
        const i=reihe*3+j, ecke=ECKEN.findIndex(v=>v===i);
        const offen=ecke>=0 && !(plan.grund & (1<<ecke));
        const nass=!!(harz & (1<<i));
        const deckung=s===2 && nass ? T.MathUtils.clamp(Number(w.deckharz.replace(",","."))||0,0,100)/100 : 0;
        const h=reihe?2.6:2.2;
        return <group key={j}>
          {s>0 && <group position={[(j-1)*breit/3,0,.014]}>
            <mesh receiveShadow onClick={s===1?e=>{e.stopPropagation();setze("harz",harz^(1<<i));}:undefined}>
              <boxGeometry args={[breit/3-.01,h,.026]}/>
              <meshStandardMaterial map={musterKarten.moertel} color={nass?"#277575":"#ffefd2"} roughness={nass ? .27 : .94}/>
            </mesh>
            {deckung>0 && <mesh position={[0,h*(1-deckung)/2,.022]}>
              <boxGeometry args={[breit/3-.012,h*deckung,.016]}/>
              <meshStandardMaterial color="#599bba" roughness={.35}/>
            </mesh>}
          </group>}
          {ecke>=0 && (s===0 || offen) && <group position={[(j-1)*1.6,0,.077]}
            onClick={s===0?e=>{e.stopPropagation();setze("grund",plan.grund^(1<<ecke));}:undefined}>
            <mesh><circleGeometry args={[.39,32]}/><meshStandardMaterial color={offen?"#653818":"#137e62"}/></mesh>
            {offen ? [-1,1].map(k=><mesh key={k} rotation-z={k*.785} position={[0,0,.008]}>
              <boxGeometry args={[.52,.083,.01]}/><meshBasicMaterial color="#ffb951"/>
            </mesh>) : <mesh position={[0,0,.008]}><ringGeometry args={[.16,.205,24]}/><meshBasicMaterial color="white"/></mesh>}
          </group>}
        </group>;
      })}
    </group>)}
    {s===2 && [0,1,2].map(i=>Number(w.blasen)&(1<<i)?<mesh key={i} position={[(i-1)*breit/3,.30,-.66]}
      onClick={e=>{e.stopPropagation();setze("blasen",Number(w.blasen)^(1<<i));}}>
      <sphereGeometry args={[.278,24,16,0,Math.PI*2,0,Math.PI/2]}/>
      <meshStandardMaterial color="#e99847" roughness={.22}/>
    </mesh>:null)}
    {s===1 && <>
      <Walze p={p} zug={zug}/>
      <Html center calculatePosition={position} position={[3.14,2.1,.26]} zIndexRange={[7,6]}>
        <button className={styles.griff} style={{width:44,height:44}} type="button" aria-label="Vlies mit Harz rollen"
          onClick={e=>{e.stopPropagation();if(e.detail===0)weiter();}}
          onPointerDown={e=>{
            if(!e.isPrimary || e.button!==0)return;
            e.stopPropagation();
            zug.current={id:e.pointerId,x:e.clientX,y:e.clientY,weg:0,maske:plan.harz,punkt:null,drehung:0};
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={bewegen} onPointerCancel={ende} onLostPointerCapture={ende}
          onPointerUp={e=>{
            const a=zug.current;
            if(!a || a.id!==e.pointerId)return;
            bewegen(e);
            if(a.weg<6)weiter();
            else if(a.maske!==plan.harz)setze("harz",a.maske);
            ende();
          }}>↕</button>
      </Html>
    </>}
  </>;
}
