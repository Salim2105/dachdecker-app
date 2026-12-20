"use client";

import { Html, RoundedBox } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as T from "three";
import { bandAnteil, bildAnteil, messstrecke } from "@/lib/lf07Messband";
import { schulplan } from "@/lib/lf07Missionen";
import type { PraxisProps } from "./PraxisSzenen";

const dezimal = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 3 });
const { clamp, smoothstep } = T.MathUtils;
type Zug = {
  id: number; x: number; y: number; dx: number; dy: number;
  z0: number; z1: number; anfang: number; bewegt: boolean;
};

function Band({ p, band, tiefe, plantiefe }: {
  p: PraxisProps; band: number; tiefe: number; plantiefe: number;
}) {
  const { start, ende, meter } = messstrecke(band, plantiefe);
  const richtung = new T.Vector3(...ende).sub(new T.Vector3(...start));
  const laenge = richtung.length();
  const drehung = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, -1), richtung.normalize());
  const zug = useRef<Zug | null>(null);
  const bandMesh = useRef<T.Mesh>(null);
  const vergleich = useRef<T.Mesh>(null);
  const ablesung = useRef<HTMLSpanElement>(null);
  const pfeil = useRef<HTMLSpanElement>(null);
  const marken = useRef<T.Group>(null);
  const spitze = useRef<T.Group>(null);
  const { gl, camera, invalidate } = useThree();
  const canvas = gl.domElement;

  // Die Messung befüllt keine Antwort. Das Eingabefeld bleibt ein eigener Arbeitsschritt.
  const [auszug, messen] = useState(0);
  useEffect(() => { invalidate(); }, [auszug, tiefe, invalidate]);
  const schritt = (wert: number) => clamp(Math.round(wert * 10) / 10, 0, meter);
  const text = dezimal.format(auszug) + " m";
  useFrame(() => {
    if (!bandMesh.current || !spitze.current || !marken.current) return;
    const t = p.uhr.current;
    const fortschritt = p.reduziert ? Math.floor(t * 4) / 4 : t;
    // Bei der Vorschau die eigene Maßlinie vom Nullpunkt aus nachfahren.
    const anteil = p.testSignal && t < 1 ? smoothstep(fortschritt, .05, .6) : 1;
    const weg = auszug * anteil;
    if (ablesung.current) {
      const meterText = dezimal.format(weg) + " m";
      if (ablesung.current.textContent !== meterText) ablesung.current.textContent = meterText;
    }
    if (vergleich.current) {
      const eingabe = laenge * tiefe / meter * (p.testSignal ? smoothstep(fortschritt,.3,.75) : 1);
      vergleich.current.scale.z = Math.max(.001, eingabe);
      vergleich.current.position.z = -eingabe / 2;
    }
    const len = laenge * weg / meter;
    bandMesh.current.scale.z = Math.max(.001, len);
    bandMesh.current.position.z = -len / 2;
    spitze.current.position.z = -len;
    spitze.current.updateWorldMatrix(true, true);
    marken.current.children.forEach((m, i) => { m.visible = (i+1)/2 <= weg; });
  }, -1);
  return <group position={start} quaternion={drehung}>
    <RoundedBox args={[.39,.31,.34]} radius={.05} position={[0,.13,.16]} castShadow>
      <meshStandardMaterial color="#ed8429" roughness={.5}/>
    </RoundedBox>
    <mesh position={[0,.29,.16]}>
      <boxGeometry args={[.16,.045,.15]}/><meshStandardMaterial color="#24465b"/>
    </mesh>
    <mesh ref={bandMesh}>
      <boxGeometry args={[.18,.026,1]}/><meshStandardMaterial color="#ffd85c"/>
    </mesh>
    <group ref={marken}>
      {Array.from({ length: Math.floor(meter*2) }, (_, i) =>
        <mesh key={i} position={[0,.018,-laenge*(i+1)/(2*meter)]}>
          <boxGeometry args={[i%2 ? .16 : .08,.01,.018]}/>
          <meshBasicMaterial color="#1e303c"/>
        </mesh>)}
    </group>
    {tiefe > 0 && <mesh ref={vergleich} position={[.17,0,0]}>
      <boxGeometry args={[.06,.035,1]}/>
      <meshBasicMaterial color="#32e4eb"/>
    </mesh>}
    <group ref={spitze}>
      <mesh position={[0,-.045,0]}>
        <boxGeometry args={[.24,.15,.046]}/><meshStandardMaterial color="#254358"/>
      </mesh>
      <Html center zIndexRange={[6,5]} calculatePosition={(objekt,kamera)=>{
        // Canvas-Abmessungen in CSS-Pixeln halten den Griff auch bei App-Zoom am Band.
        const punkt = new T.Vector3().setFromMatrixPosition(objekt.matrixWorld).project(kamera);
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (pfeil.current) {
          const a = new T.Vector3(...start).project(kamera);
          const b = new T.Vector3(...ende).project(kamera);
          const winkel = Math.atan2((a.y-b.y)*h, (b.x-a.x)*w);
          pfeil.current.style.transform = "rotate(" + winkel + "rad)";
        }
        return [clamp((1+punkt.x)*w/2, 46, w-46), clamp((1-punkt.y)*h/2-28, 24, h-112)];
      }}>
        <button type="button" role="slider" aria-label="Maßband am Dach ausziehen"
          aria-valuemin={0} aria-valuemax={meter} aria-valuenow={auszug} aria-valuetext={text}
          data-scene-label="mass" title="Am Griff ziehen, antippen oder mit den Pfeiltasten messen"
          style={{touchAction:"none",userSelect:"none",cursor:"grab",padding:"0 6px",
            font:"bold 12px system-ui",whiteSpace:"nowrap",minWidth:80,height:44,
            color:"#10314b",background:"#ffdc76",border:"2px solid #14374e",borderRadius:13}}
          onPointerDown={e=>{
            if (!e.isPrimary || e.button !== 0) return;
            e.stopPropagation();
            const r = canvas.getBoundingClientRect();
            const a = new T.Vector3(...start).applyMatrix4(camera.matrixWorldInverse);
            const b = new T.Vector3(...ende).applyMatrix4(camera.matrixWorldInverse);
            const z0 = -a.z, z1 = -b.z;
            if (z0 <= 0 || z1 <= 0) return;
            a.applyMatrix4(camera.projectionMatrix);
            b.applyMatrix4(camera.projectionMatrix);
            let dx = (b.x-a.x)*r.width/2, dy = (a.y-b.y)*r.height/2;
            if (Math.hypot(dx,dy) < 16) { dx = 0; dy = -100; }
            e.currentTarget.setPointerCapture(e.pointerId);
            zug.current = { id:e.pointerId,x:e.clientX,y:e.clientY,dx,dy,z0,z1,
              anfang:bildAnteil(auszug / meter,z0,z1),bewegt:false };
          }}
          onPointerMove={e=>{
            const z = zug.current;
            if (!z || z.id !== e.pointerId) return;
            if (!z.bewegt && Math.hypot(e.clientX-z.x,e.clientY-z.y) < 4) return;
            z.bewegt = true;
            const delta = ((e.clientX-z.x)*z.dx + (e.clientY-z.y)*z.dy)/(z.dx*z.dx+z.dy*z.dy);
            const anteil = bandAnteil(z.anfang+delta,z.z0,z.z1);
            messen(anteil === 1 ? meter : schritt(anteil * meter));
          }}
          onPointerUp={e=>{
            const z = zug.current;
            if (!z || e.pointerId !== z.id) return;
            if (!z.bewegt)
              messen(n => n === meter ? 0 : schritt(n+.5));
            zug.current = null;
          }}
          onLostPointerCapture={()=>{zug.current = null;}}
          onClick={e=>{ if (e.detail === 0) messen(n => n === meter ? 0 : schritt(n+.5)); }}
          onKeyDown={e=>{
            const deltas: Record<string,number> = { ArrowRight:.1, ArrowUp:.1, ArrowLeft:-.1,
              ArrowDown:-.1, PageUp:1, PageDown:-1 };
            if (Object.hasOwn(deltas,e.key)) messen(n=>schritt(n+deltas[e.key]));
            else if (e.key==="End") messen(meter);
            else if (e.key==="Home") messen(0);
            else return;
            e.preventDefault();
          }}>
          <span ref={pfeil} aria-hidden="true" style={{display:"inline-block"}}>↔</span>{" "}
          <span ref={ablesung}>{text}</span>
        </button>
      </Html>
    </group>
  </group>;
}

export function Messband({ p, tiefe, band, flaeche }: {
  p: PraxisProps; tiefe: number; band: number; flaeche: number;
}) {
  const plan = schulplan(p.variante)!;
  const canvas = useThree(s => s.gl.domElement);
  const flaechenGruppe = useRef<T.Group>(null);
  useFrame(()=>{
    if (!flaechenGruppe.current) return;
    const t = p.uhr.current;
    const anteil = p.testSignal ? smoothstep(p.reduziert ? Math.floor(t * 4) / 4 : t, .56, .93) : 1;
    flaechenGruppe.current.scale.z = Math.max(.001,anteil);
  });
  const abdeckung = 2.18 * flaeche / (6 * plan.tiefe);
  const richtung = ["Messrichtung wählen","Entlang der Ziegel","Waagerecht quer","Parallel zur Traufe"][band];
  return <>
    <group position={[0,3.48,-.54]}>
      {flaeche > 0 && <group ref={flaechenGruppe}>
        <mesh rotation={[-Math.PI/2,0,0]} position={[0,0,-abdeckung/2]}>
          <planeGeometry args={[6,abdeckung]}/>
          <meshStandardMaterial color="#14bbcc" transparent opacity={.45} side={T.DoubleSide} depthWrite={false}/>
        </mesh>
      </group>}
      {[-3,3].map(x=><group key={x}>
        <mesh position={[x,-.4,0]}><boxGeometry args={[.025,.8,.025]}/><meshBasicMaterial color="#e0fbff"/></mesh>
        <mesh position={[x,0,-1.09]}><boxGeometry args={[.025,.025,2.18]}/><meshBasicMaterial color="#e0fbff"/></mesh>
      </group>)}
      {[0,-2.18].map(z=><mesh key={z} position={[0,0,z]}>
        <boxGeometry args={[6,.025,.025]}/><meshBasicMaterial color="#e0fbff"/>
      </mesh>)}
    </group>
    {band > 0 && <Band key={band} p={p} band={band} tiefe={tiefe} plantiefe={plan.tiefe}/>}
    {band > 0 && <Html center zIndexRange={[4,3]} style={{pointerEvents:"none"}}
      calculatePosition={()=>[canvas.clientWidth/2,canvas.clientHeight-74]}>
      <span data-scene-label="text" style={{font:"bold 12px system-ui",whiteSpace:"nowrap",padding:"4px 8px",
        borderRadius:6,color:"#fff",background:"#0b354b"}}>
        <span style={{color:"#ffdc76"}}>Gelb · Messung</span> · <span style={{color:"#62f4fa"}}>Türkis · Eingabe</span>
      </span>
    </Html>}
    <Html center zIndexRange={[4,3]} calculatePosition={()=>[canvas.clientWidth/2,canvas.clientHeight-33]}>
      <button type="button" data-scene-label="mass" style={{minHeight:44,borderRadius:12,
        font:"bold 13px system-ui",padding:"0 12px",whiteSpace:"nowrap",background:"#0b4e6a",color:"white",border:"2px solid white"}}
        title="Messrichtung am Dach wechseln"
        onClick={()=>p.onAktion({typ:"wert",feld:"band",wert:String(band%3+1)})}>
        ↻ {richtung}
      </button>
    </Html>
  </>;
}
