"use client";
import { Html } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useState, type PointerEvent } from "react";
import * as T from "three";
import { BETT, moertelfeld, streichen, type Strich } from "@/lib/lf03Mauer";
import { musterKarten } from "./WerkstattMaterial";
import type { PraxisProps } from "./PraxisSzenen";
import styles from "./Moertelbett.module.css";

const blatt=new T.Shape();
blatt.moveTo(-.41,-.32);
blatt.lineTo(.41,-.32);
blatt.lineTo(.28,.11);
blatt.lineTo(0,.66);
blatt.lineTo(-.28,.11);
blatt.closePath();
const form=new T.ExtrudeGeometry(blatt,{depth:.035,bevelEnabled:false});
const parkplatz=new T.Vector3(3.62,.21,1.44);

type Zug={id:number; maske:number; letzter:Strich|null; weg:number; x:number; y:number};

export function Moertelbett({p,maske}:{p:PraxisProps;maske:number}){
  const {camera,gl,invalidate}=useThree();
  const kelle=useRef<T.Group>(null);
  const probe=useRef<T.Group>(null);
  const luecken=useRef<T.Group>(null);
  const zug=useRef<Zug|null>(null);
  const [vorschau,zeige]=useState<number|null>(null);
  const [abziehen,modus]=useState(false);
  const aktuell=vorschau??maske;
  const setzen=(wert:number)=>p.onAktion({typ:"wert",feld:"moertel",wert:String(wert)});

  function spur(e:PointerEvent<HTMLButtonElement>){
    const s=zug.current;
    if(!s||s.id!==e.pointerId)return;
    const rect=gl.domElement.getBoundingClientRect();
    const ray=new T.Raycaster();
    ray.setFromCamera(new T.Vector2(2*(e.clientX-rect.left)/rect.width-1,1-2*(e.clientY-rect.top)/rect.height),camera);
    const punkt=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),-.96),new T.Vector3());
    s.weg=Math.max(s.weg,Math.hypot(e.clientX-s.x,e.clientY-s.y));
    if(!punkt || moertelfeld(punkt)<0){s.letzter=null;return;}
    s.maske=streichen(s.maske,s.letzter??punkt,punkt,abziehen);
    s.letzter=punkt;
    zeige(s.maske);
    invalidate();
  }
  function ende(){
    zug.current=null;
    zeige(null);
    invalidate();
  }
  useFrame(()=>{
    const u=p.uhr.current;
    const phase=p.reduziert ? Math.floor(u*8)/8 : u;
    if(probe.current){
      const hub=T.MathUtils.smoothstep(phase,.42,.62)*(1-T.MathUtils.smoothstep(phase,.68,.86));
      probe.current.visible=!!p.testSignal && hub>0;
      probe.current.position.y=1.27+(1-hub)*1.9+(aktuell===511?0:.45);
    }
    if(luecken.current)luecken.current.visible=!!p.testSignal && phase>=.38;
    const g=kelle.current;
    if(!g)return;
    const pos=zug.current?.letzter;
    if(pos){
      g.position.set(pos.x,1.01,pos.z);
      g.rotation.y=abziehen?Math.PI:0;
    }else{
      g.position.copy(parkplatz);
      g.rotation.y=-.4;
    }
  });

  return <>
    <mesh position={[0,.4,0]} castShadow receiveShadow>
      <boxGeometry args={[5.28,.8,2.7]}/>
      <meshStandardMaterial map={musterKarten.ton} color="#c17d54"/>
    </mesh>
    {BETT.map(([x,y,z],i)=>{
      const nass=!!(aktuell&(1<<i));
      return <group key={i} position={[x,0,z]}>
        <mesh position={[0,nass?.88:.81,0]} castShadow receiveShadow
          onClick={e=>{e.stopPropagation();if(!zug.current)setzen(maske^(1<<i));}}>
          <boxGeometry args={[nass?1.7:1.62,nass?.16:.02,nass?.85:.78]}/>
          <meshStandardMaterial map={musterKarten.moertel} color={nass?"#d0cfc2":"#774733"} roughness={.96}/>
        </mesh>
        {nass && [-.27,-.09,.09,.27].map(v=><mesh key={v} position={[0,.961,v]} rotation={[0,0,Math.PI/2]}>
          <cylinderGeometry args={[.023,.023,1.69,8]}/>
          <meshStandardMaterial color="#b4b1a3" roughness={.98}/>
        </mesh>)}
        <Html center position={[0,y,0]} style={{pointerEvents:"none"}} zIndexRange={[3,2]}
          calculatePosition={(o,c)=>{
            const v=new T.Vector3().setFromMatrixPosition(o.matrixWorld).project(c);
            return [(v.x+1)*gl.domElement.clientWidth/2,(1-v.y)*gl.domElement.clientHeight/2];
          }}>
          <span className={styles.marke} data-lager={i+1} data-nass={nass}>{i+1}</span>
        </Html>
      </group>;
    })}
    <group ref={probe} visible={false}>
      {BETT.map(([x,,z],i)=><mesh key={i} position={[x,0,z]} castShadow>
        <boxGeometry args={[1.66,.57,.81]}/><meshStandardMaterial map={musterKarten.ton} color="#c27f5e"/>
      </mesh>)}
    </group>
    <group ref={luecken} visible={false}>
      {BETT.map(([x,,z],i)=>!(aktuell & (1<<i)) && <mesh key={i} position={[x,.832,z]} rotation={[-Math.PI/2,0,0]}>
        <planeGeometry args={[1.55,.72]}/><meshBasicMaterial color="#c54a20"/>
      </mesh>)}
    </group>
    <mesh position={[3.62,.09,1.44]}>
      <boxGeometry args={[1.44,.18,1.95]}/>
      <meshStandardMaterial color="#ac7d52" map={musterKarten.holz}/>
    </mesh>
    <group ref={kelle} position={parkplatz}>
      <mesh geometry={form} rotation={[-Math.PI/2,0,0]} castShadow>
        <meshStandardMaterial color="#c5d3d5" metalness={.55} roughness={.34}/>
      </mesh>
      <mesh position={[0,.17,.22]} rotation={[-.64,0,0]} castShadow>
        <cylinderGeometry args={[.041,.041,.37,12]}/><meshStandardMaterial color="#667a8b"/>
      </mesh>
      <mesh position={[0,.32,.49]} rotation={[Math.PI/2,0,0]} castShadow>
        <cylinderGeometry args={[.09,.088,.64,16]}/><meshStandardMaterial color="#df8b3c" map={musterKarten.holz}/>
      </mesh>
    </group>
    <Html center position={[3.62,.36,1.44]} zIndexRange={[7,6]} calculatePosition={(o,c)=>{
      const v=new T.Vector3().setFromMatrixPosition(o.matrixWorld).project(c);
      return [(v.x+1)*gl.domElement.clientWidth/2,(1-v.y)*gl.domElement.clientHeight/2-26];
    }}>
      <button type="button" className={styles.griff} aria-label="Mörtel mit der Kelle abziehen" aria-pressed={abziehen}
        title="Ziehen zum Bearbeiten · Antippen wechselt zwischen Auftragen und Abziehen"
        onClick={e=>{e.stopPropagation();if(e.detail===0)modus(!abziehen);}}
        onPointerDown={e=>{
          if(!e.isPrimary||e.button!==0)return;
          e.stopPropagation();
          zug.current={id:e.pointerId,maske,letzter:null,weg:0,x:e.clientX,y:e.clientY};
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={spur}
        onPointerUp={e=>{
          const s=zug.current;
          if(!s||s.id!==e.pointerId)return;
          spur(e);
          if(s.weg<6)modus(!abziehen);
          else if(s.maske!==maske)setzen(s.maske);
          ende();
        }}
        onPointerCancel={ende} onLostPointerCapture={ende}>{abziehen?"−":"+"}</button>
    </Html>
  </>;
}
