"use client";
import { Html } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useState, type PointerEvent } from "react";
import * as T from "three";
import { bandfeld, bandzug, gefach, SPARREN } from "@/lib/lf08Daemmung";
import type { PraxisProps } from "./PraxisSzenen";
import { RinnenGriff } from "./RinnenGriff";
import { musterKarten } from "./WerkstattMaterial";
import styles from "./Moertelbett.module.css";

type Zug = {id:number; x:number; y:number; feld:number; band:number};
const werkzeug = new T.Vector3(3.28,-.68,.22);
const vor = new T.Vector3(0,0,1);

function Weg({p, luft, x, y, z}:{p:PraxisProps; luft:boolean; x:number; y:number; z:number}) {
  const gruppe = useRef<T.Group>(null);
  useFrame(()=>{
    const g = gruppe.current;
    if (!g) return;
    const u = p.uhr.current;
    g.visible = !!p.testSignal || p.variante.station===2;
    const bewegt = !p.reduziert && !!p.testSignal && u<1;
    g.children.forEach((m,i)=>{
      const t = (i/4 + (bewegt ? u*2 : .08))%1;
      m.position.set(luft ? Math.sin(t*Math.PI*2)*.07 : 0, t*.37, (1-t)*.88);
    });
  });
  return <group ref={gruppe} position={[x,y,z]} visible={false}>
    {[0,1,2,3].map(i=><mesh key={i} rotation={[-Math.PI/2,0,0]}>
      {luft ? <sphereGeometry args={[.067,10,8]}/> : <coneGeometry args={[.11,.20,10]}/>}
      <meshBasicMaterial color={luft?"#008be6":"#fa5017"}/>
    </mesh>)}
  </group>;
}

function Matte({x,y,tiefe}:{x:number;y:number;tiefe:number}) {
  return <mesh position={[x,y,-tiefe/2]} castShadow receiveShadow>
    <boxGeometry args={[1.44,1.947,tiefe]}/>
    <meshStandardMaterial color="#f0c663" map={musterKarten.daemmstoff} roughness={.96}/>
  </mesh>;
}

export function Daemmdach({p,plan}:{p:PraxisProps; plan:{matten:number;band:number}}) {
  const {camera,gl,invalidate}=useThree();
  const rahmen=useRef<T.Group>(null);
  const griff=useRef<T.Group>(null);
  const spur=useRef<Zug|null>(null);
  const [vorschau,zeige]=useState<Zug|null>(null);
  const station=p.variante.station;
  const schnitt=station===2, rolle=station===1;
  const cm=Number(p.antwort.werte.daemmstaerke?.replace(",",".")??18);
  const tiefe=cm*.044;
  const folienhoehe=schnitt ? .93 : .07;
  const band=vorschau?.band??plan.band;
  const aktion=(wert:number)=>p.onAktion({typ:"wert",feld:rolle?"luftdicht":"daemmung",wert:String(wert)});
  function position(o:T.Object3D,c:T.Camera):[number,number] {
    const v=new T.Vector3().setFromMatrixPosition(o.matrixWorld).project(c);
    return [(v.x+1)*gl.domElement.clientWidth/2,(1-v.y)*gl.domElement.clientHeight/2];
  }

  function bewegen(e:PointerEvent<HTMLButtonElement>) {
    const s=spur.current, wurzel=rahmen.current;
    if(!s || e.pointerId!==s.id || !wurzel || !griff.current)return;
    const r=gl.domElement.getBoundingClientRect();
    const ray=new T.Raycaster();
    ray.setFromCamera(new T.Vector2(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height),camera);
    const ebene=new T.Plane(vor.clone(),rolle ? -.1 : 0).applyMatrix4(wurzel.matrixWorld);
    const punkt=ray.ray.intersectPlane(ebene,new T.Vector3());
    if(!punkt)return;
    const {x,y}=wurzel.worldToLocal(punkt);
    const feld=rolle ? bandfeld(x,y) : gefach(x,y);
    if(rolle && feld>=0) {
      // Seitliches Ansetzen zieht keine unbeabsichtigte Spur über andere Fugen.
      if(s.feld<0 || feld%4!==s.feld%4)s.band=bandzug(plan.band,feld,feld);
      else s.band=bandzug(s.band,s.feld,feld);
    }
    s.feld=feld;
    griff.current.position.set(rolle && feld>=0 ? SPARREN[feld%4] : x,y,rolle ? .32 : .26);
    griff.current.rotation.x=rolle ? -y/.24 : 0;
    zeige({...s});
    invalidate();
  }
  function ende(){
    spur.current=null;
    zeige(null);
    if(griff.current) {
      griff.current.position.copy(werkzeug);
      griff.current.rotation.x=0;
    }
    invalidate();
  }
  const ziel=vorschau?.feld??-1;
  return <>
    {[-2.4,2.4].map(x=><group key={x} position={[x,0,-.7]}>
      <mesh position={[0,.05,0]} castShadow>
        <boxGeometry args={[.45,.10,1.66]}/><meshStandardMaterial color="#354a5c"/>
      </mesh>
      <mesh position={[0,.5,-.06]} castShadow>
        <boxGeometry args={[.12,.87,.15]}/><meshStandardMaterial color="#465c69"/>
      </mesh>
      {[-.65,.65].map(z=><mesh key={z} position={[0,.114,z]}>
        <cylinderGeometry args={[.065,.065,.028,6]}/><meshStandardMaterial color="#c2ced0" metalness={.5}/>
      </mesh>)}
    </group>)}
    <group ref={rahmen} position={[0,2.52,0]} rotation={[.32,0,0]}>
    <mesh position={[0,0,-tiefe-.04]} receiveShadow>
      <boxGeometry args={[5,3.98,.08]}/><meshStandardMaterial color="#4d5961"/>
    </mesh>
    {SPARREN.map(x=><mesh key={x} position={[x,0,-tiefe/2]} castShadow>
      <boxGeometry args={[.16,4.12,tiefe]}/>
      <meshStandardMaterial color="#c98747" map={musterKarten.laengsholz}/>
    </mesh>)}
    {Array.from({length:6},(_,i)=>{
      const x=-1.6+(i%3)*1.6, y=i<3 ? .975 : -.975;
      const voll=!!(plan.matten & (1<<i));
      return <group key={i}>
        {voll && <Matte x={x} y={y} tiefe={tiefe}/>}
        {!voll && !rolle && <Weg p={p} luft={false} x={x} y={y} z={.05}/>}
        {!voll && <mesh position={[x,y,-tiefe+.01]}>
          <boxGeometry args={[1.43,1.94,.012]}/>
          <meshStandardMaterial color={ziel===i && !rolle?"#46c7a6":schnitt?"#dc6329":"#535b5c"}/>
        </mesh>}
        {station===0 && <>
          <mesh position={[x,y,.013]} onClick={e=>{e.stopPropagation();aktion(plan.matten^(1<<i));}}>
            <planeGeometry args={[1.43,1.94]}/><meshBasicMaterial transparent opacity={0} depthWrite={false}/>
          </mesh>
          <Html center position={[x,y,.025]} calculatePosition={position} zIndexRange={[4,3]} style={{pointerEvents:"none"}}>
            <span className={styles.marke} data-nass={voll} data-gefach={i+1}>{i+1}</span>
          </Html>
        </>}
      </group>;
    })}
    {station>0 && <group position={[0,0,folienhoehe]}>
      <mesh>
        <boxGeometry args={[5.2,3.94,.018]}/>
        <meshStandardMaterial transparent opacity={schnitt ? .20 : .56} color="#c1eef0" depthWrite={false}/>
      </mesh>
      {Array.from({length:12},(_,i)=>{
        const x=SPARREN[i%4],y=1.30-Math.floor(i/4)*1.30;
        const dicht=!!(band & (1<<i));
        return <group key={i} position={[x,y,.027]}>
          <mesh>
            <boxGeometry args={[dicht ? .24 : .08,1.30,.025]}/>
            <meshStandardMaterial color={dicht?"#007765":"#124774"}/>
          </mesh>
          {!dicht && <Weg p={p} luft x={0} y={-.16} z={.01}/>}
          {rolle && <>
            <mesh position={[0,0,.03]} onClick={e=>{e.stopPropagation();aktion(plan.band^(1<<i));}}>
              <planeGeometry args={[.97,1.29]}/><meshBasicMaterial transparent opacity={0} depthWrite={false}/>
            </mesh>
            <Html center position={[0,0,.05]} calculatePosition={position} zIndexRange={[4,3]} style={{pointerEvents:"none"}}>
              <span className={styles.marke} data-nass={dicht} data-fuge={i+1}>{i+1}</span>
            </Html>
          </>}
        </group>;
      })}
    </group>}
    {schnitt ? <>
      <mesh position={[2.78,0,-.66]}>
        <boxGeometry args={[.1,.12,1.4]}/><meshStandardMaterial color="#e8952a"/>
      </mesh>
      {[0,-tiefe].map(z=><mesh key={z} position={[2.68,.04,z]}>
        <boxGeometry args={[.45,.26,.039]}/><meshStandardMaterial color={z?"#046458":"#283f52"}/>
      </mesh>)}
      <RinnenGriff p={p} feld="daemmstaerke" ort={[2.82,.05,-tiefe]} wert={cm} achse={[0,.315,-.949]}/>
    </> : <>
      <mesh position={[2.60,-.98,-.21]}><boxGeometry args={[.68,.22,.11]}/><meshStandardMaterial color="#354a5c"/></mesh>
      <group position={[3.28,-.75,-.12]}>
        <mesh position={[0,-.78,.27]} castShadow><boxGeometry args={[1.32,.09,.85]}/><meshStandardMaterial color="#3c5965"/></mesh>
        <mesh position={[0,-.72,.69]}><boxGeometry args={[1.32,.12,.045]}/><meshStandardMaterial color="#e79d3f"/></mesh>
        <mesh position={[0,0,-.05]}><boxGeometry args={[1.32,1.65,.12]}/><meshStandardMaterial color="#3c5965"/></mesh>
        {rolle && <mesh position={[0,.07,.17]} rotation={[0,0,Math.PI/2]}>
          <cylinderGeometry args={[.09,.09,.88,16]}/><meshStandardMaterial color="#c1cdd5"/>
        </mesh>}
      </group>
      <group ref={griff} position={werkzeug}>
        {rolle ? <group rotation={[0,0,Math.PI/2]}>
          <mesh castShadow><cylinderGeometry args={[.27,.27,.25,32]}/><meshStandardMaterial color="#008d79"/></mesh>
          <mesh><cylinderGeometry args={[.12,.12,.27,20]}/><meshStandardMaterial color="#eae4cf"/></mesh>
          <mesh position={[.18,0,.17]}><boxGeometry args={[.14,.28,.05]}/><meshStandardMaterial color="#b4eace"/></mesh>
        </group> : <mesh castShadow scale={vorschau ? [1.38,1.87,.31] : [.96,1.32,.42]}>
          <boxGeometry/><meshStandardMaterial color="#f0c663" map={musterKarten.daemmstoff}/>
        </mesh>}
      </group>
      <Html center position={[3.28,.39,.39]} calculatePosition={position} zIndexRange={[7,6]}>
        <button type="button" className={styles.griff} aria-label={rolle?"Klebeband ansetzen":"Dämmmatte einsetzen"}
          title="Ziehen oder antippen für das nächste freie Feld"
          onClick={e=>{
            e.stopPropagation();
            if(e.detail!==0)return;
            const wert=rolle?plan.band:plan.matten;
            const i=Array.from({length:rolle?12:6},(_,k)=>k).find(k=>!(wert&(1<<k)));
            if(i!==undefined)aktion(wert|(1<<i));
          }}
          onPointerDown={e=>{
            if(!e.isPrimary || e.button!==0)return;
            e.stopPropagation();
            spur.current={id:e.pointerId,x:e.clientX,y:e.clientY,feld:-1,band:plan.band};
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={bewegen} onPointerCancel={ende} onLostPointerCapture={ende}
          onPointerUp={e=>{
            const s=spur.current;
            if(!s||s.id!==e.pointerId)return;
            bewegen(e);
            if(Math.hypot(s.x-e.clientX,s.y-e.clientY)<6)e.currentTarget.click();
            else if(s.feld>=0)aktion(rolle?s.band:plan.matten|(1<<s.feld));
            ende();
          }}>+</button>
      </Html>
    </>}
    </group>
  </>;
}
