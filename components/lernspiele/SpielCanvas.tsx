"use client";

import { Canvas, events, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Edges, Html, OrbitControls } from "@react-three/drei";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { BaustellenVariante, KranVariante, SicherheitsVariante, SpielBuehneProps, SpielObjekt, SpielPosition, WinkelVariante, WerkbankVariante } from "@/lib/lernspieleTypen";
import { kameraRahmen, kameraPruefen, kamerafahrt, grundansicht, neueKamera, POL_MIN, POL_MAX, type Kamerastand } from "./SpielKamera";
import type { SpielCanvasProps } from "./SpielBuehne";
import { spielGeometrie, spielZahl, spielVerkehr, stellplatz } from "@/lib/lernspieleGeometrie";
import { HALTELINIE, PERSON_START, verkehrsstand, WAGEN_START } from "@/lib/lf01Einweisen";
import { spielAblaufZeit } from "@/lib/lernspieleAblauf";
import { PraxisSzene } from "./PraxisSzenen";
import styles from "./SpielBuehne.module.css";

// Every model and every texture is generated here. No network requests or font files.
const ink = "#183946", teal = "#138b99", gold = "#ffbb35";
const Gradient = createContext<THREE.DataTexture | null>(null);
const clamp = THREE.MathUtils.clamp;
const number = spielZahl;
const decimal = (v: number) => new Intl.NumberFormat("de-DE", {maximumFractionDigits:2}).format(v);

function Toon({color, opacity=1, doubleSided=false}: {color:string;opacity?:number;doubleSided?:boolean}) {
  const gradientMap=useContext(Gradient);
  return <meshToonMaterial color={color} gradientMap={gradientMap} transparent={opacity<1} opacity={opacity} side={doubleSided?THREE.DoubleSide:THREE.FrontSide} />;
}
function Box({at=[0,0,0],size=[1,1,1],color=teal,rotation,outline=false,opacity=1}: {at?:SpielPosition;size?:SpielPosition;color?:string;rotation?:SpielPosition;outline?:boolean;opacity?:number}) {
  return <mesh position={at} rotation={rotation} castShadow receiveShadow><boxGeometry args={size}/><Toon color={color} opacity={opacity}/>{outline&&<Edges scale={1.005} threshold={25} color={ink} lineWidth={1.7}/>}</mesh>;
}
function Cylinder({at=[0,0,0],radius=.1,height=1,color=ink,rotation,segments=8}: {at?:SpielPosition;radius?:number;height?:number;color?:string;rotation?:SpielPosition;segments?:number}) {
  return <mesh position={at} rotation={rotation} castShadow receiveShadow><cylinderGeometry args={[radius,radius,height,segments]}/><Toon color={color}/></mesh>;
}
function Ball({at,size=.5,color}: {at:SpielPosition;size?:number;color:string}) {return <mesh position={at} castShadow receiveShadow><sphereGeometry args={[size,20,14]}/><Toon color={color}/></mesh>;}
function Contact({at=[0,.08,0],size=[1,1],opacity=.16}: {at?:SpielPosition;size?:[number,number];opacity?:number}) {return <mesh position={at} rotation={[-Math.PI/2,0,0]} scale={[size[0],size[1],1]}><circleGeometry args={[1,32]}/><meshBasicMaterial color="#263f36" transparent opacity={opacity} depthWrite={false}/></mesh>;}
function Beam({a,b,width=.035,color=ink}: {a:SpielPosition;b:SpielPosition;width?:number;color?:string}) {
  const {mid,rotation,length}=useMemo(()=>{const av=new THREE.Vector3(...a),bv=new THREE.Vector3(...b),dir=bv.clone().sub(av);return {mid:av.add(bv).multiplyScalar(.5),rotation:new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),dir.clone().normalize()),length:dir.length()};},[a,b]);
  return <mesh position={mid} quaternion={rotation}><cylinderGeometry args={[width,width,length,6]}/><Toon color={color}/></mesh>;
}
function GroundRing({at,radius=1,color=gold}: {at:SpielPosition;radius?:number;color?:string}) {return <mesh position={at} rotation={[-Math.PI/2,0,0]}><ringGeometry args={[radius,radius+.075,40]}/><meshBasicMaterial color={color} side={THREE.DoubleSide}/></mesh>;}
// Html normally allows a pin to disappear beyond the WebGL viewport when orbiting.
// Project the true anchor, then keep only its readable HTML inside the stage.
function SceneHtml({at,children,interactive=false}: {at:SpielPosition;children:React.ReactNode;interactive?:boolean}) {
  const content=useRef<HTMLDivElement>(null),canvas=useThree(s=>s.gl.domElement);
  return <Html position={at} center zIndexRange={[4,0]} style={{pointerEvents:interactive?"auto":"none"}} calculatePosition={(object,camera,size)=>{
    const p=new THREE.Vector3().setFromMatrixPosition(object.matrixWorld).project(camera);
    // client sizes are CSS pixels. R3F's measured size includes the app's 130%
    // accessibility zoom; applying it twice would crop the model and labels.
    const width=canvas.clientWidth||size.width,height=canvas.clientHeight||size.height;
    const w=Math.min(content.current?.offsetWidth??32,width-16),h=content.current?.offsetHeight??28;
    return [clamp((p.x+1)*width/2,8+w/2,width-8-w/2),clamp((1-p.y)*height/2,8+h/2,height-65-h/2)];
  }}><div ref={content} className={styles.pinContent} data-scene-label={interactive?undefined:"text"}>{children}</div></Html>;
}
function Label({at,children,measure=false}: {at:SpielPosition;children:React.ReactNode;measure?:boolean}) {return <SceneHtml at={at}><span className={measure?styles.measure:styles.label}>{children}</span></SceneHtml>;}
function Dimension({a,b,label,color="#41878b"}: {a:SpielPosition;b:SpielPosition;label:string;color?:string}) {
  const av=new THREE.Vector3(...a),bv=new THREE.Vector3(...b),d=bv.clone().sub(av).normalize();
  const side=new THREE.Vector3(-d.z,0,d.x).multiplyScalar(.17);
  const tips=(p:THREE.Vector3,sign:number)=>{const back=p.clone().addScaledVector(d,sign*.28);return <><Beam a={p.toArray() as SpielPosition} b={back.clone().add(side).toArray() as SpielPosition} color={color} width={.025}/><Beam a={p.toArray() as SpielPosition} b={back.clone().sub(side).toArray() as SpielPosition} color={color} width={.025}/></>;};
  return <><Beam a={a} b={b} color={color} width={.025}/>{tips(av,1)}{tips(bv,-1)}<Label at={av.add(bv).multiplyScalar(.5).add(new THREE.Vector3(0,.23,0)).toArray() as SpielPosition} measure>{label}</Label></>;
}

function Tree({at,scale=1}: {at:SpielPosition;scale?:number}) {return <group position={at} scale={scale}><Contact size={[1.1,.85]} opacity={.25}/><Cylinder at={[0,1.1,0]} radius={.11} height={2.2} color="#73513e"/><Beam a={[0,1.5,0]} b={[.4,2.3,0]} width={.075} color="#73513e"/>{[[0,2.65,0,.65],[-.48,2.45,.1,.55],[.48,2.52,.05,.55],[.05,2.45,-.45,.5],[.1,3.05,-.05,.44]].map(([x,y,z,r],i)=><group key={i}><Ball at={[x,y,z]} size={r} color={["#278a42","#64b541","#429a3e","#14754c","#8bc844"][i]}/>{[-1,1].map(s=><Ball key={s} at={[x+s*.27,y+.1,z+.24]} size={r*.48} color={i%2?"#9bcf4c":"#62b748"}/>)}</group>)}</group>;}
function Cone({at}: {at:SpielPosition}) {return <group position={at}><Box at={[0,.07,0]} size={[.45,.14,.45]} color="#484d41"/><mesh position={[0,.41,0]}><coneGeometry args={[.19,.65,8]}/><Toon color="#df9552"/></mesh><Cylinder at={[0,.4,0]} radius={.128} height={.1} color="#fff2cf"/></group>;}
function Fence() {return <group>{[-9,-6,-3,0,3,6,9].map(x=><Box key={x} at={[x,.65,-7.6]} size={[.1,1.3,.1]} color="#8c947a"/>)}{[.45,1].map(y=><Box key={y} at={[0,y,-7.6]} size={[18,.08,.07]} color="#a4ac8b"/>)}<Box at={[9.6,.6,-3.7]} size={[.1,1.2,7.6]} color="#939d7d"/>{[-7,-5,-3,-1].map(z=><Box key={z} at={[9.6,.65,z]} size={[.1,1.3,.1]} color="#8c947a"/>)}</group>;}
function World({survey=false,workshop=false,crane=false,length=3.5}: {survey?:boolean;workshop?:boolean;crane?:boolean;length?:number}) {
  if(survey||workshop||crane){const width=survey?27:workshop?Math.max(20,length+10):30,cx=workshop?Math.min(0,(8-length)/2):crane?5:0,depth=survey?27:18;return <group>
    <Box at={[cx,-.35,0]} size={[width,.6,depth]} color="#6c8a8a" outline/>
    <Box at={[cx,-.035,0]} size={[width,.07,depth]} color={survey?"#79b55c":workshop?"#94c4b9":"#76b357"}/>
    {!survey&&<><Tree at={[cx-width/2+.8,0,-7.6]} scale={.65}/><Tree at={[cx+width/2-.8,0,-7.6]} scale={.7}/></>}
    {[-1,1].map(s=><Cone key={s} at={[cx+s*(width/2-.5),0,depth/2-.5]}/>)}
  </group>;}
  return <group>
    <Box at={[0,-.39,0]} size={[20,.7,16]} color="#9f8057" outline/>
    <Box at={[0,-.065,0]} size={[20,.13,16]} color="#79b452"/>
    <Box at={[-8,.012,0]} size={[3,.025,15.9]} color="#536e7b"/>
    {[-6,-3,0,3,6].map(z=><Box key={z} at={[-8,.032,z]} size={[.075,.015,1.2]} color="#efdfbd"/>)}
    <Box at={[0,.035,6.5]} size={[19.9,.055,1.2]} color="#e3cfb3"/>
    {Array.from({length:20},(_,i)=><Box key={i} at={[-9.5+i,.069,6.5]} size={[.015,.008,1.2]} color="#c4ae8c"/>)}
    {!survey&&<><Box at={[4,.025,-2]} size={[7.2,.06,6.1]} color="#d8c59e"/>
      <Tree at={[8.9,0,-6.75]} scale={.72}/><Tree at={[-5.6,0,-7]} scale={.5}/><Tree at={[9,0,4.9]} scale={.43}/>
      {[[-5.1,-7.1],[-4.5,-7],[9,3.5],[8.9,4.6]].map(([x,z],i)=><Ball key={i} at={[x,.28,z]} size={.36} color={i%2?"#819b68":"#a0ad71"}/>)}</>}
    <Fence/>
    <Cone at={[-6.1,0,5.1]}/><Cone at={[-6.1,0,-5.5]}/>
    {/* Clouds are real rounded meshes; no background raster is used. */}
    {[-13,9].map((x,i)=><group key={x} position={[x,9+i*2,-23-i*6]} scale={[1.5,.55,.75]}>{[-1.6,0,1.7].map((dx,j)=><Ball key={dx} at={[dx,j===1?.5:0,0]} size={j===1?1.6:1.25} color="#f6fcff"/>)}</group>)}
    <Label at={[-8,.25,-6.7]}>Fahrspur</Label><Label at={[7.6,.25,6.7]}>Fußweg</Label>
  </group>;
}

function RoofTiles() {
  const mesh=useRef<THREE.InstancedMesh>(null),gradientMap=useContext(Gradient),invalidate=useThree(s=>s.invalidate);
  const geometry=useMemo(()=>{const shape=new THREE.Shape();shape.moveTo(-.25,-.035);for(let i=0;i<=12;i++){const x=-.25+i/24;shape.lineTo(x,.045*Math.cos(x*Math.PI*4)+.025);}shape.lineTo(.25,-.035);shape.closePath();const g=new THREE.ExtrudeGeometry(shape,{depth:.49,bevelEnabled:false,curveSegments:12});g.translate(0,0,-.245);return g;},[]);
  useEffect(()=>()=>geometry.dispose(),[geometry]);
  useEffect(()=>{if(!mesh.current)return;const matrix=new THREE.Matrix4(),rotation=new THREE.Quaternion(),slope=Math.atan2(1.65,2.85),colors=["#d64a2e","#e2673d","#c83f2b"];let i=0;for(const side of [-1,1])for(let row=0;row<8;row++)for(let col=0;col<13;col++){const z=.2+row*.365;rotation.setFromEuler(new THREE.Euler(side*slope,0,0));matrix.compose(new THREE.Vector3(-3+col*.5,4.91-z*Math.tan(slope)+row*.004,side*z),rotation,new THREE.Vector3(1,1,1));mesh.current.setMatrixAt(i,matrix);mesh.current.setColorAt(i,new THREE.Color(colors[(row+col)%3]));i++;}mesh.current.instanceMatrix.needsUpdate=true;if(mesh.current.instanceColor)mesh.current.instanceColor.needsUpdate=true;invalidate();},[invalidate]);
  return <instancedMesh ref={mesh} args={[geometry,undefined,208]} castShadow receiveShadow><meshToonMaterial color="#ffffff" gradientMap={gradientMap}/></instancedMesh>;
}

function House({extension=0}: {extension?:number}) {
  const slope=Math.atan2(1.65,2.85),length=Math.hypot(1.65,2.85);
  return <group position={[4,0,-2]}>
    <Contact at={[.25,.075,.3]} size={[4,3.2]} opacity={.15}/>
    <Box at={[0,1.57,0]} size={[6,3.14,5]} color="#fff1d9" outline/>
    {[-3,3].map(x=><mesh key={x}><bufferGeometry><bufferAttribute attach="attributes-position" args={[new Float32Array([x,3.14,-2.5,x,4.8,0,x,3.14,2.5]),3]}/></bufferGeometry><Toon color="#e1cda6" doubleSided/></mesh>)}
    <Box at={[0,.2,0]} size={[6.12,.4,5.12]} color="#a7b2a1"/>
    {[-1,1].map(side=><group key={side}>
      <Box at={[0,3.98,side*1.425]} size={[6.65,.13,length]} rotation={[side*slope,0,0]} color="#713f36" outline/>
    </group>)}
    <RoofTiles/>
    {Array.from({length:12},(_,i)=><Cylinder key={i} at={[-3.1+i*.565,4.92,0]} radius={.16} height={.54} color={i%2?"#ca6949":"#b9553e"} rotation={[0,0,Math.PI/2]} segments={10}/>)}
    <Box at={[1.65,4.65,-.9]} size={[.55,1.6,.65]} color="#d5ad87" outline/><Box at={[1.65,5.48,-.9]} size={[.7,.12,.8]} color="#8d7160"/>
    {[-1.85,1.65].map(x=><group key={x}><Box at={[x,1.85,2.535]} size={[1.23,1.33,.09]} color="#e8d6ac" outline/><Box at={[x,1.85,2.59]} size={[1.07,1.16,.04]} color="#468e9a"/><Box at={[x-.24,2.1,2.62]} size={[.06,.55,.015]} rotation={[0,0,-.4]} color="#bfe1dc"/><Box at={[x,1.85,2.64]} size={[.065,1.22,.04]} color="#fff1d1"/><Box at={[x,1.85,2.64]} size={[1.12,.065,.04]} color="#fff1d1"/>{[-1,1].map(s=><group key={s}><Box at={[x+s*.76,1.85,2.58]} size={[.3,1.33,.09]} color="#3d7771" outline/>{[1.4,1.62,1.84,2.06,2.28].map(y=><Box key={y} at={[x+s*.76,y,2.64]} size={[.25,.035,.035]} color="#8bb09a"/>)}</group>)}<Box at={[x,1.17,2.7]} size={[1.5,.13,.36]} color="#9b774f"/>{[-.4,0,.4].map(dx=><Ball key={dx} at={[x+dx,1.32,2.75]} size={.15} color="#729651"/>)}</group>)}
    <Box at={[-.15,1.02,2.55]} size={[.93,2.03,.12]} color="#647e6a" outline/><Ball at={[.16,1,2.65]} size={.045} color="#e7c679"/>
    <Box at={[-.15,.09,2.95]} size={[1.35,.18,.7]} color="#d6c3a0"/>
    <Box at={[3.035,1.8,-.1]} size={[.09,1.2,1.15]} color="#7d9e9d" outline/>
    <Box at={[0,3.1,2.83]} size={[6.6,.15,.16]} color="#3c6666" outline/>
    <Cylinder at={[3.12,1.5,2.65]} radius={.055} height={3} color="#6e8877"/>
    {extension===0&&<group position={[3.65,0,0]}>
      {[-2.5,0,2.5].map(z=><group key={z}>{[-.35,.35].map(x=><group key={x}><Box at={[x,.06,z]} size={[.25,.12,.25]} color="#455b67"/><Cylinder at={[x,2.38,z]} radius={.035} height={4.7} color="#a2bac1" segments={8}/></group>)}</group>)}
      {[1.5,3,4.5].map(y=><group key={y}><Box at={[0,y,0]} size={[.8,.1,5.3]} color="#c79a61" outline/><Beam a={[.35,y+.52,-2.5]} b={[.35,y+.52,2.5]} width={.027} color="#667e89"/><Beam a={[.35,y+1,-2.5]} b={[.35,y+1,2.5]} width={.027} color="#667e89"/></group>)}
      {[-2.5,0].map(z=><Beam key={z} a={[.35,.3,z]} b={[.35,3,z+2.5]} width={.027} color="#c5d3d6"/>)}
      {[-.2,.2].map(x=><Beam key={x} a={[x,.1,2.7]} b={[x,3.05,2.4]} width={.03} color="#78909a"/>)}
      {[.4,.75,1.1,1.45,1.8,2.15,2.5,2.85].map(y=><Beam key={y} a={[-.2,y,2.7-y*.1]} b={[.2,y,2.7-y*.1]} width={.025} color="#c2d1d6"/>)}
    </group>}
    {extension>0&&<group position={[-3-extension/2,0,0]}>
      <Box at={[0,.035,0]} size={[extension,.07,5]} color="#77a5a5"/>
      <Box at={[0,1.12,-2.4]} size={[extension,2.24,.16]} color="#d9d9bc" outline/>
      <Box at={[-extension/2,1.12,0]} size={[.16,2.24,5]} color="#d9d9bc" outline/>
      <Box at={[0,.48,2.4]} size={[extension,.96,.16]} color="#d9d9bc" outline/>
      {[-1,1].map(side=><Box key={side} at={[0,2.92,side*1.425]} size={[extension+.22,.08,length]} rotation={[side*slope,0,0]} color="#c88a6a" opacity={.65} outline/>)}
    </group>}
  </group>;
}

function Pallet({color="#d75532"}: {color?:string}) {return <group><Contact size={[.9,.75]} opacity={.24}/><Box at={[0,.14,0]} size={[1.35,.22,1.05]} color="#957044" outline/>{[-.4,0,.4].map(x=><Box key={x} at={[x,.31,0]} size={[.31,.12,1.1]} color="#e6b879"/>)}{[0,1,2,3,4].map(y=><group key={y}><Box at={[0,.43+y*.145,0]} size={[1.12,.13,.9]} color={y%2?"#ee8b57":color} outline={y===4}/>{[-.4,-.2,0,.2,.4].map(x=><Box key={x} at={[x,.47+y*.145,.458]} size={[.08,.035,.025]} color="#ffb37b"/>)}</group>)}<Box at={[-.34,.75,.465]} size={[.055,.9,.025]} color="#1b777b"/><Box at={[.34,.75,.465]} size={[.055,.9,.025]} color="#1b777b"/></group>;}
function Van({color=teal}: {color?:string}) {return <group>
  <Contact size={[1.05,1.7]} opacity={.2}/>
  <Box at={[0,.6,.1]} size={[1.7,.72,2.7]} color={color} outline/><Box at={[0,1.3,.6]} size={[1.64,.87,1.65]} color={color} outline/>
  <Box at={[0,1.46,1.44]} size={[1.35,.48,.025]} rotation={[.06,0,0]} color="#b3d1c4"/>
  <Box at={[.831,1.46,.88]} size={[.025,.48,.7]} color="#b3d1c4"/><Box at={[-.831,1.46,.88]} size={[.025,.48,.7]} color="#b3d1c4"/>
  <Box at={[0,.75,1.48]} size={[1.7,.16,.13]} color="#d9c68b"/><Box at={[0,.35,1.49]} size={[1.75,.16,.14]} color="#445c54"/>
  {[-.86,.86].flatMap(x=>[-.75,.9].map(z=><group key={`${x}-${z}`} position={[x,.33,z]} name="rad">
    <Cylinder radius={.33} height={.18} color="#29383e" rotation={[0,0,Math.PI/2]} segments={16}/>
    <Cylinder radius={.195} height={.20} color="#b4c3bf" rotation={[0,0,Math.PI/2]} segments={12}/>
    <Box at={[Math.sign(x)*.105,0,0]} size={[.016,.31,.05]} color="#506269"/>
  </group>))}
  <Box at={[0,1.81,.72]} size={[.7,.08,.8]} color="#d8c28b"/>
  {[-.59,.59].map(x=><Box key={x} at={[x,.8,1.5]} size={[.3,.19,.04]} color="#fff2be"/>)}
  </group>;}
function SiteTrailer() {return <group><Box at={[0,.94,0]} size={[2.2,1.52,2.8]} color="#d2ae6a" outline/><Box at={[0,1.78,0]} size={[2.4,.17,3]} color="#789285" outline/><Box at={[0,1.14,1.42]} size={[.72,1.2,.06]} color="#6e8772" outline/><Box at={[1.12,1.15,0]} size={[.04,.7,1]} color="#a7c9bf" outline/>{[-1.14,1.14].map(x=><Cylinder key={x} at={[x,.32,-.3]} radius={.31} height={.15} color="#455048" rotation={[0,0,Math.PI/2]}/>)}<Beam a={[0,.22,1.4]} b={[0,.22,2.1]} width={.07} color="#6b7663"/></group>;}
function Worker({color="#d58b46"}: {color?:string}) {return <group><Contact size={[.33,.3]}/><Cylinder at={[0,1.02,0]} radius={.21} height={.62} color={color}/><Box at={[0,.99,.18]} size={[.34,.45,.08]} color="#e6bd67"/><Ball at={[0,1.51,0]} size={.18} color="#e0b58e"/><mesh position={[0,1.65,0]} castShadow><sphereGeometry args={[.215,12,6,0,Math.PI*2,0,Math.PI/2]}/><Toon color="#efba49"/></mesh><Cylinder at={[0,1.65,.02]} radius={.25} height={.04} color="#efba49"/>{[-1,1].map(s=><group key={s}>
    <group name={"bein"+s} position={[s*.135,.78,0]}>
      <Beam a={[0,0,0]} b={[0,-.31,0]} width={.13} color="#365d66"/>
      <group name={"knie"+s} position={[0,-.31,0]}>
        <Beam a={[0,0,0]} b={[0,-.31,0]} width={.115} color="#345560"/>
        <Box at={[0,-.39,.06]} size={[.205,.16,.32]} color="#354644"/>
      </group>
    </group>
    <group name={"arm"+s} position={[s*.23,1.22,0]}>
      <Beam a={[0,0,0]} b={[s*.07,-.24,0]} width={.11} color={color}/>
      <Beam a={[s*.07,-.24,0]} b={[s*.07,-.43,.09]} width={.095} color={color}/>
      <Ball at={[s*.07,-.45,.1]} size={.068} color="#e0b58e"/>
    </group>
  </group>)}</group>;}

function Lagergut({name}:{name:string}) {
  const holz=name.includes("Holz");
  const daemmung=name.includes("Dämm");
  if(!holz && !daemmung)return <Pallet/>;
  return <group>
    <Contact size={[.91,.73]}/>
    {[-.5,0,.5].map(x=><Box key={x} at={[x,.1,0]} size={[.15,.2,1.08]} color="#996642"/>)}
    <Box at={[0,.23,0]} size={[1.39,.06,1.08]} color="#dfa669"/>
    {Array.from({length:holz?7:4},(_,i)=><Box key={i}
       at={[0,.365+i*(holz?.12:.235),0]} size={[1.29,holz?.106:.22,.96]}
       color={holz?(i%2?"#c98851":"#e7ab65"):(i%2?"#e8c665":"#ffe695")}/>)}
    {[-.38,.38].map(x=><group key={x}>
      {[-1,1].map(z=><Box key={z} at={[x,.735,z*.49]} size={[.067,holz?.84:.935,.02]} color="#175f65"/>)}
      <Box at={[x,holz?1.15:1.19,0]} size={[.067,.02,1]} color="#175f65"/>
    </group>)}
  </group>;
}
function Movable({object,index,position,selected,correct,reduced,onSelect}: {object:SpielObjekt;index:number;position:SpielPosition;selected:boolean;correct:boolean|null;reduced:boolean;onSelect:()=>void}) {
  const ref=useRef<THREE.Group>(null),invalidate=useThree(s=>s.invalidate);
  const target=useMemo(()=>new THREE.Vector3(...position),[position]);
  useEffect(()=>invalidate(),[target,invalidate]);
  useFrame((_,dt)=>{if(!ref.current||document.hidden)return;const distance=ref.current.position.distanceTo(target);if(distance>.002){if(reduced)ref.current.position.copy(target);else ref.current.position.lerp(target,1-Math.exp(-Math.min(dt,.05)*9));invalidate();}});
  const color=correct===null?gold:correct?"#6e9b71":"#c37958";
  return <group ref={ref} position={object.start} onClick={e=>{e.stopPropagation();onSelect();}} onPointerOver={()=>{document.body.style.cursor="pointer";}} onPointerOut={()=>{document.body.style.cursor="";}}>
    {(selected||correct!==null)&&<GroundRing at={[0,.08,0]} radius={object.modell==="palette"?.9:1.7} color={color}/>}
    {object.modell==="palette"?<Lagergut name={object.label}/>:object.modell==="wagen"?<Van/>:<SiteTrailer/>}
    <SceneHtml at={[0,(object.modell==="palette"?1.6:2.3)+(selected?1:0),0]} interactive><button type="button" className={selected?styles.objectLabel:styles.objectPin} title={object.label} aria-label={object.label} aria-pressed={selected} onClick={e=>{e.stopPropagation();onSelect();}}><b>{index+1}</b>{selected&&<span>{object.label}</span>}</button></SceneHtml>
  </group>;
}

function useAblauf(props:SpielBuehneProps) {
  const {testSignal,onAblauf}=props;
  const progress=useRef(0),running=useRef(false),lastPercent=useRef(-1),invalidate=useThree(s=>s.invalidate);
  useEffect(()=>{progress.current=0;lastPercent.current=-1;running.current=testSignal>0;onAblauf?.(0);invalidate();},[testSignal,onAblauf,invalidate]);
  useEffect(()=>{if(props.position!==undefined&&props.position!==null){progress.current=props.position;running.current=props.position<1;onAblauf?.(props.position);invalidate();}},[props.position,onAblauf,invalidate]);
  useEffect(()=>{invalidate();},[props.pausiert,props.reduziert,props.tempo,invalidate]);
  useFrame((_,dt)=>{if(!running.current||props.pausiert||document.hidden)return;
    progress.current=spielAblaufZeit(progress.current,dt,false,props.tempo??1,props.variante.art==="praxis"?props.variante.dauer:7);
    if(props.einweisen)progress.current=Math.min(progress.current,.5);
    const percent=Math.floor(progress.current*20);if(percent!==lastPercent.current){lastPercent.current=percent;props.onAblauf?.(progress.current);}
    if(progress.current<1)invalidate();else {running.current=false;invalidate();}
  });
  return progress;
}
function TrafficTest({props,variant}: {props:SpielBuehneProps;variant:BaustellenVariante}) {
  const vehicle=useRef<THREE.Group>(null),worker=useRef<THREE.Group>(null),progress=useAblauf(props);
  const wege=spielVerkehr(variant,props.antwort);
  const fahrstopp=useRef<THREE.Group>(null),gehstopp=useRef<THREE.Group>(null);
  useFrame(()=>{
    const t=props.reduziert?Math.floor(progress.current*8)/8:progress.current;
    const {x,z,wagen,person}=verkehrsstand(wege,t,props.vorrang);
    if(fahrstopp.current)fahrstopp.current.visible=!wege.fahrspurFrei && wagen>.96;
    if(gehstopp.current)gehstopp.current.visible=!wege.personenwegFrei && person>.96;
    if(vehicle.current){
      vehicle.current.position.z=z;
      vehicle.current.traverse(teil=>{
        if(teil.name==="rad")teil.rotation.x=(z-WAGEN_START)/(.33*.7);
      });
    }
    const figur=worker.current;
    if(!figur)return;
    const hub=props.reduziert?0:Math.min(1,person*10,(1-person)*10);
    const phase=(x-PERSON_START)*Math.PI/.62;
    figur.position.set(x,.07+.025*hub*Math.abs(Math.sin(phase)),6.5);
    for(const seite of [-1,1]){
      const schritt=seite*Math.sin(phase)*hub;
      figur.getObjectByName("bein"+seite)!.rotation.x=-.37*schritt;
      figur.getObjectByName("knie"+seite)!.rotation.x=.42*Math.max(0,seite*Math.cos(phase))*hub;
      figur.getObjectByName("arm"+seite)!.rotation.x=.36*schritt;
    }
    figur.rotation.y=Math.PI/2 + (person===0 && wagen<1 ? .65 : 0);
  });
  return <>
    <group ref={fahrstopp} visible={false}>
      <Box at={[-8,.064,wege.roadEnd+1.23]} size={[2.8,.025,.17]} color="#da381b"/>
    </group>
    <group ref={gehstopp} visible={false}>
      <Box at={[wege.walkEnd+.38,.095,6.5]} size={[.17,.03,1.25]} color="#da381b"/>
    </group>
    <Box at={[-8,.052,HALTELINIE]} size={[2.9,.015,.16]} color="#ffca44"/>
    <group ref={vehicle} name="lieferwagen-test" position={[-8,.03,WAGEN_START]} scale={.7}><Van color="#ef7535"/></group>
    <group ref={worker} name="personenweg-test" position={[PERSON_START,.07,6.5]} rotation={[0,Math.PI/2,0]}><Worker/></group>
  </>;
}
function LayoutGame(props:SpielBuehneProps&{variante:BaustellenVariante}) {
  const v=props.variante;
  return <>{v.ziele.map((z,i)=><group key={z.id} position={z.position} onClick={e=>{e.stopPropagation();if(props.ausgewaehlt)props.onAktion({typ:"platzieren",objektId:props.ausgewaehlt,zielId:z.id});}}>
    <mesh position={[0,.04,0]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[1.03,32]}/><meshBasicMaterial color="#fff1cf" transparent opacity={.58}/></mesh><GroundRing at={[0,.055,0]} radius={1.03} color="#7b907b"/>
    <SceneHtml at={[0,.18,0]} interactive><button type="button" className={styles.targetLabel} disabled={!props.ausgewaehlt} onClick={e=>{e.stopPropagation();if(props.ausgewaehlt)props.onAktion({typ:"platzieren",objektId:props.ausgewaehlt,zielId:z.id});}} aria-label={`Platz ${z.label}: ${z.beschreibung}`} title={z.beschreibung}>{z.label||i+1}</button></SceneHtml>
  </group>)}
  {v.objekte.map((o,index)=>{const platz=stellplatz(v,props.antwort,index);const criterion=props.bewertung?.kriterien.find(k=>k.id===`platz-${o.id}`);return <Movable key={o.id} object={o} index={index} position={platz.position} selected={props.ausgewaehlt===o.id} correct={props.bewertung?(criterion?.richtig??false):null} reduced={props.reduziert} onSelect={()=>props.onAuswahl(o.id)}/>;})}
  <TrafficTest props={props} variant={v}/></>;
}

function Cable() {
  const curve=useMemo(()=>new THREE.CatmullRomCurve3([new THREE.Vector3(-1.35,.11,-.4),new THREE.Vector3(-.7,.11,.4),new THREE.Vector3(0,.11,-.35),new THREE.Vector3(.7,.11,.35),new THREE.Vector3(1.4,.11,-.2)]),[]);
  return <><mesh><tubeGeometry args={[curve,28,.055,6,false]}/><Toon color="#c87e44"/></mesh><Box at={[-1.36,.12,-.4]} size={[.35,.2,.25]} color="#4d6255"/><Cylinder at={[1.4,.12,-.2]} radius={.12} height={.2} color="#4d6255" rotation={[Math.PI/2,0,0]}/></>;
}
function Guardrail() {return <group>{[-1.1,1.1].map(x=><Box key={x} at={[x,.65,0]} size={[.09,1.3,.09]} color="#9c7a4c"/>)}{[.48,1.12].map(y=><Box key={y} at={[0,y,0]} size={[2.3,.12,.09]} color="#d8b778"/>)}<Box at={[0,.12,0]} size={[2.3,.22,.08]} color="#cfb480"/></group>;}
function SafetyGame(props:SpielBuehneProps&{variante:SicherheitsVariante}) {
  return <>{props.variante.bereiche.map((g,i)=>{const selected=props.antwort.auswahl.includes(g.id),review=props.bewertung!==null;const mark=review?(selected===g.gefaehrlich?"#6e9b71":"#c47d5f"):gold;const chosen=g.massnahmen.find(m=>m.id===props.antwort.platzierung[g.id]);const fixed=review&&g.gefaehrlich&&chosen?.geeignet;
    // Relocated material really leaves the footpath/road. A green marker alone
    // would incorrectly teach that an obstacle can remain on a needed route.
    const position:SpielPosition=fixed&&g.modell==="palette"?[-4+i*2,0,1]:g.position;
    const cableBridge=fixed&&g.modell==="kabel"&&chosen?.text.toLowerCase().includes("kabelbrücke");
    const cableAway=fixed&&g.modell==="kabel"&&!cableBridge;
    return <group key={g.id} position={cableAway?[g.position[0]+3,0,g.position[2]-3]:position} onClick={e=>{e.stopPropagation();props.onAktion({typ:"auswahl",id:g.id});}}>
      {(selected||review)&&<GroundRing at={[0,.09,0]} radius={g.modell==="kabel"?1.55:1.25} color={mark}/>}
      {g.modell==="kabel"&&(cableBridge?<group><Box at={[0,.13,0]} size={[3.4,.25,.6]} color="#364858" outline/>{[-1.4,-.7,0,.7,1.4].map(x=><Box key={x} at={[x,.263,0]} size={[.38,.02,.6]} color="#ffc544"/>)}<Cylinder at={[-1.8,.11,0]} radius={.05} height={.3} rotation={[0,0,Math.PI/2]} color="#d16b35"/><Cylinder at={[1.8,.11,0]} radius={.05} height={.3} rotation={[0,0,Math.PI/2]} color="#d16b35"/></group>:<Cable/>)}
      {g.modell==="palette"&&<Pallet color="#c1a37a"/>}
      {g.modell==="rand"&&<><Box at={[0,.26,0]} size={[2.6,.5,1.8]} color="#a4ad9a" outline/><Box at={[0,.515,0]} size={[2.15,.025,1.35]} color="#283e44"/><Box at={[0,.08,.92]} size={[2.6,.16,.12]} color="#777963"/>{fixed&&(chosen?.text.toLowerCase().includes("abdeckung")?<group><Box at={[0,.6,0]} size={[2.35,.16,1.55]} color="#599a9c" outline/>{[-.95,.95].flatMap(x=>[-.55,.55].map(z=><Cylinder key={`${x}-${z}`} at={[x,.7,z]} radius={.045} height={.035} color="#dce9d4"/>))}</group>:<group position={[0,.5,.8]}><Guardrail/></group>)}</>}
      {g.modell==="lager"&&<><Box at={[-.45,.55,0]} size={[.85,1.1,1.1]} color="#b39163" outline/><Cylinder at={[.55,.65,0]} radius={.43} height={1.3} color="#6b8e82"/><Box at={[.55,.88,0]} size={[.87,.07,.87]} color="#c5be87"/></>}
      {fixed&&<Label at={[0,g.modell==="kabel"?.85:2.35,0]}>{g.modell==="palette"?"Weg frei · umgesetzt":g.modell==="kabel"?(cableBridge?"Kabel geschützt":"Zugang frei"):"Kante gesichert"}</Label>}
      <SceneHtml at={[0,g.modell==="kabel"?.5:1.8,0]} interactive><button type="button" className={selected?styles.objectLabel:styles.objectPin} title={g.label} aria-label={g.label} aria-pressed={selected} onClick={e=>{e.stopPropagation();props.onAktion({typ:"auswahl",id:g.id});}}><b>{i+1}</b>{selected&&<span>{{kabel:"Kabel",palette:"Palette",rand:"Offener Rand",lager:"Materiallager"}[g.modell]}</span>}</button></SceneHtml>
    </group>;
  })}<group position={[-4.5,0,4.7]} rotation={[0,-.45,0]}><Worker/></group></>;
}

function PlanGame(props:SpielBuehneProps) {
  const v=props.variante;if(v.art!=="plan")return null;
  const length=number(props.antwort.werte.laenge,3.5);
  return <><House extension={length}/>
    <Box at={[1-length/2,.065,-2]} size={[length+.5,.04,5.5]} color="#6e989b" opacity={.45}/>
    {Array.from({length:Math.min(100,Math.floor(length))+1},(_,i)=><Box key={i} at={[1-i* Math.max(1,length/100),.1,-2]} size={[.015,.01,5.35]} color="#cce7d7"/>)}
    {[-4.5,-3.5,-2.5,-1.5,-.5,.5].map(z=><Box key={z} at={[1-length/2,.1,z]} size={[length,.01,.015]} color="#cce7d7"/>)}
    <Dimension a={[1-length,.3,1.8]} b={[1,.3,1.8]} label={`Dein Anbau: ${decimal(length)} m`}/>
    <Label at={[1-length/2,.2,-5.25]} measure>{v.gesucht==="real"?`Vorlage ${decimal(v.zeichnungCm)} cm · 1:${v.massstab}`:`Vorlage ${decimal(v.realLaengeM)} m · 1:${v.massstab}`}</Label>
    <group position={[-4,0,4.3]} rotation={[0,-.2,0]}><Box at={[0,.78,0]} size={[2.5,.15,1.5]} color="#c7a775" outline/>{[-1,1].flatMap(x=>[-.5,.5].map(z=><Box key={`${x}-${z}`} at={[x,.38,z]} size={[.1,.75,.1]} color="#877c5f"/>))}<Box at={[0,.87,0]} size={[1.8,.025,1.15]} color="#e4ead5"/><Box at={[.05,.89,0]} size={[1.15,.02,.65]} color="#91b2ac"/><Cylinder at={[.7,.93,.45]} radius={.09} height={1} color="#e1b75a" rotation={[0,0,Math.PI/2]}/></group>
  </>;
}

function Peg({at,color=teal}: {at:SpielPosition;color?:string}) {return <group position={at}><Cylinder at={[0,.2,0]} radius={.075} height={.4} color="#c9a06c"/><Ball at={[0,.43,0]} size={.1} color={color}/></group>;}
function AngleGame(props:SpielBuehneProps&{variante:WinkelVariante}) {
  const v=props.variante,x=number(props.antwort.werte.x,v.startPunkt[0]),y=number(props.antwort.werte.y,v.startPunkt[1]);
  const a:SpielPosition=[0,.16,0],b:SpielPosition=[v.basisM,.16,0],c:SpielPosition=[x,.16,-y];
  const down=useRef<{x:number;y:number}|null>(null);
  function floorClick(e:ThreeEvent<MouseEvent>) {e.stopPropagation();const p=down.current;if(p&&Math.hypot(e.clientX-p.x,e.clientY-p.y)>6)return;props.onAktion({typ:"punkt",x:Math.round(clamp(e.point.x,-12,12)*4)/4,y:Math.round(clamp(-e.point.z,-12,12)*4)/4});}
  return <>
    <mesh position={[0,.055,0]} rotation={[-Math.PI/2,0,0]} onPointerDown={e=>{down.current={x:e.clientX,y:e.clientY};}} onClick={floorClick}><planeGeometry args={[24,24]}/><Toon color="#b8d7a1"/></mesh>
    {Array.from({length:25},(_,i)=><Box key={`x${i}`} at={[i-12,.062,0]} size={[.014,.008,24]} color={i===12?"#3c8c8a":"#8eae7e"}/>)}
    {Array.from({length:25},(_,i)=><Box key={`z${i}`} at={[0,.062,i-12]} size={[24,.008,.014]} color={i===12?"#3c8c8a":"#8eae7e"}/>)}
    <Beam a={a} b={b} width={.055} color="#f2b52b"/><Beam a={a} b={c} width={.055} color="#13858a"/><Beam a={b} b={c} width={.055} color="#365e96"/>
    <Peg at={a}/><Peg at={b}/><Peg at={c} color={props.bewertung?(props.bewertung.richtig?"#669064":"#bd7556"):gold}/>
    <GroundRing at={[x,.09,-y]} radius={.35} color={gold}/>
    <Label at={[-.6,.9,y>=0?.6:-.6]}>A</Label><Label at={[v.basisM+.7,.9,.15]}>B</Label><Label at={[x,1,-y+(y>=0?-1:1)]}>C</Label>
    <Dimension a={[0,.14,y>=0?1.1:-1.1]} b={[v.basisM,.14,y>=0?1.1:-1.1]} label={`AB ${decimal(v.basisM)} m`}/>
    <Box at={[-.6,.18,.25]} size={[.36,.32,.42]} color="#d5aa54" outline/><Cylinder at={[-.6,.18,.48]} radius={.09} height={.03} color="#4c675a" rotation={[Math.PI/2,0,0]}/>
  </>;
}

function CraneGame(props:SpielBuehneProps&{variante:KranVariante}) {
  const v=props.variante,radius=number(props.antwort.werte.radius,2),armLength=Math.max(20,radius+1),braces=Math.min(40,Math.ceil(armLength));
  const trolley=useRef<THREE.Group>(null),load=useRef<THREE.Group>(null),cable=useRef<THREE.Mesh>(null),invalidate=useThree(s=>s.invalidate);
  const x=useRef(radius),height=useRef(.75),progress=useAblauf(props);
  const mayLift=props.bewertung?.richtig===true&&v.lastKg!==null&&props.antwort.werte.entscheidung==="heben";
  useFrame((_,dt)=>{if(document.hidden)return;const delta=Math.min(dt,.05),targetHeight=mayLift ? .75+Math.sin(progress.current*Math.PI)*2.25:.75,moving=Math.abs(x.current-radius)>.002||Math.abs(height.current-targetHeight)>.002;x.current=props.reduziert?radius:THREE.MathUtils.damp(x.current,radius,7,delta);height.current=props.reduziert?targetHeight:THREE.MathUtils.damp(height.current,targetHeight,8,delta);if(trolley.current)trolley.current.position.x=x.current;if(load.current)load.current.position.set(x.current,height.current,0);if(cable.current){const bottom=height.current+.9,length=7.8-bottom;cable.current.position.set(x.current,bottom+length/2,0);cable.current.scale.y=length;}if(moving)invalidate();});
  return <group position={[-4,0,-2]}>
    <Box at={[0,.18,0]} size={[2.2,.36,2.2]} color="#9caa98" outline/>
    <Box at={[0,.65,0]} size={[1.4,.8,1.4]} color="#c4b99a" outline/>
    {[-.5,.5].flatMap(x=>[-.5,.5].map(z=><Box key={`${x}-${z}`} at={[x,4.25,z]} size={[.12,7,.12]} color="#d7b35c"/>))}
    {[1,2,3,4,5,6,7].map(y=><group key={y}><Box at={[0,y,.5]} size={[1.12,.1,.1]} color="#c09b4b"/><Box at={[0,y,-.5]} size={[1.12,.1,.1]} color="#c09b4b"/>{[-.5,.5].map(z=><Beam key={z} a={[-.5,y,z]} b={[.5,y+1,z]} width={.045} color="#d8b35b"/>)}</group>)}
    <Box at={[(armLength-3)/2,8.1,0]} size={[armLength+3,.22,.7]} color="#f1b228" outline/><Box at={[(armLength-3)/2,8.7,0]} size={[armLength+3,.13,.16]} color="#ffd34c"/>
    {Array.from({length:braces+3},(_,i)=>i<3?i-3:(i-3)*armLength/braces).map(x=><Beam key={x} a={[x,8.2,0]} b={[x+armLength/braces/2,8.7,0]} width={.04} color="#df9421"/>)}
    <Box at={[-2.4,7.8,0]} size={[1.3,.8,1.2]} color="#8e9b89" outline/>
    <Box at={[.9,7.4,.65]} size={[1.25,1.3,1.1]} color="#cdb268" outline/><Box at={[1.55,7.55,.65]} size={[.03,.72,.85]} color="#8ab3ac"/>
    <Cylinder at={[0,8.9,0]} radius={.12} height={1.6} color="#c4a14e"/>
    <Beam a={[0,9.7,0]} b={[armLength-.3,8.7,0]} width={.025} color="#4d6978"/><Beam a={[0,9.7,0]} b={[-2.5,8.7,0]} width={.025} color="#4d6978"/>
    <group ref={trolley} position={[radius,0,0]}><Box at={[0,7.94,0]} size={[.6,.32,.9]} color="#6d8170" outline/></group>
    <mesh ref={cable} position={[radius,4.7,0]} scale={[1,6.15,1]}><cylinderGeometry args={[.027,.027,1,6]}/><Toon color="#4d6155"/></mesh>
    <group ref={load} position={[radius,.75,0]}><Box at={[0,.3,0]} size={[1.3,.6,1.2]} color="#d7b17a" outline/><Beam a={[-.55,.65,0]} b={[0,.98,0]} width={.025} color="#596f60"/><Beam a={[.55,.65,0]} b={[0,.98,0]} width={.025} color="#596f60"/><Label at={[0,.75,.65]}>{v.lastKg===null?"Lastgewicht unbekannt":`${decimal(v.lastKg)} kg`}</Label></group>
    <Beam a={[0,.09,0]} b={[radius,.09,0]} width={.035} color="#e9ae23"/>
    <Dimension a={[0,.16,2]} b={[radius,.16,2]} label={`Dein Radius: ${decimal(radius)} m`}/>
    <Label at={[1,9.2,0]}>Turmdrehkran · Schulmodell</Label>
    <Cone at={[-1.5,0,1.5]}/><Cone at={[1.5,0,1.5]}/>
  </group>;
}

function KontrollSonde(props:SpielBuehneProps) {
  const p=useAblauf(props),ref=useRef<THREE.Group>(null),v=props.variante;
  useFrame(()=>{if(!ref.current)return;const t=p.current;ref.current.visible=props.testSignal>0&&t>0&&t<1;
    if(v.art==="winkel")ref.current.position.set(v.basisM*(1-t),.65,-number(props.antwort.werte.y,v.startPunkt[1])*t);
    else if(v.art==="plan")ref.current.position.set(1-number(props.antwort.werte.laenge,3.5)*t,.5,1.8);
    else ref.current.position.set(-8+16*t,.6,6.5);
  });
  return <group ref={ref} visible={false}><Ball at={[0,0,0]} size={.22} color={gold}/><GroundRing at={[0,-.45,0]} radius={.5}/></group>;
}

function WerkTeil({teil,at,onClick,selected,marker,reduced}:{teil:WerkbankVariante["teile"][number];at:SpielPosition;onClick:()=>void;selected:boolean;marker:string;reduced:boolean}) {
 const [initial]=useState(at);
 const ref=useRef<THREE.Group>(null),invalidate=useThree(s=>s.invalidate);
 useEffect(()=>{invalidate();},[at,invalidate]);
 useFrame((_,dt)=>{if(!ref.current||document.hidden)return;const target=new THREE.Vector3(...at);if(ref.current.position.distanceTo(target)>.005){if(reduced)ref.current.position.copy(target);else ref.current.position.lerp(target,1-Math.exp(-Math.min(dt,.1)*10));invalidate();}});
 return <group ref={ref} position={initial} onClick={e=>{e.stopPropagation();onClick();}}>
  {teil.form==="rohr"?<Cylinder at={[0,.4,0]} radius={.25} height={1.4} color={teil.farbe} rotation={[Math.PI/2,0,0]}/>:teil.form==="rinne"?<mesh rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.5,.5,2.4,16,1,true,0,Math.PI]}/><Toon color={teil.farbe} doubleSided/></mesh>:teil.form==="reet"?<group>{Array.from({length:12},(_,i)=><Cylinder key={i} at={[(i%4)*.15-.25,.16+Math.floor(i/4)*.12,0]} radius={.055} height={2.2} color="#d9bc72" rotation={[Math.PI/2,0,0]}/>)}</group>:<group><Box at={[0,.15,0]} size={teil.form==="holz"?[2.5,.28,.55]:[2.5,teil.form==="vlies"?.045:.18,1.3]} color={teil.farbe} outline/>{teil.form==="ziegel"&&[-.8,0,.8].map(x=><Cylinder key={x} at={[x,.24,0]} radius={.12} height={1.3} rotation={[Math.PI/2,0,0]} color={teil.farbe}/>)}{teil.form==="solar"&&[-.75,0,.75].map(x=><Box key={x} at={[x,.255,0]} size={[.025,.015,1.3]} color="#e3faff"/>)}{teil.form==="metall"&&<Box at={[1.2,.4,0]} size={[.06,.5,1.3]} color={teil.farbe}/>}</group>}
  {selected&&<GroundRing at={[0,-.05,0]} radius={1.5}/>}
  <SceneHtml at={[0,.65,0]} interactive><button type="button" className={selected?styles.objectLabel:styles.objectPin} aria-label={teil.label} aria-pressed={selected} onClick={onClick}><b>{marker}</b>{selected&&<span>{teil.label}</span>}</button></SceneHtml>
 </group>;
}
function WerkbankGame(props:SpielBuehneProps&{variante:WerkbankVariante}) {
 const v=props.variante,p=useAblauf(props),probe=useRef<THREE.Group>(null);
 useFrame(()=>{if(!probe.current)return;probe.current.visible=props.testSignal>0&&p.current>0&&p.current<1;probe.current.position.set(-1+Math.min(v.plaetze.length-1,Math.floor(p.current*v.plaetze.length))*2.7,.8,0);});
 return <>
  <Box at={[0,-.2,0]} size={[18,.4,11]} color="#709aa6" outline/><Box at={[1,.05,0]} size={[15,.1,3.3]} color="#f2d5a6" outline/>
  <group position={[-8,0,3]} rotation={[0,.6,0]}><Worker color="#f77d32"/></group><Box at={[-7,.2,4.5]} size={[1.2,.4,.7]} color="#eeb443" outline/>
  <Label at={[-5,1,-4.5]}>Teileablage · Teil wählen</Label>
  {v.plaetze.map((slot,i)=><group key={slot.id} position={[-1+i*2.7,.18,0]}><Box at={[0,0,0]} size={[2.6,.08,1.8]} color={props.bewertung?(props.bewertung.kriterien[i]?.richtig?"#70bc88":"#dc846a"):"#d8edf1"}/><SceneHtml at={[0,.1,1.2]} interactive><button className={styles.targetLabel} type="button" aria-label={slot.label} title={slot.funktion} disabled={!props.ausgewaehlt} onClick={()=>props.ausgewaehlt&&props.onAktion({typ:"platzieren",objektId:slot.id,zielId:props.ausgewaehlt})}>{i+1}</button></SceneHtml></group>)}
  {v.teile.flatMap((teil,i)=>{const slots=v.plaetze.filter(s=>props.antwort.platzierung[s.id]===teil.id);const positions:SpielPosition[]=slots.length?slots.map(slot=>[-1+v.plaetze.indexOf(slot)*2.7,.32,0]):[[-6+(i%3)*3.2,.2,-4+Math.floor(i/3)*7.4]];return positions.map((at,j)=><WerkTeil key={teil.id+"-"+j} teil={teil} at={at} reduced={props.reduziert} selected={props.ausgewaehlt===teil.id} marker={String(i+1)} onClick={()=>props.onAuswahl(teil.id)}/>);})}
  <group ref={probe} visible={false}><GroundRing at={[0,0,0]} radius={1.3} color={props.bewertung?.richtig?"#48c9a0":"#ffb82f"}/><Ball at={[0,1.2,0]} color={gold} size={.2}/></group>
  <Label at={[3,1,3]}>Funktionsplätze · Nummer antippen</Label>
 </>;
}

function CameraRig(props: SpielCanvasProps) {
  const { kamera, kameraSignal, reduziert, variante, antwort, werkstueck, kameraStand } = props;
  const controls = useRef<OrbitControlsImpl>(null);
  const {camera, size, invalidate, gl} = useThree();
  const rahmen = kameraRahmen(variante,antwort,size.width / size.height);
  const zuletzt = useRef<number | null>(null);
  const vorher = useRef<Kamerastand | undefined>(undefined);
  const fahrt = useRef<{von:Kamerastand; zu:Kamerastand; t:number} | null>(null);
  const aktuell = (c: OrbitControlsImpl): Kamerastand => ({
    auge: camera.position.toArray(), ziel: c.target.toArray()
  });
  const start = useRef(false);
  useEffect(()=>{
    const c=controls.current;
    if(!c || zuletzt.current===kameraSignal) return;
    const initial = zuletzt.current===null;
    zuletzt.current=kameraSignal;
    const von=aktuell(c);
    const fokus: SpielPosition | undefined = werkstueck && variante.art==="praxis" ?
      [variante.station===2 ? werkstueck.halterachse??0 : variante.station>=5 ? werkstueck.stutzen : 0,
        variante.station===6 ? 1.15 : 2.4,0] : undefined;
    const zu=kameraPruefen(initial ? kameraStand ?? grundansicht(rahmen) :
      neueKamera(kamera,von,rahmen,vorher.current,fokus),rahmen);
    if(!initial) vorher.current=von;
    if(initial) {
      camera.position.fromArray(zu.auge); c.target.fromArray(zu.ziel); c.update();
    } else {
      fahrt.current={von,zu,t:0};
      props.onInteraktion(true);
    }
    invalidate();
  });
  useFrame((_,dt)=>{
    const c=controls.current, f=fahrt.current;
    if(!c || !c.enabled || document.hidden) return;
    if(f) {
      f.t=reduziert ? 1 : Math.min(1,f.t+Math.min(dt,.07)*2.5);
      const k=kamerafahrt(f.von,f.zu,f.t);
      camera.position.fromArray(k.auge); c.target.fromArray(k.ziel); c.update();
      invalidate();
      if(f.t===1) {
        fahrt.current=null;
        props.onInteraktion(false);
        props.onKameraStand?.(aktuell(c));
      }
    }
  });
  return <OrbitControls ref={controls} makeDefault domElement={rahmen.rinne || (variante.art==="praxis" && ["lf02","lf03","lf04","lf05","lf06","lf08","lf09","lf10","lf11","lf12","lf13a","lf13b","lf14","lf15","lf16","lf17"].includes(variante.modell)) ? gl.domElement : undefined}
    enableDamping={false} minDistance={rahmen.minimum} maxDistance={rahmen.maximum}
    minPolarAngle={POL_MIN} maxPolarAngle={POL_MAX} enablePan
    onStart={()=>{
      const c=controls.current;
      if(c && !start.current) vorher.current=aktuell(c);
      start.current=true;fahrt.current=null;props.onInteraktion(true);
    }}
    onEnd={()=>{
      start.current=false;props.onInteraktion(false);
      if(controls.current)props.onKameraStand?.(aktuell(controls.current));
    }}
    onChange={()=>{
      const c=controls.current;
      if (c) c.target.clamp(rahmen.untergrenze,rahmen.obergrenze);
      invalidate();
    }}/>;
}

function PraxisMitUhr(props:SpielCanvasProps){const uhr=useAblauf(props);return props.variante.art==="praxis"?<PraxisSzene {...props} variante={props.variante} uhr={uhr}/>:null;}

function Scene(props:SpielCanvasProps) {
  const gl=useThree(s=>s.gl),invalidate=useThree(s=>s.invalidate);
  const onFehler=props.onFehler;
  const texture=useMemo(()=>{const data=new Uint8Array([70,70,70,255,135,135,135,255,205,205,205,255,255,255,255,255]);const t=new THREE.DataTexture(data,4,1,THREE.RGBAFormat);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestFilter;t.needsUpdate=true;return t;},[]);
  useEffect(()=>()=>texture.dispose(),[texture]);
  useEffect(()=>{const canvas=gl.domElement;const lost=(event:Event)=>{event.preventDefault();onFehler();};const visibility=()=>{if(!document.hidden)invalidate();};canvas.addEventListener("webglcontextlost",lost);document.addEventListener("visibilitychange",visibility);return()=>{canvas.removeEventListener("webglcontextlost",lost);document.removeEventListener("visibilitychange",visibility);document.body.style.cursor="";};},[gl,onFehler,invalidate]);
  const v=props.variante,g=spielGeometrie(v,props.antwort);
  const rinne = v.art==="praxis" && v.modell==="lf07";
  const shadowSize = v.art === "praxis" ? 6 : 24;
  return <Gradient.Provider value={texture}>
    <color attach="background" args={["#a9dcf7"]}/><fog attach="fog" args={["#a9dcf7",Math.max(55,g.spannweite*2.5),Math.max(110,g.spannweite*6)]}/>
    {rinne && <directionalLight position={[5, 4, 8]} intensity={1.35} color="#f4fbff" />}
    <ambientLight intensity={.42} color="#e9f5ff"/><hemisphereLight args={["#f2faff","#438354",.55]}/><directionalLight position={[-8,16,10]} intensity={1.5} color="#fff9e9" castShadow shadow-mapSize={[1024,1024]} shadow-camera-left={-shadowSize} shadow-camera-right={shadowSize} shadow-camera-top={shadowSize} shadow-camera-bottom={-shadowSize} shadow-camera-far={65} shadow-bias={-.0003} shadow-normalBias={.045}/>
    {v.art!=="werkbank"&&v.art!=="praxis"&&<World survey={v.art==="winkel"} workshop={v.art==="plan"} crane={v.art==="kran"} length={g.darstellbar?g.laenge:3.5}/>}
    {v.art!=="winkel"&&v.art!=="plan"&&v.art!=="kran"&&v.art!=="werkbank"&&v.art!=="praxis"&&<House/>}
    {v.art==="baustelle"&&<LayoutGame {...props} variante={v}/>}
    {v.art==="sicherheit"&&<SafetyGame {...props} variante={v}/>}
    {g.darstellbar&&v.art==="plan"&&<PlanGame {...props}/>}
    {g.darstellbar&&v.art==="winkel"&&<AngleGame {...props} variante={v}/>}
    {g.darstellbar&&v.art==="kran"&&<CraneGame {...props} variante={v}/>}
    {v.art==="werkbank"&&<WerkbankGame {...props} variante={v}/>}
    {["sicherheit","plan","winkel"].includes(v.art)&&<KontrollSonde {...props}/>}
    {g.darstellbar&&v.art==="praxis"&&<PraxisMitUhr {...props}/>}
    <CameraRig {...props}/>
  </Gradient.Provider>;
}

export default function SpielCanvas(props:SpielCanvasProps) {
  return <Canvas key={props.variante.id} shadows="soft" frameloop="demand" dpr={[1,1.5]} camera={{position:[22,19,25],fov:39,near:.1,far:6000}} events={state=>({...events(state),compute:(event,state)=>{const rect=state.gl.domElement.getBoundingClientRect();state.pointer.set((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1);state.raycaster.setFromCamera(state.pointer,state.camera);}})} gl={{antialias:true,alpha:false,powerPreference:"low-power"}} onCreated={({gl})=>{gl.toneMapping=THREE.NoToneMapping;gl.outputColorSpace=THREE.SRGBColorSpace;}} fallback={<div className={styles.loading}>Die 3D-Ansicht wird als Draufsicht vorbereitet.</div>}><Scene {...props}/></Canvas>;
}
