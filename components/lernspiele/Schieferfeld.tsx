"use client";
import { Html } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useState, type PointerEvent } from "react";
import * as T from "three";
import { ARM, STEIN, gebindewinkel, grad, linienpunkt, marke, schablone } from "@/lib/lf09Schiefer";
import type { PraxisProps } from "./PraxisSzenen";
import { musterKarten } from "./WerkstattMaterial";
import styles from "./Schieferfeld.module.css";

type Punkt = {x:number; y:number};
type Plan = {richtung:number; winkel:number};
const farben = ["#51687a","#455965","#526678","#384e5d"];
const umriss = new T.Shape();
umriss.moveTo(-.58,.65);
umriss.lineTo(.58,.65);
umriss.lineTo(.58,-.54);
umriss.lineTo(.46,-.66);
umriss.lineTo(-.46,-.66);
umriss.lineTo(-.58,-.54);
umriss.closePath();
const platte = new T.ExtrudeGeometry(umriss,{depth:.021,bevelThickness:.006,bevelSize:.014,bevelSegments:1});
platte.translate(0,0,-.0105);
const raster = Array.from({length:21},(_,i)=>i*5);

function Linie({x,y,z,breite,hoehe,farbe}:{x:number;y:number;z:number;breite:number;hoehe:number;farbe:string}) {
  return <mesh position={[x,y,z]}>
    <boxGeometry args={[breite,hoehe,.012]}/>
    <meshBasicMaterial color={farbe}/>
  </mesh>;
}

function Regen({p}:{p:PraxisProps}) {
  const ref = useRef<T.Group>(null);
  useFrame(()=>{
    if(!ref.current)return;
    const t=p.uhr.current;
    ref.current.visible=!!p.testSignal;
    ref.current.children.forEach((m,i)=>{
      const u=p.reduziert ? (i%7)/7 : ((i%7)/7+t*2)%1;
      m.position.y=1.86-u*3.86;
    });
  });
  return <group ref={ref} visible={false}>
    {Array.from({length:21},(_,i)=><mesh key={i} position={[(Math.floor(i/7)-1)*1.48,1.9,.35]} rotation={[0,0,Math.PI]}>
      <coneGeometry args={[.067,.18,12]}/><meshBasicMaterial color="#59d3ff"/>
    </mesh>)}
  </group>;
}

function Schablone({p, punkt}:{p:PraxisProps; punkt:Punkt}) {
  const deckung=useRef<T.Group>(null);
  const nagel=marke(punkt.x,punkt.y);
  useFrame(()=>{
    const g=deckung.current;
    if(!g)return;
    g.visible=!!p.testSignal;
    const u=p.reduziert ? 1 : T.MathUtils.smoothstep(p.uhr.current,.15,.78);
    g.position.set(0,2.7-u*1.41,.2+.43*(1-u));
  });
  return <>
    <mesh position={[0,0,.065]} castShadow receiveShadow>
      <boxGeometry args={[STEIN,STEIN,.13]}/>
      <meshStandardMaterial color="#435967" map={musterKarten.schieferplatte}/>
    </mesh>
    {raster.map(n=>{
      const v=marke(n,n).x;
      const strich=n%25===0 ? .19 : .09;
      return <group key={n}>
        <Linie x={v} y={-1.9+strich/2} z={.14} breite={.019} hoehe={strich} farbe="#f5f0d7"/>
        <Linie x={-1.9+strich/2} y={v} z={.14} breite={strich} hoehe={.019} farbe="#f5f0d7"/>
      </group>;
    })}
    <Linie x={(nagel.x-1.9)/2} y={nagel.y} z={.14} breite={nagel.x+1.9} hoehe={.018} farbe="#f2bc4d"/>
    <Linie x={nagel.x} y={(nagel.y-1.9)/2} z={.14} breite={.018} hoehe={nagel.y+1.9} farbe="#f2bc4d"/>
    <mesh position={[nagel.x,nagel.y,.105]} rotation={[Math.PI/2,0,0]}>
      <cylinderGeometry args={[.075,.075,.13,20]}/><meshStandardMaterial color="#ffd493"/>
    </mesh>
    <group ref={deckung} visible={false}>
      <mesh><boxGeometry args={[STEIN,1.22,.04]}/><meshStandardMaterial transparent opacity={.57} color="#96d5cf" depthWrite={false}/></mesh>
      <Linie x={0} y={-.61} z={.03} breite={STEIN} hoehe={.025} farbe="#82edd6"/>
    </group>
  </>;
}

export function Schieferfeld({p, plan}:{p:PraxisProps; plan:Plan}) {
  const {gl,camera}=useThree();
  const tafel=useRef<T.Group>(null), stein=useRef<T.Group>(null);
  const zug=useRef<{id:number; anfang:Punkt; start:Punkt} | null>(null);
  const [vorschau,zeigen]=useState<Punkt|null>(null);
  const station=p.variante.station;
  const dir=plan.richtung===-1?-1:1;
  const winkel=station===0 ? 0 : Number.isFinite(plan.winkel) ? T.MathUtils.clamp(plan.winkel,0,25) : 0;
  const gradzahl=station===1 && vorschau ? vorschau.x : winkel;
  const ende=linienpunkt(dir,gradzahl,ARM);
  const werte=p.antwort.werte;
  const punkt=station===2 && vorschau ? vorschau : {x:Number(werte.nagelx??50),y:Number(werte.nagely??30)};
  const lage=marke(punkt.x,punkt.y);
  function position(o:T.Object3D,c:T.Camera):[number,number] {
    const v=new T.Vector3().setFromMatrixPosition(o.matrixWorld).project(c);
    return [(v.x+1)*gl.domElement.clientWidth/2,(1-v.y)*gl.domElement.clientHeight/2];
  }
  function lokal(e:PointerEvent<HTMLButtonElement>) {
    const obj=station===2 ? stein.current : tafel.current;
    if(!obj)return null;
    const r=gl.domElement.getBoundingClientRect();
    const ray=new T.Raycaster();
    ray.setFromCamera(new T.Vector2(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height),camera);
    const ebene=new T.Plane(new T.Vector3(0,0,1),station===2?-.18:-.31).applyMatrix4(obj.matrixWorld);
    const treffer=ray.ray.intersectPlane(ebene,new T.Vector3());
    return treffer ? obj.worldToLocal(treffer) : null;
  }
  function beginn(e:PointerEvent<HTMLButtonElement>) {
    if(!e.isPrimary || e.button!==0)return;
    const anfang=lokal(e);
    if(!anfang)return;
    e.stopPropagation();
    zug.current={id:e.pointerId,anfang,start:station===2?lage:ende};
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function ziel(e:PointerEvent<HTMLButtonElement>) {
    const s=zug.current;
    if(!s || e.pointerId!==s.id)return null;
    const ort=lokal(e);
    if(!ort)return null;
    const x=s.start.x+ort.x-s.anfang.x, y=s.start.y+ort.y-s.anfang.y;
    if(station===2)return schablone(x,y);
    const a=gebindewinkel(x,y,dir);
    return a===null?null:{x:a,y:0};
  }
  function abbrechen(){zug.current=null;zeigen(null);}
  function setzen({x,y}:Punkt) {
    if(station===2)p.onAktion({typ:"punkt",x,y});
    else p.onAktion({typ:"wert",feld:"steigung",wert:String(T.MathUtils.clamp(x,0,25))});
  }
  const ziehen={
    onPointerDown:beginn,
    onPointerMove:(e:PointerEvent<HTMLButtonElement>)=>{if(zug.current)zeigen(ziel(e));},
    onPointerUp:(e:PointerEvent<HTMLButtonElement>)=>{const neu=ziel(e);if(neu)setzen(neu);abbrechen();},
    onLostPointerCapture:abbrechen,onPointerCancel:abbrechen
  };
  return <>
    {[-1.85,1.85].map(x=><group key={x}>
      <mesh position={[x,.055,-.5]} castShadow><boxGeometry args={[.3,.11,3.8]}/><meshStandardMaterial color="#3f5460"/></mesh>
      <mesh position={[x,1.3,-.48]} castShadow><boxGeometry args={[.16,2.55,.16]}/><meshStandardMaterial color="#697e86"/></mesh>
    </group>)}
    <group ref={tafel} position={[0,2.44,0]} rotation={[-.56,0,0]}>
      <mesh position={[0,0,-.11]} castShadow receiveShadow>
        <boxGeometry args={[6.54,5.25,.18]}/>
        <meshStandardMaterial color="#ad7849" map={musterKarten.holz}/>
      </mesh>
      <group ref={stein} rotation={[0,0,dir*grad(gradzahl)]}>
        {station===2 ? <>
          <Schablone p={p} punkt={punkt}/>
          {[0,50,100].map(n=><group key={n}>
            <Html center position={[marke(n,n).x,-2.14,.15]} calculatePosition={position} zIndexRange={[4,3]} style={{pointerEvents:"none"}}>
              <span className={styles.zahl}>{n}</span>
            </Html>
            {n>0 && <Html center position={[-2.15,marke(n,n).y,.15]} calculatePosition={position} zIndexRange={[4,3]} style={{pointerEvents:"none"}}>
              <span className={styles.zahl}>{n}</span>
            </Html>}
          </group>)}
          <Html center position={[lage.x,lage.y,.18]} calculatePosition={position} zIndexRange={[7,6]}>
            <button type="button" className={styles.griff} data-punkt aria-label="Befestigungspunkt verschieben"
              title="Punkt ziehen oder Pfeiltasten verwenden" {...ziehen} onKeyDown={e=>{
                if(["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(e.key)) {
                  e.preventDefault();
                  p.onAktion({typ:"schieferTaste",taste:e.key});
                }
              }}/>
          </Html>
        </> : <>
          {Array.from({length:15},(_,i)=>{
            const r=Math.floor(i/5), spalte=i%5;
            return <mesh key={i} geometry={platte} position={[dir*(spalte-2), (r-1)*.86, .026+r*.064+spalte*.018]}
              rotation={[-.019,dir*.018,0]} castShadow receiveShadow>
              <meshStandardMaterial color={farben[(spalte+2*r)%4]} map={musterKarten.schieferplatte} roughness={.84}/>
            </mesh>;
          })}
          <Linie x={dir*ARM/2} y={0} z={.29} breite={ARM} hoehe={.052} farbe="#ffbf3e"/>
          <mesh position={[dir*(ARM-.42),0,.31]} rotation={[0,0,-dir*Math.PI/2]}>
            <coneGeometry args={[.15,.36,16]}/><meshBasicMaterial color="#ffbf3e"/>
          </mesh>
        </>}
      </group>
      {station===0 && <>
        <Regen p={p}/>
        <Html center position={[0,0,.34]} calculatePosition={position} zIndexRange={[7,6]}>
          <button type="button" aria-label="Deckrichtung wechseln" className={styles.griff}
            onClick={()=>p.onAktion({typ:"wert",feld:"richtung",wert:String(-dir)})}>{dir===1?"→":"←"}</button>
        </Html>
      </>}
      {station===1 && <>
        <Linie x={0} y={0} z={.26} breite={5.55} hoehe={.025} farbe="#fff6e2"/>
        {Array.from({length:26},(_,i)=>{
          const a=linienpunkt(dir,i,2.97);
          return <group key={i} position={[a.x,a.y,.29]} rotation={[0,0,dir*grad(i)]}>
            <Linie x={0} y={0} z={0} breite={i%5===0 ? .19 : .08} hoehe={.026} farbe="#182e40"/>
          </group>;
        })}
        <Html center position={[0,0,.32]} calculatePosition={position} zIndexRange={[4,3]} style={{pointerEvents:"none"}}>
          <span className={styles.zahl}>{gradzahl}°</span>
        </Html>
        <Html center position={[ende.x,ende.y,.31]} calculatePosition={position} zIndexRange={[7,6]}>
          <button type="button" className={styles.griff} aria-label="Gebindesteigung am Modell" role="slider"
            aria-valuemin={0} aria-valuemax={25} aria-valuenow={gradzahl} aria-valuetext={gradzahl+" Grad"}
            {...ziehen} onKeyDown={e=>{
              if(["ArrowRight","ArrowLeft","ArrowUp","ArrowDown","Home","End"].includes(e.key)) {
                e.preventDefault();
                p.onAktion({typ:"schieferTaste",taste:e.key});
              }
            }}>↕</button>
        </Html>
      </>}
    </group>
  </>;
}
