"use client";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as T from "three";
import { ANSCHLUSS, bauzustand, rohrboegen, teilWechsel } from "@/lib/lf07Montage";
import { rinnenGeometrie, type RinnenSituation } from "@/lib/lernspieleRinne";
import type { SpielPosition as Ort } from "@/lib/lernspieleTypen";
import type { PraxisProps } from "./PraxisSzenen";
import { RinnenGriff } from "./RinnenGriff";
import styles from "./RohrBedienung.module.css";

const metall = "#85b8c2", kupfer = "#df9456", stahl = "#294e63";

function Hülse({ r, h, y=0, farbe=metall, unten=r }: {r:number; h:number; y?:number; farbe?:string; unten?:number}) {
  return <mesh position={[0,y,0]} castShadow receiveShadow>
    <cylinderGeometry args={[r,unten,h,32,1,true]}/>
    <meshStandardMaterial color={farbe} metalness={.53} roughness={.29} side={T.DoubleSide}/>
  </mesh>;
}
function Stutzen() {
  return <>
    <Hülse r={.223} unten={.104} h={.166} farbe={kupfer}/>
    <Hülse r={.232} h={.038} y={.078} farbe="#fec178"/>
    <Hülse r={.118} h={.04} y={-.075} farbe="#9c6138"/>
    {[-1,1].map(n=><mesh key={n} position={[n*.195,.096,0]} rotation={[0,0,n*.3]} castShadow>
      <boxGeometry args={[.044,.088,.09]}/><meshStandardMaterial color={kupfer}/>
    </mesh>)}
  </>;
}
function Bogen({punkte, mitte, oben}: {punkte:Ort[]; mitte:Ort; oben:boolean}) {
  const kurve=useMemo(()=>new T.CatmullRomCurve3(punkte.map(q=>new T.Vector3(...q).sub(new T.Vector3(...mitte)))),[punkte,mitte]);
  const stoss=kurve.getPoint(0);
  const orientierung=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),kurve.getTangent(0));
  return <>
    <mesh castShadow receiveShadow>
      <tubeGeometry args={[kurve,32,.102,24,false]}/>
      <meshStandardMaterial color={oben?"#9ac5ca":metall} metalness={.48} roughness={.29} side={T.DoubleSide}/>
    </mesh>
    <group position={stoss} quaternion={orientierung}>
      <Hülse h={.052} r={.117} farbe={stahl}/>
      <Hülse h={.012} r={.119} y={.014} farbe={kupfer}/>
    </group>
  </>;
}
function Schelle({wand}: {wand:number}) {
  return <>
    <Hülse r={.126} h={.074} farbe={stahl}/>
    <Hülse r={.128} h={.026} farbe="#758b96"/>
    {[-1,1].map(n=><group key={n} position={[n*.143,0,0]}>
      <mesh castShadow><boxGeometry args={[.072,.069,.024]}/><meshStandardMaterial color={stahl}/></mesh>
      <mesh position={[0,0,.022]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.021,.021,.022,6]}/><meshStandardMaterial color="#ffd89a"/></mesh>
    </group>)}
    {wand>0 && <>
      <mesh position={[0,0,-(.12+wand)/2]} rotation={[Math.PI/2,0,0]}>
        <cylinderGeometry args={[.026,.026,wand-.12,10]}/><meshStandardMaterial color={stahl}/>
      </mesh>
      <mesh position={[0,0,-wand]}><boxGeometry args={[.15,.124,.04]}/><meshStandardMaterial color={stahl}/></mesh>
    </>}
  </>;
}

type Zug = { id:number; x:number; y:number; dx:number; dy:number };
function MontageTeil({ablage,ziel,drehung=0,liegend=false,aktiv,sitzt,p,name,wechsel,children}: {
  ablage:Ort; ziel:Ort; drehung?:number; liegend?:boolean; aktiv:boolean; sitzt:boolean;
  p:PraxisProps; name:string; wechsel:()=>void; children:ReactNode;
}) {
  const {camera,gl,invalidate}=useThree();
  const gruppe=useRef<T.Group>(null);
  const zug=useRef<Zug|null>(null);
  const [heben,ziehe]=useState<number|null>(null);
  const t=useRef(sitzt?1:0);
  const drehen=liegend?Math.PI/2:0;
  const ort=sitzt?ziel:ablage;
  const [x,y,z]=ziel;
  const soll=useMemo(()=>new T.Vector3(x,y,z),[x,y,z]);
  useEffect(()=>{invalidate();},[heben,sitzt,x,y,z,drehung,invalidate]);
  const position=useRef(new T.Vector3(...ort));
  const winkel=useRef(sitzt?drehung:drehen);
  useFrame((_,dt)=>{
    const g=gruppe.current;
    if(!g)return;
    const schritt=p.reduziert?1:Math.min(.12,dt*1.72);
    const ende=sitzt?1:0;
    const bewegt=heben!==null || t.current!==ende;
    t.current=heben??T.MathUtils.clamp(ende,t.current-schritt,t.current+schritt);
    const u=T.MathUtils.smoothstep(t.current,0,1);
    const von=new T.Vector3(...ablage);
    const nach=von.lerp(soll,u);
    // Auf dem Weg erst vor der Wand anheben, dann am Anschluss einsetzen.
    nach.y+=Math.sin(Math.PI*u)*.32;
    nach.z+=Math.sin(Math.PI*u)*.32;
    const grad=T.MathUtils.lerp(drehen,drehung,u);
    const f=bewegt||p.reduziert?1:1-Math.exp(-dt*20);
    position.current.lerp(nach,f);
    winkel.current=T.MathUtils.lerp(winkel.current,grad,f);
    g.position.copy(position.current);
    g.rotation.z=winkel.current;
    g.updateWorldMatrix(true,true);
    if(heben===null && (t.current!==ende || position.current.distanceToSquared(nach)>1e-8 || Math.abs(winkel.current-grad)>.0001))invalidate();
  }, -1);
  const projektion=(o:T.Object3D,c:T.Camera):[number,number]=>{
    const v=new T.Vector3().setFromMatrixPosition(o.matrixWorld).project(c);
    return [(v.x+1)*gl.domElement.clientWidth/2,(1-v.y)*gl.domElement.clientHeight/2];
  };
  function ende(){zug.current=null;ziehe(null);invalidate();}
  return <>
    <group ref={gruppe}>
      {children}
      {aktiv && <Html center calculatePosition={(o,c)=>{
        const [x,y]=projektion(o,c);
        return [x,y-38];
      }} zIndexRange={[8,7]}>
        <button type="button" className={styles.griff} title={name} aria-label={name+" am Modell"}
          onClick={e=>{if(e.detail===0)wechsel();}}
          onPointerDown={e=>{
            if(!e.isPrimary||e.button!==0)return;
            e.stopPropagation();
            const r=gl.domElement.getBoundingClientRect();

            const b=new T.Vector3(...(sitzt?ablage:ziel)).project(camera);
            zug.current={id:e.pointerId,x:e.clientX,y:e.clientY,dx:r.left+(b.x+1)*r.width/2-e.clientX,dy:r.top+(1-b.y)*r.height/2-e.clientY};
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={e=>{
            const g=zug.current;
            if(!g||e.pointerId!==g.id)return;
            const t=((e.clientX-g.x)*g.dx+(e.clientY-g.y)*g.dy)/Math.max(1,g.dx*g.dx+g.dy*g.dy);
            ziehe(T.MathUtils.clamp(sitzt?1-t:t,0,1));invalidate();
          }}
          onPointerUp={e=>{
            const g=zug.current;
            if(!g||e.pointerId!==g.id)return;
            const dx=e.clientX-g.x,dy=e.clientY-g.y;
            if(Math.hypot(dx,dy)<5 || Math.hypot(dx-g.dx,dy-g.dy)<36)wechsel();
            ende();
          }}
          onPointerCancel={ende} onLostPointerCapture={ende}>{heben!==null?"✥":sitzt?"↓":"↑"}</button>
      </Html>}
    </group>
    {aktiv && <Html center position={sitzt?ablage:ziel} calculatePosition={projektion} zIndexRange={[3,2]} style={{pointerEvents:"none"}}>
      <div className={styles.ziel} data-montageziel={name} aria-hidden="true"/>
    </Html>}
  </>;
}

export function RohrMontage({p,s}:{p:PraxisProps;s:RinnenSituation}) {
  const m=s.montage!;
  const zustand=bauzustand(s);
  const {rand,rohrStart,ende,laenge,drehung}=rinnenGeometrie(s);
  const boegen=useMemo(()=>rohrboegen(m.richtung),[m.richtung]);
  const bauen=p.variante.station===6;
  const st=s.stutzen, h=rand(st);
  const teile=[zustand.oben,zustand.unten,zustand.rohr,...zustand.schellen];
  const naechstes=teile.indexOf(false);
  const setzen=(feld:string,n:number)=>p.onAktion({typ:"wert",feld,wert:String(n)});
  const griff=(i:number)=>({
    aktiv:bauen && zustand.bereit && naechstes===i,
    sitzt:teile[i], p, name:ANSCHLUSS[i][Number(teile[i])],
    wechsel:()=>setzen("bauteile",teilWechsel(m.teile,i)),
  });
  const amRohr=(u:number):Ort=>[rohrStart[0]+u*(ende[0]-rohrStart[0]),rohrStart[1]+u*(ende[1]-rohrStart[1]),ende[2]];
  const frei=p.variante.station===5 && zustand.traeger && !zustand.stutzen;
  const bank=zustand.traeger?2.52:1.55;
  return <>
    <mesh position={[0,.05,bank]} receiveShadow>
      <boxGeometry args={[6.65,.10,1.22]}/><meshStandardMaterial color="#264c62"/>
    </mesh>
    {[-2.15,-1.15,-.15,1.75,2.5].map(x=><mesh key={x} position={[x,.106,bank]}>
      <boxGeometry args={[.021,.009,1.08]}/><meshStandardMaterial color="#7395aa"/>
    </mesh>)}
    <MontageTeil p={p} name={zustand.stutzen?"Stutzen abnehmen":"Stutzen ansetzen"}
      aktiv={frei} sitzt={zustand.stutzen} ablage={[-2.68,.197,bank]} ziel={[st,h-.40,0]}
      drehung={s.auslauf?0:Math.PI/2} wechsel={()=>setzen("ansetzen",Number(!m.angesetzt))}>
      <Stutzen/>
    </MontageTeil>
    {m.mitRohr && <>
      {[boegen.oben,boegen.unten].map((punkte,i)=>{
        const mitte=punkte[2];
        return <MontageTeil key={i} {...griff(i)} ablage={[-1.65+i,.28,bank]}
          ziel={[st,h+mitte[1],mitte[2]]}>
          <Bogen punkte={punkte} mitte={mitte} oben={i===0}/>
        </MontageTeil>;
      })}
      <MontageTeil {...griff(2)} ablage={[.8,.22,bank]} ziel={amRohr(.5)} liegend drehung={drehung}>
        <Hülse h={laenge} r={.102}/>
        <Hülse h={.09} r={.116} y={laenge/2-.045} farbe={stahl}/>
        <Hülse h={.02} r={.12} y={laenge/2-.035} farbe={kupfer}/>
        <Hülse h={.03} r={.106} y={-laenge/2+.015} farbe={stahl}/>
      </MontageTeil>
      {zustand.schellen.map((sitzt,i)=><MontageTeil key={i} {...griff(3+i)} ablage={[2.12+i*.77,.138,bank]} ziel={amRohr(i?.78:.22)} drehung={drehung}>
        <Schelle wand={sitzt && m.richtung===2 ? .7+ende[2]:0}/>
      </MontageTeil>)}
      <Anschluss s={s}/>
      {bauen && zustand.rohr && <RinnenGriff p={p} feld="rohr" achse={[Math.sin(drehung),-Math.cos(drehung),0]} ort={ende} wert={s.rohr}/>}
    </>}
  </>;
}


// Transparente Aufnahme macht auch einen zu langen Zuschnitt sichtbar.
function Anschluss({s}:{s:RinnenSituation}) {
  const {ende,marke}=rinnenGeometrie(s);
  const zuLang=bauzustand(s).rohr && Math.hypot(ende[0]-marke[0],ende[2]-marke[2])<.12 && ende[1]<marke[1]-.001;
  return <group position={[marke[0],0,marke[2]]}>
    <mesh position={[0,marke[1]/2,0]}>
      <cylinderGeometry args={[.153,.153,marke[1],32,1,true]}/>
      <meshStandardMaterial color="#206290" transparent opacity={.48} side={T.DoubleSide} depthWrite={false}/>
    </mesh>
    <Hülse h={.06} r={.166} y={marke[1]-.03} farbe="#165c8a"/>
    {zuLang && <mesh position={[0,(marke[1]+ende[1])/2,0]}>
      <cylinderGeometry args={[.16,.16,marke[1]-ende[1],32]}/>
      <meshBasicMaterial color="#ef562f" transparent opacity={.78}/>
    </mesh>}
  </group>;
}
