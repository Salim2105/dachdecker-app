"use client";

import { Html } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as T from "three";
import { HOLZ_MASSSTAB as MASSTAB, holzPosition, FUGE_MM, anrissMm, brettlaenge, saegeweg, schnitt } from "@/lib/lf05Holz";
import type { SpielPosition } from "@/lib/lernspieleTypen";
import type { PraxisProps } from "./PraxisSzenen";
import { musterKarten, saegeblatt } from "./WerkstattMaterial";
import { RinnenGriff as Griff } from "./RinnenGriff";
import styles from "./Holzwerkstatt.module.css";

const UNTEN=1.02, DICKE=.58, OBEN=UNTEN+DICKE;
const spalt=FUGE_MM*MASSTAB;
const blau="#175666", holz="#efbe80", stahl="#becbd3";

function Teil({ort,mass,farbe,holzart=false}:{ort:SpielPosition;mass:SpielPosition;farbe:string;holzart?:boolean}){
  return <mesh position={ort} castShadow receiveShadow>
    <boxGeometry args={mass}/>
    <meshStandardMaterial color={farbe} map={holzart?musterKarten.holz:null} roughness={holzart?.86:.55}/>
  </mesh>;
}

function Massband({cm,anfang}:{cm:number;anfang:number}){
  const karte=useMemo(()=>{
    const c=document.createElement("canvas");
    c.width=cm*20+68;c.height=104;
    const g=c.getContext("2d")!;
    g.fillStyle="#ffda67";g.fillRect(0,0,c.width,c.height);
    g.textAlign="center";g.font="bold 54px system-ui";
    for(let i=0;i<=cm;i++){
      const x=34+i*20;
      g.fillStyle=i%10===0?"#742c11":"#292a21";
      g.fillRect(x-2,0,i%5?2:4,i%10===0?43:i%5===0?32:17);
      if(i%10===0)g.fillText(String(i),x,91);
    }
    const t=new T.CanvasTexture(c);
    t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
    return t;
  },[cm]);
  useEffect(()=>()=>karte.dispose(),[karte]);
  return <mesh position={[anfang+cm*5*MASSTAB,OBEN+.012,.29]} rotation={[-Math.PI/2,0,0]}>
    <planeGeometry args={[(cm+3.4)*10*MASSTAB,.442]}/>
    <meshBasicMaterial map={karte}/>
  </mesh>;
}

function Zwinge({x}:{x:number}){
  return <group position={[x,0,0]}>
    <Teil ort={[0,1.31,-1.69]} mass={[.11,1.49,.14]} farbe={stahl}/>
    <Teil ort={[0,.58,-.92]} mass={[.23,.12,1.75]} farbe={blau}/>
    <Teil ort={[0,1.93,-.82]} mass={[.23,.14,1.96]} farbe={blau}/>
    <mesh position={[0,2.01,.05]}><cylinderGeometry args={[.048,.048,.68,12]}/><meshStandardMaterial color={stahl}/></mesh>
    <mesh position={[0,OBEN+.05,.05]}><cylinderGeometry args={[.145,.145,.1,18]}/><meshStandardMaterial color="#273743"/></mesh>
    <Teil ort={[0,2.37,.05]} mass={[.36,.1,.11]} farbe="#dd632b"/>
  </group>;
}

function Auflager({p}:{p:PraxisProps}){
  const mm=Number(p.antwort.werte.abstand?.replace(",", "."))||0;
  const h=mm*.021;
  const ring=useRef<T.Mesh>(null);
  useFrame(()=>{
    if(!ring.current)return;
    const t=p.reduziert?1:p.uhr.current;
    ring.current.scale.setScalar(.2+.75*t);
    ring.current.visible=!!p.testSignal && t<1;
  });
  return <>
    <Teil ort={[0,.12,0]} mass={[7.65,.24,2.7]} farbe="#918c82"/>
    <Teil ort={[0,.30,0]} mass={[7.48,.12,2.58]} farbe="#388fb6"/>
    <mesh ref={ring} position={[-2.8,.366,.91]} rotation={[-Math.PI/2,0,0]}>
      <ringGeometry args={[.3,.33,32]}/><meshBasicMaterial color="#dceff6"/>
    </mesh>
    {[-2.46,2.46].map(x=><Teil key={x} ort={[x,.30+h/2,0]} mass={[.42,.12+h,1.24]} farbe={blau}/>)}
    <Teil ort={[0,.65+h,0]} mass={[6.9,.58,1.1]} farbe={holz} holzart/>
    {h>0 && <Teil ort={[0,.36+h/2,.61]} mass={[.04,h,.04]} farbe="#ffbc26"/>}
    {[.36,.36+h].map((y,i)=><Teil key={i} ort={[0,y,.61]} mass={[.36,.035,.04]} farbe="#ffbc26"/>)}
    <Griff p={p} feld="abstand" wert={mm} ort={[0,.94+h,0]} achse={[0,1,0]}/>
  </>;
}

function Tisch({a,b}:{a:number;b:number}){
  const x=(a+b)/2;
  return <>
    <Teil ort={[x,.83,0]} mass={[b-a,.38,3.16]} farbe="#647b82"/>
    <Teil ort={[x,.82,1.59]} mass={[b-a,.29,.03]} farbe={blau}/>
    {[-1,1].map(k=><Teil key={k} ort={[x+k*(b-a)*.32,.32,0]} mass={[.19,.64,2.38]} farbe={blau}/>)}
  </>;
}

function Schnitt({p,links,rest,mitte}:{p:PraxisProps;links:number;rest:number;mitte:number}){
  const {saege,gespannt}=p.antwort.werte;
  const ziel=Number(saege)/25;
  const zug=useRef(ziel);
  const blatt=useRef<T.Group>(null), rechts=useRef<T.Group>(null), steg=useRef<T.Mesh>(null);
  const {invalidate,gl}=useThree();
  const fest=gespannt==="1";
  useEffect(()=>{invalidate();},[invalidate,ziel]);
  useFrame((_,dt)=>{
    if(!blatt.current||!steg.current||!rechts.current)return;
    const vorfuehren=p.testSignal>0 && p.uhr.current<1;
    const u=p.reduziert?Math.floor(p.uhr.current*16)/16:p.uhr.current;
    if(vorfuehren)zug.current=ziel*T.MathUtils.smoothstep(u,.08,.91);
    else if(p.reduziert || !fest || zug.current>ziel)zug.current=ziel;
    else if(zug.current<ziel){
      zug.current=Math.min(ziel,zug.current+Math.min(.075,dt)*1.8);
      invalidate();
    }
    const {tiefe,hub,ausheben}=saegeweg(zug.current);
    const hoehe=DICKE*(1-tiefe);
    steg.current.visible=hoehe>.0001;
    steg.current.scale.y=Math.max(.0001,hoehe);
    steg.current.position.y=UNTEN+hoehe/2;
    blatt.current.visible=fest && ausheben<.999;
    blatt.current.position.set(mitte,OBEN+.17-DICKE*tiefe+.94*ausheben,.02+.45*hub);
    rechts.current.position.x=.24*T.MathUtils.smoothstep(ausheben,.68,1);
  });
  const ziehen=useRef<{x:number;y:number;id:number}|null>(null);
  const hub=()=>p.onAktion({typ:"wert",feld:"saege",wert:String(Number(saege)+25)});
  return <>
    <Tisch a={-4.1} b={mitte-.056}/>
    <Teil ort={[mitte-spalt/2-links/2,UNTEN+DICKE/2,0]} mass={[links,DICKE,1.1]} farbe={holz} holzart/>
    <mesh ref={steg} position={[mitte,UNTEN+DICKE/2,0]} scale={[1,DICKE,1]}>
      <boxGeometry args={[spalt,1,1.1]}/><meshStandardMaterial color="#976038"/>
    </mesh>
    <group ref={rechts}>
      <Tisch a={mitte+.056} b={4.1}/>
      <Teil ort={[mitte+spalt/2+rest/2,UNTEN+DICKE/2,0]} mass={[rest,DICKE,1.1]} farbe="#cc935a" holzart/>
      {fest && <Zwinge x={mitte+spalt/2+rest/2}/>}
    </group>
    {fest && <Zwinge x={mitte-spalt/2-links/2}/>}
    <group ref={blatt}>
      <mesh position={[.0105,0,0]} rotation={[0,-Math.PI/2,0]} scale={[1.3,1,1]} castShadow>
        <extrudeGeometry args={[saegeblatt,{depth:.021,bevelEnabled:false}]}/>
        <meshStandardMaterial color={stahl} metalness={.5} roughness={.33} side={T.DoubleSide}/>
      </mesh>
      <group position={[0,.15,1.32]}>
        {[-1,1].map(k=><group key={k}>
          <Teil ort={[0,k*.25,0]} mass={[.16,.13,.8]} farbe="#de662a"/>
          <Teil ort={[0,0,k*.33]} mass={[.16,.52,.14]} farbe={k===1?"#873a1d":"#de662a"}/>
        </group>)}
      </group>
    </group>
    {fest && ziel<4 && <Html center position={[mitte,OBEN+.24,1.38]} zIndexRange={[7,6]}
      calculatePosition={(o,c)=>{
        const v=new T.Vector3().setFromMatrixPosition(o.matrixWorld).project(c);
        const {clientWidth:w,clientHeight:h}=gl.domElement;
        return [T.MathUtils.clamp((1+v.x)*w/2,44,w-44),T.MathUtils.clamp((1-v.y)*h/2+38,32,h-36)];
      }}>
      <button type="button" className={styles.hub} aria-label="Säge am Griff führen"
        onClick={e=>{if(e.detail===0)hub();}}
        onPointerDown={e=>{
          if(!e.isPrimary||e.button!==0)return;
          e.stopPropagation();
          ziehen.current={x:e.clientX,y:e.clientY,id:e.pointerId};
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onLostPointerCapture={()=>{ziehen.current=null;}}
        onPointerUp={e=>{
          const z=ziehen.current;
          if(!z||e.pointerId!==z.id)return;
          ziehen.current=null;
          const weg=Math.hypot(e.clientX-z.x,e.clientY-z.y);
          if(weg<6||Math.abs(e.clientY-z.y)>22)hub();
        }}>↕ {ziel}/4</button>
    </Html>}
  </>;
}

export function Holzwerkstatt({p}:{p:PraxisProps}){
  const s=p.variante.station;
  const mm=brettlaenge(p.variante);
  const laenge=mm*MASSTAB, links=-laenge/2;
  const w=p.antwort.werte;
  const anriss=s===0?anrissMm(w.anriss,mm):Number(w.schnittmass)||null;
  const x=holzPosition(mm,anriss??0);
  const kerbe=schnitt(mm,anriss??0,Number(w.schnittseite));
  const stift=useRef<T.Group>(null);
  useFrame(()=>{
    if(!stift.current)return;
    const u=p.reduziert?Math.floor(p.uhr.current*8)/8:p.uhr.current;
    stift.current.visible=!!p.testSignal && u>.25 && u<.83;
    stift.current.position.z=T.MathUtils.lerp(-.49,.47,T.MathUtils.smoothstep(u,.25,.83));
  });
  if(s===2)return <Auflager p={p}/>;
  return <>
    {!(s===1 && kerbe) && <Tisch a={-4.1} b={4.1}/>}
    {s===1 && kerbe ?
      <Schnitt p={p} links={kerbe.links*MASSTAB} rest={kerbe.rest*MASSTAB} mitte={holzPosition(mm,kerbe.mitte)}/> :
      <Teil ort={[0,UNTEN+DICKE/2,0]} mass={[laenge,DICKE,1.1]} farbe={holz} holzart/>}
    {anriss!==null && w.saege!=="100" && <Teil ort={[x,OBEN+.023,0]} mass={[.026,.018,1.12]} farbe="#6b230f"/>}
    {s===0 && <>
      <Massband cm={mm/10} anfang={links}/>
      <Teil ort={[links-.06,1.38,0]} mass={[.11,.72,1.4]} farbe={blau}/>
      {anriss!==null && <>
        <Teil ort={[x-.14,OBEN+.067,0]} mass={[.25,.084,1.68]} farbe={stahl}/>
        <Teil ort={[x-.42,OBEN+.018,-.69]} mass={[.83,.24,.25]} farbe="#b84c1c"/>
        <group ref={stift} position={[x,OBEN+.033,0]} rotation={[0,0,-.26]}>
          <mesh position={[0,.46,0]}><cylinderGeometry args={[.056,.056,.68,6]}/><meshStandardMaterial color="#df6427"/></mesh>
          <mesh position={[0,.06,0]}><cylinderGeometry args={[.056,.004,.12,6]}/><meshStandardMaterial color="#504132"/></mesh>
        </group>
      </>}
      <Griff p={p} feld="anriss" wert={(anriss??300)/10} ort={[(anriss===null?links+300*MASSTAB:x)-.1,OBEN+.14,-.66]} achse={[1,0,0]}/>
    </>}
  </>;
}
