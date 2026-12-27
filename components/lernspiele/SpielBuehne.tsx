"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { SpielBuehneProps } from "@/lib/lernspieleTypen";
import { legende, probeName, prueftext, werkteil } from "@/lib/dachdetails";
import { dehnung, massText } from "@/lib/lf12Metall";
import { luftprobe } from "@/lib/lf11Fassade";
import { nummern } from "@/lib/lf10Abdichtung";
import { daemmprobe, modellU } from "@/lib/lf08Daemmung";
import { feldnummern } from "@/lib/lf06Putz";
import { anrissMm, brettlaenge, schnitt, FUGE_MM } from "@/lib/lf05Holz";
import { ziegelprobe } from "@/lib/lf02Deckfeld";
import { HALTELINIE, verkehrsstand, type Vorrang } from "@/lib/lf01Einweisen";
import { useRinnenmass } from "./Rinnenmass";
import { schulplan } from "@/lib/lf07Missionen";
import { rinnenSituation, rinnenWasserweg } from "@/lib/lernspieleRinne";
import { spielGeometrie, spielVerkehr, stellplatz } from "@/lib/lernspieleGeometrie";
import { spielAblaufPhase, spielAblaufZeit } from "@/lib/lernspieleAblauf";
import styles from "./SpielBuehne.module.css";

import type { SpielKamera } from "./SpielKamera";
export type { SpielKamera };
export interface SpielCanvasProps extends SpielBuehneProps {
  kamera: SpielKamera;
  kameraSignal: number;
  onFehler: () => void;
  onInteraktion: (aktiv:boolean)=>void;
}

const Canvas = dynamic(() => import("./SpielCanvas"), {
  ssr: false,
  loading: () => <div className={styles.loading}><span className={styles.loadingIcon}>◈</span>Deine Baustelle wird aufgebaut …</div>,
});

class BuehnenGrenze extends Component<{ children: ReactNode; ersatz: ReactNode; onFehler: () => void }, { fehler: boolean }> {
  state = { fehler: false };
  static getDerivedStateFromError() { return { fehler: true }; }
  componentDidCatch() { this.props.onFehler(); }
  render() { return this.state.fehler ? this.props.ersatz : this.props.children; }
}

const namen = { praxis: "Deine Handwerksmission", werkbank: "Deine Handwerkswerkbank", baustelle: "Baustellen-Atelier", sicherheit: "Sicherheits-Rundgang", plan: "Maßstabs-Werkstatt", winkel: "Vermessungsplatz", kran: "Kran-Simulator" };

function ErsatzBuehne(props: SpielBuehneProps & {fahrt:ReturnType<typeof verkehrsstand>|null}) {
  const { variante: v, antwort, ausgewaehlt, onAuswahl, onAktion } = props;
  const g = spielGeometrie(v, antwort), {laenge,radius,x:cx,y:cy,grenzen} = g;
  const scale = Math.min(510/(grenzen.maxX-grenzen.minX),285/(grenzen.maxZ-grenzen.minZ));
  const xy = (x:number,z:number) => [300+(x-g.mittelpunkt[0])*scale,182+(z-g.mittelpunkt[1])*scale];
  const [ax,ay]=xy(0,0),[bx,by]=xy(v.art==="winkel"?v.basisM:0,0),[px,py]=xy(cx,-cy);
  const [hx,hy]=xy(1,-4.5),[kx,ky]=xy(-4,-2),[lx,ly]=xy(-4+radius,-2);
  const n=(value:number)=>new Intl.NumberFormat("de-DE",{maximumFractionDigits:2}).format(value);
  if(v.art==="praxis")return <div className={styles.fallback}><p className={styles.fallbackNotice}>Die 3D-Ansicht ist hier nicht verfügbar. Deine Eingaben bleiben erhalten. Die Werkzeuge lassen sich unten vollständig bedienen.</p><Image src={"/lernspiele/v4/"+v.modell+".webp"} width={600} height={500} unoptimized alt={"Statische Beispielansicht aus dem Spiel: "+v.titel} style={{width:"100%",height:"auto",maxHeight:240,objectFit:"contain"}}/><p>Statische Beispielansicht; deine aktuellen Werte stehen an den Werkzeugen.</p>{v.felder.filter(f=>["bunde","schaden","ersetzt"].includes(f.id)).map(f=><p key={f.id}>{f.id==="bunde"?"Bildbeschreibung: helle, unbeschädigte Bunde":"Bildbeschreibung: sichtbar gebrochene Ziegel"} an den Nummern {Array.from({length:Math.round(Math.log2(f.max+1))},(_,i)=>i+1).filter(i=>Boolean(f.zielVon&(1<<(i-1)))).join(", ")}.</p>)}<p>{v.auftrag}</p><ol>{v.schritte.map(s=><li key={s.titel}>{s.titel}</li>)}</ol><ul>{v.felder.map(f=><li key={f.id}>{f.label}: {antwort.werte[f.id]} {f.einheit}</li>)}</ul><p>Nutze die Werkzeuge unter beziehungsweise neben der Abbildung.</p></div>;
  return <div className={styles.fallback}>
    <svg className={styles.fallbackMap} viewBox="0 0 600 390" role="img" aria-label={`Baustelle in der Draufsicht. ${v.art==="winkel"?`Dein Punkt C: x ${n(cx)}, y ${n(cy)} Meter.`:v.art==="plan"?`Dein Anbau: ${n(laenge)} Meter.`:v.art==="kran"?`Dein Radius: ${n(radius)} Meter.`:""} Alle Spielaktionen sind über die Schaltflächen darunter erreichbar.`} onClick={e=>{if(v.art!=="winkel"||!g.darstellbar)return;const svg=e.currentTarget,matrix=svg.getScreenCTM();if(!matrix)return;const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const local=p.matrixTransform(matrix.inverse());onAktion({typ:"punkt",x:Math.round(Math.max(-12,Math.min(12,(local.x-300)/scale+g.mittelpunkt[0]))*4)/4,y:Math.round(Math.max(-12,Math.min(12,-((local.y-182)/scale+g.mittelpunkt[1])))*4)/4});}}>
      <rect x="20" y="15" width="560" height="335" rx="20" fill="#b9dba8" stroke="#547b69" strokeWidth="2"/>
      {(v.art==="baustelle"||v.art==="sicherheit")&&<><path d={`M${xy(-8,-8)[0]} 18V347`} stroke="#637f8c" strokeWidth={3*scale}/><path d={`M${xy(-8,-8)[0]} 28V337`} stroke="#fff4d3" strokeWidth="3" strokeDasharray="14 14"/><path d={`M25 ${xy(0,6.5)[1]}H574`} stroke="#f3d6ab" strokeWidth={1.2*scale}/></>}
      {v.art!=="winkel"&&v.art!=="kran"&&v.art!=="werkbank"&&<g><rect x={hx} y={hy} width={6*scale} height={5*scale} rx="3" fill="#dd623d" stroke="#553b34" strokeWidth="2"/><path d={`M${hx} ${hy+2.5*scale}h${6*scale}`} stroke="#ffba7d" strokeWidth="3"/><text x={hx+3*scale} y={hy+2.7*scale} textAnchor="middle" fill="white" fontSize="13">Haus</text></g>}
      {v.art === "baustelle" && <>{v.ziele.map(ziel => { const [x,y]=xy(ziel.position[0],ziel.position[2]);return <g key={ziel.id}><circle cx={x} cy={y} r="14" fill="#fff6df" stroke="#536a68" strokeWidth="2"/><text x={x} y={y+5} textAnchor="middle" fill="#354a48" fontSize="14">{ziel.label}</text></g>;})}{v.objekte.map((objekt,i)=>{const p=stellplatz(v,antwort,i).position;const [x,y]=xy(p[0],p[2]);return <g key={objekt.id}><rect x={x-12} y={y-10} width="24" height="20" rx="4" fill={ausgewaehlt===objekt.id?"#e8ad4b":"#158c96"} stroke="#304944" strokeWidth="2"/><text x={x} y={y+4} textAnchor="middle" fill="white" fontSize="12">{i+1}</text></g>;})}</>}
      {props.fahrt && <g pointerEvents="none" data-verkehr="draufsicht">
        <path d={`M${xy(-9.45,HALTELINIE)[0]} ${xy(-8,HALTELINIE)[1]}h${2.9*scale}`} stroke="#ffca44" strokeWidth="4"/>
        <g transform={`translate(${xy(-8,props.fahrt.z).join(" ")}) scale(${scale})`}>
          <rect x={-.59} y={-.91} width={1.18} height={2} rx={.13} fill="#fb862c" stroke="#1b3741" strokeWidth={.1}/>
          <rect x={-.5} y={.42} width={1} height={.35} fill="#2b546b"/>
        </g>
        <circle cx={xy(props.fahrt.x,6.5)[0]} cy={xy(props.fahrt.x,6.5)[1]} r={.37*scale} fill="#ffd04d" stroke="#173c53" strokeWidth="3"/>
      </g>}
      {v.art === "sicherheit" && v.bereiche.map((bereich,i)=>{const fixed=!!props.bewertung&&bereich.gefaehrlich&&bereich.massnahmen.some(m=>m.id===antwort.platzierung[bereich.id]&&m.geeignet);const p=fixed&&bereich.modell==="palette"?[-4+i*2,0,1]:bereich.position;const [x,y]=xy(p[0],p[2]);return <g key={bereich.id}><circle cx={x} cy={y} r="17" fill={fixed?"#4a9a66":antwort.auswahl.includes(bereich.id)?"#ffbb35":"#fff6df"} stroke="#536a68" strokeWidth="2"/><text x={x} y={y+5} textAnchor="middle" fontSize="15" fill="#243b38">{i+1}</text>{fixed&&<text x={x} y={y-24} textAnchor="middle" fontSize="11" fill="#285c43">{bereich.modell==="palette"?"umgesetzt":"gesichert"}</text>}</g>;})}
      {g.darstellbar&&v.art==="plan"&&<g><rect x={hx-laenge*scale} y={hy} width={laenge*scale} height={5*scale} fill="#81c5bf" stroke="#1f7c83" strokeWidth="2" strokeDasharray="5 4"/><path d={`M${hx-laenge*scale} ${hy+5*scale+18}H${hx}`} stroke="#267a82" strokeWidth="2"/><text x={hx-laenge*scale/2} y={hy+5*scale+38} textAnchor="middle" fill="#245951" fontSize="13">Dein Anbau: {n(laenge)} m</text></g>}
      {g.darstellbar&&v.art==="winkel"&&<g stroke="#207b88" fill="none" strokeWidth="3"><path d={`M${ax} 30V330M40 ${ay}H560`} strokeWidth="1" strokeDasharray="4 5"/><path d={`M${ax} ${ay}L${px} ${py}L${bx} ${by}Z`}/><circle cx={px} cy={py} r="7" fill="#ffbb35"/><text x={ax-12} y={ay+22} fill="#354a48" stroke="none">A</text><text x={bx+8} y={by+22} fill="#354a48" stroke="none">B · {n(v.basisM)} m</text><text x={Math.max(80,Math.min(520,px))} y={Math.max(45,py-15)} textAnchor="middle" fill="#354a48" stroke="none" fontSize="13">C ({n(cx)} | {n(cy)})</text><text x="300" y="367" textAnchor="middle" fill="#354a48" stroke="none" fontSize="12">AC {n(Math.hypot(cx,cy))} m · BC {n(Math.hypot(cx-v.basisM,cy))} m</text></g>}
      {g.darstellbar&&v.art==="kran"&&<g stroke="#9c711e" strokeWidth="7" fill="none"><path d={`M${kx-3*scale} ${ky}H${kx+Math.max(20,radius+1)*scale}`}/><circle cx={kx} cy={ky} r="15" fill="#ffc83e" strokeWidth="3"/><rect x={lx-15} y={ly-12} width="30" height="24" fill="#e5a858" strokeWidth="2"/><path d={`M${kx} ${ky+40}H${lx}`} stroke="#1c7d8b" strokeWidth="2"/><text x={(kx+lx)/2} y={ky+64} textAnchor="middle" fill="#354a48" stroke="none" fontSize="13">Radius {n(radius)} m</text><text x="300" y="290" textAnchor="middle" fill="#354a48" stroke="none" fontSize="13">{v.lastKg===null?"Lastgewicht unbekannt":`Last ${n(v.lastKg)} kg`}</text></g>}
      {v.art==="werkbank"&&v.plaetze.map((slot,i)=>{const teil=v.teile.find(t=>t.id===antwort.platzierung[slot.id]);return <g key={slot.id}><rect x={45+i*125} y={100} width="115" height="120" rx="12" fill={teil?.farbe??"#eff8f3"} stroke="#245561" strokeWidth="3"/><text x={102+i*125} y="135" textAnchor="middle" fill="#173b48">{i+1}</text><foreignObject x={50+i*125} y="150" width="105" height="100"><div style={{fontSize:12,color:"#173b48",textAlign:"center"}}>{teil?.label??"Platz frei"}</div></foreignObject></g>;})}
      {!g.darstellbar&&<text x="300" y="185" textAnchor="middle" fill="#4b5d4d" fontSize="13">Modell außerhalb des Zeichenbereichs</text>}
      {v.art!=="winkel"&&<text x="300" y="377" textAnchor="middle" fill="#4e6257" fontSize="12">{v.art === "werkbank" ? "Funktionsplätze · Bauteile schematisch" : "Maße in Metern · schematische Ersatzansicht · automatisch eingepasst"}</text>}
    </svg>
    <p className={styles.fallbackNotice}>Die 3D-Ansicht ist auf diesem Gerät gerade nicht verfügbar. Du kannst die Aufgabe hier vollständig weiterbearbeiten.</p>
    {v.art === "werkbank" && <div className={styles.fallbackControls}><div>{v.teile.map(t=><button type="button" key={t.id} aria-pressed={ausgewaehlt===t.id} onClick={()=>onAuswahl(t.id)}>{t.label}</button>)}</div><div>{v.plaetze.map((slot,i)=><button type="button" key={slot.id} disabled={!ausgewaehlt} onClick={()=>ausgewaehlt&&onAktion({typ:"platzieren",objektId:slot.id,zielId:ausgewaehlt})}>{i+1}. {slot.funktion}</button>)}</div></div>}
    {v.art === "baustelle" && <div className={styles.fallbackControls}><div>{v.objekte.map(o => <button type="button" key={o.id} aria-pressed={ausgewaehlt===o.id} onClick={() => onAuswahl(o.id)}>{o.label}{antwort.platzierung[o.id] ? " · platziert" : ""}</button>)}</div><div>{v.ziele.map((z,i) => <button type="button" key={z.id} disabled={!ausgewaehlt} onClick={() => ausgewaehlt && onAktion({typ:"platzieren",objektId:ausgewaehlt,zielId:z.id})}>{i+1}. {z.label}</button>)}</div></div>}
    {v.art === "sicherheit" && <div className={styles.fallbackControls}>{v.bereiche.map((g,i)=><button type="button" key={g.id} aria-pressed={antwort.auswahl.includes(g.id)} onClick={()=>onAktion({typ:"auswahl",id:g.id})}>{i+1}. {g.label}</button>)}</div>}
    {v.art === "plan" && <label className={styles.fallbackField}>Deine Modelllänge in m<input type="text" inputMode="decimal" value={antwort.werte.laenge ?? ""} onChange={e=>onAktion({typ:"wert",feld:"laenge",wert:e.target.value})}/></label>}
    {v.art === "winkel" && <div className={styles.fallbackControls}>{["x","y"].map(feld=><label key={feld} className={styles.fallbackField}>Punkt C · {feld} in m<input type="text" inputMode="decimal" value={antwort.werte[feld] ?? ""} onChange={e=>onAktion({typ:"wert",feld,wert:e.target.value})}/></label>)}</div>}
    {v.art === "kran" && <label className={styles.fallbackField}>Dein Ausladungsradius in m<input type="text" inputMode="decimal" value={antwort.werte.radius ?? ""} onChange={e=>onAktion({typ:"wert",feld:"radius",wert:e.target.value})}/></label>}
  </div>;
}

export function SpielBuehne(props: SpielBuehneProps) {
  const [status, setStatus] = useState<"pruefen"|"3d"|"ersatz">("pruefen");
  const [beschriftungen,setBeschriftungen]=useState(false);
  const [interaktion,setInteraktion]=useState(false);
  const interaktionsTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const meldeInteraktion=useCallback((aktiv:boolean)=>{if(interaktionsTimer.current)clearTimeout(interaktionsTimer.current);if(aktiv)setInteraktion(true);else interaktionsTimer.current=setTimeout(()=>setInteraktion(false),700);},[]);
  useEffect(()=>()=>{if(interaktionsTimer.current)clearTimeout(interaktionsTimer.current);},[]);
  const [kamera, setKamera] = useState<SpielKamera>("perspektive");
  const [kameraSignal, setKameraSignal] = useState(0);
  const [position,setPosition]=useState<number|null>(null);
  const [wiederholung, setWiederholung] = useState(0), [pausiert,setPausiert] = useState(false), [fortschritt,setFortschritt] = useState(0), [tempo,setTempo] = useState(1);
  const modellRef=useRef<HTMLDivElement>(null);
  const zeigeModell=useCallback(()=>{
    const modell=modellRef.current;
    if(!modell)return;
    const kopf=document.querySelector(".werkstatt-kopf")?.getBoundingClientRect().bottom??0;
    window.scrollBy({top:modell.getBoundingClientRect().top-Math.max(0,kopf)-12,behavior:"instant"});
  },[]);
  const zeitstand=useRef(0);
  const fertig = props.onProbe;
  const meldeAblauf = useCallback((p:number)=>{
    if (p>=1 && zeitstand.current<1) fertig?.();
    zeitstand.current=p;setFortschritt(p);
  },[fertig]);
  useEffect(()=>{if(!props.testSignal)return;let aktiv=true;queueMicrotask(()=>{if(aktiv){meldeAblauf(0);setPosition(null);setPausiert(false);zeigeModell();}});return()=>{aktiv=false;};},[props.testSignal,meldeAblauf,zeigeModell]);
  const nummer=props.testSignal+wiederholung;
  const planId=props.variante.art==="baustelle" ? JSON.stringify(props.antwort.platzierung)
    : props.verbund ? JSON.stringify(Object.entries(props.antwort.werte).filter(([id])=>id!=="begruendung")) : "";
  const [basis,setBasis]=useState({planId,veraltet:-1});
  if(basis.planId!==planId) {
    // Nach baulichen Änderungen gilt die vorherige Probe nicht mehr.
    setBasis({planId,veraltet:nummer});
    setPosition(null);
    setFortschritt(0);
    setPausiert(false);
  }
  const laufSignal=basis.veraltet===nummer?0:nummer;
  const [auftrag,setAuftrag]=useState<{lauf:number;zuerst:Vorrang;freigegeben:boolean}|null>(null);
  const anweisung=auftrag?.lauf===laufSignal ? auftrag : null;
  const einweisen=!!anweisung && !anweisung.freigegeben;
  const wartet=einweisen && fortschritt>=.5;
  const anriss = useRinnenmass(props);
  const laufProps = {...props, rinnenband:anriss?.band, testSignal:laufSignal, pausiert:pausiert||wartet, tempo, position, onAblauf:meldeAblauf,
    vorrang:anweisung?.zuerst, einweisen};
  useEffect(()=>{
    if(status!=="ersatz"||!laufSignal||pausiert||wartet)return;
    let frame=0,last=0,aktiv=true;
    const tick=(now:number)=>{
      if(!aktiv)return;
      if(!document.hidden){
        if(last){
          const t=spielAblaufZeit(zeitstand.current,(now-last)/1000,false,tempo,props.variante.art==="praxis"?props.variante.dauer:7);
          meldeAblauf(einweisen?Math.min(.5,t):t);
        }
        last=now;
      }else last=0;
      if(zeitstand.current<1)frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);return()=>{aktiv=false;cancelAnimationFrame(frame);};
  },[status,laufSignal,pausiert,tempo,props.variante,meldeAblauf,einweisen,wartet]);
  function starten(zuerst?:Vorrang) {
    if(!props.bewertung&&props.onVorschau?.()===false)return;
    setAuftrag(zuerst?{lauf:nummer+1,zuerst,freigegeben:false}:null);
    setPosition(null);meldeAblauf(0);setPausiert(false);setWiederholung(n=>n+1);zeigeModell();
  }
  function einzelSchritt(delta:number){
    if(!props.bewertung&&props.onVorschau?.()===false)return;
    if(laufSignal===0)setWiederholung(n=>n+1);
    const ziel=Math.max(0,Math.min(1,(Math.floor(fortschritt*4)+delta)/4));setPausiert(true);setPosition(ziel);meldeAblauf(ziel);zeigeModell();
  }
  const geometrie = spielGeometrie(props.variante, props.antwort);
  const rinne = props.variante.art === "praxis" && props.variante.modell === "lf07" ? props.variante : null;
  const plan = rinne && schulplan(rinne);
  const prueflauf = plan && rinne?.station === 7;
  const profil = props.antwort.werte;
  const verbund=props.verbund && props.variante.art==="praxis" ? props.variante:null;
  const schar=props.schar;
  const bedarf=schar && dehnung(schar);
  const fassade=props.fassade;
  const luft=fassade && luftprobe(fassade);
  const daemmstatus = props.daemmplan && daemmprobe(props.daemmplan.matten, props.daemmplan.band);
  const uWert = modellU(Number(profil.daemmstaerke?.replace(",", ".")));
  const montageHinweis = profil.profil==="1" || profil.profil==="3" ? "Das Profil bleibt auf dem Bock. Vergleiche Form und Länge mit den Haltern."
    : Number(profil.winkel?.replace(",", ".")) !== 0 || !profil.winkel?.trim()
    ? "Profil mit ← und → am Griff oder mit dem Regler drehen. Beim Drehen löst du die Montage."
    : profil.einlegen === "12" ? "Rinne gesichert · Sitz der Verschlüsse prüfen"
    : profil.einlegen === "1" ? "Rinne eingelegt · Verschluss noch offen"
    : profil.einlegen === "2" || profil.einlegen === "21" ? "Verschluss greift nicht · Reihenfolge prüfen"
    : "Griff vom Bock zur Traufe ziehen oder antippen";
  const anleitung = plan && rinne ? [
    "Messrichtung wählen · Band am Griff ziehen · Maße selbst eintragen", "Zufluss und Leistung vergleichen",
    "Halter wählen und verschieben", "↕ Rinnenende ausrichten", montageHinweis,
    anriss?.band ? "Maßband vom rechten Ende ausziehen und Achse anzeichnen" : (props.werkstueck?.montage?.schnitt ?? 3) < 3 ? "Öffnung unter „Meine Lösung“ ausschneiden und entgraten" : props.werkstueck?.montage ? "Achse einstellen · Stutzen am Griff zur Markierung ziehen oder antippen" : "↔ Stutzen unter die Öffnung schieben",
    props.werkstueck?.montage ? "Teile am Griff montieren · Versatz von der Seite prüfen" : "↕ Rohr auf den blauen Ring ausrichten", "Wasserweg verfolgen",
  ][rinne.station] : null;
  const diagnose = rinne && geometrie.darstellbar && laufSignal > 0 && fortschritt >= 0.99
    ? rinnenWasserweg(props.werkstueck ?? rinnenSituation(rinne, props.antwort)).fehler
    : null;
  const holz=props.variante.art==="praxis" && props.variante.modell==="lf05" ? props.variante:null;
  const marke=holz ? anrissMm(profil.anriss,brettlaenge(holz)):null;
  const teile=holz ? schnitt(brettlaenge(holz),Number(profil.schnittmass),Number(profil.schnittseite)):null;
  const holzSoll=holz?.felder.find(f=>f.id==="schnittmass")?.zielVon;
  const beton=props.variante.art==="praxis" && props.variante.modell==="lf04" ? props.variante.station:null;
  const verdichtung=Number(profil.verdichtet??0);
  const mauer=props.variante.art==="praxis" && props.variante.modell==="lf03" ? props.variante.station:null;
  const dach=props.variante.art==="praxis" && props.variante.modell==="lf02" && props.variante.station===1;
  const ziegel=dach ? Number(profil.ziegel??0) : 0;
  const offen=ziegelprobe(ziegel).flatMap(w=>w.luecke===undefined ? [] : [w.luecke+1]);
  const verkehr=props.variante.art==="baustelle" ? spielVerkehr(props.variante,props.antwort) : null;
  const fahrt=verkehr && verkehrsstand(verkehr,props.reduziert ? Math.floor(fortschritt*8)/8 : fortschritt,anweisung?.zuerst);
  const zahlText=(value:number)=>new Intl.NumberFormat("de-DE",{maximumFractionDigits:2}).format(value);
  useEffect(() => {
    const task = requestAnimationFrame(() => {
      const probe = document.createElement("canvas");
      try {
        const gl = probe.getContext("webgl2") ?? probe.getContext("webgl");
        if (gl) { gl.getExtension("WEBGL_lose_context")?.loseContext();setStatus("3d"); }
        else setStatus("ersatz");
      } catch { setStatus("ersatz"); }
    });
    return () => cancelAnimationFrame(task);
  }, []);
  const ersatz = <ErsatzBuehne {...props} fahrt={fahrt} />;
  const aendern = (ansicht: SpielKamera) => { setKamera(ansicht);setKameraSignal(s=>s+1); };
  const rueckmeldung=props.bewertung && <div className={styles.verdict} style={schar || verbund ? {position:"static",padding:"8px 12px"} : undefined} data-richtig={props.bewertung.richtig}><strong>{props.bewertung.richtig ? "✓ Funktion geprüft" : "↻ Finde die Ursache"}</strong><span>{props.bewertung.erreicht}/{props.bewertung.moeglich} Kriterien · {props.bewertung.richtig ? "Auftrag gelöst" : "Du kannst direkt verbessern"}</span></div>;
  return <figure data-labels={beschriftungen} data-interacting={interaktion} data-werkbank={props.variante.art==="werkbank"} data-praxis={props.variante.art==="praxis"} className={styles.stage} aria-label={`${namen[props.variante.art]} · interaktive Lernspielbühne`}>
    <div className={styles.stageHead}><div><span className={styles.liveDot} /><strong>{namen[props.variante.art]}</strong><span className={styles.sceneTag}>{status === "ersatz" ? "Draufsicht" : "3D · interaktiv"}</span></div>
      {status === "3d" && <div className={styles.cameraButtons} aria-label="Kamera"><button type="button" onClick={()=>aendern("perspektive")} aria-pressed={kamera==="perspektive"} title="Baustelle aus der Perspektive">◈ <span>Perspektive</span></button><button type="button" onClick={()=>aendern("plan")} aria-pressed={kamera==="plan"} title="Baustelle von oben">▦ <span>Von oben</span></button>{rinne && <button type="button" onClick={()=>aendern("traufseite")} aria-pressed={kamera==="traufseite"} title="Von der Traufe" aria-label="Von der Traufe">▤ <span>Traufe</span></button>}
        {holz?.station===2 && <button type="button" aria-label="Auflager von vorne" aria-pressed={kamera==="traufseite"} onClick={()=>aendern("traufseite")}>▤ <span>Vorne</span></button>}
        {beton===0 && <button type="button" aria-label="Betonschnitt von vorne" aria-pressed={kamera==="traufseite"} onClick={()=>aendern("traufseite")}>▤ <span>Schnitt</span></button>}
        {(mauer===0||mauer===2||(props.variante.art==="praxis" && props.variante.modell==="lf06" && props.variante.station<2)) && <button type="button" aria-label="Wand von vorne" aria-pressed={kamera==="traufseite"} onClick={()=>aendern("traufseite")}>▤ <span>Vorne</span></button>}
        <button type="button" onClick={()=>aendern("perspektive")} title="Kamera zurücksetzen" aria-label="Kamera zurücksetzen">↺</button></div>}
    </div>
    {status==="3d" && <div className={styles.blicke} role="group" aria-label="Ansicht anpassen">
      {([["seite","Seite"],["nah","Detail"],["zurueck","Zurück zur Ansicht"],["links","↶"],["rechts","↷"],["naeher","+"],["weiter","−"]] as const).map(([b,text])=>
        <button type="button" key={b} aria-label={({links:"Nach links drehen",rechts:"Nach rechts drehen",naeher:"Näher heran",weiter:"Herauszoomen"} as Record<string,string>)[b] ?? text} onClick={()=>aendern(b)}>{text}</button>)}
    </div>}
    {(schar || verbund) && rueckmeldung}
    <div data-fahrt={!!verkehr && laufSignal>0 && !beschriftungen} data-lauf={laufSignal > 0 && fortschritt < 1} data-plan={kamera === "plan"} ref={modellRef} className={styles.viewport}>
      {status === "pruefen" ? <div className={styles.loading}>Die Baustelle wird vorbereitet …</div> : status === "ersatz" ? ersatz : <BuehnenGrenze key={props.variante.id} ersatz={ersatz} onFehler={()=>setStatus("ersatz")}><Canvas {...laufProps} kamera={kamera} kameraSignal={kameraSignal} onInteraktion={meldeInteraktion} onFehler={()=>setStatus("ersatz")} /></BuehnenGrenze>}
      {!schar && !verbund && rueckmeldung}
      {geometrie.hinweis && <p className={styles.modelNotice} role="status">{geometrie.hinweis}</p>}
      {status === "3d" && props.variante.art === "winkel" && geometrie.darstellbar && <div className={styles.sceneReadout} aria-live="polite"><strong>C ({zahlText(geometrie.x)} | {zahlText(geometrie.y)}) m</strong><span>AC {zahlText(Math.hypot(geometrie.x,geometrie.y))} m</span><span>BC {zahlText(Math.hypot(geometrie.x-props.variante.basisM,geometrie.y))} m</span></div>}

    </div>
    {anriss?.werkzeug}
      {status === "3d" && <div className={styles.bedienhinweis}><span>{anleitung ? anleitung : rinne?.station === 1 ? "↔ Stutzen verschieben · ↕ Rohrlänge ändern" : rinne?.station === 0 ? "↕ Rinnenende ausrichten" : rinne?.felder.some(f => f.id === "montage") ? "Teile am Materialplatz antippen" : props.variante.art === "praxis" ? "Am Bauteil arbeiten · Werkzeuge darunter nutzen" : props.variante.art === "werkbank" ? "Teil wählen → Funktionsplatz antippen" : props.variante.art === "baustelle" ? "Bauteil wählen → nummerierten Platz antippen" : props.variante.art === "sicherheit" ? "Baustelle erkunden · Bereiche antippen" : props.variante.art === "winkel" ? "Punkt C auf der Messfläche setzen" : props.variante.art === "kran" ? "Radius einstellen · Traglast prüfen" : "Deine Maße werden zum 3D-Modell"}</span><small>Ziehen: drehen · 2 Finger: zoomen</small></div>}
    {status==="3d"&&<label className={styles.labelToggle}><input type="checkbox" checked={beschriftungen} onChange={e=>setBeschriftungen(e.target.checked)}/> {verbund ? "Zeichen und Farben erklären" : verkehr ? "Markierungen auch beim Einweisen anzeigen" : "Erklärschilder im Modell anzeigen"} <small>{verbund ? (beschriftungen ? legende(verbund) : "Griffe lassen sich auch mit den Pfeiltasten bewegen.") : verkehr ? "Zum Umsetzen kannst du jederzeit die Flächen unter „Meine Lösung“ verwenden." : "Beim Drehen und Zoomen ausgeblendet. Feldnummern stehen zusätzlich an den Werkzeugen."}</small></label>}
    <div className={styles.playback} aria-label="Funktionstest steuern">
      <p role="status">{wartet ? "Einweisen · zweite Freigabe steht aus" : pausiert ? "Pause · dein Ablauf bleibt an dieser Stelle" : props.variante.art==="praxis" ? props.variante.schritte[Math.min(3,Math.floor(fortschritt*4))].titel : spielAblaufPhase(fortschritt)}</p>
      {props.variante.art==="praxis" && props.variante.modell==="lf06" && props.variante.station===2 &&
        <p className={styles.verkehr} role="status">Putzdicke {profil.dicke} mm · Der Schnitt ist überhöht. Verschiebe die grüne Messbacke. Die schwarzen Teilstriche stehen für je 1 mm.</p>}
      {"haftprobe" in profil && <p className={styles.verkehr} role="status">
        {Number(profil.putz).toString(2).replaceAll("0", "").length} von 12 Feldern · {profil.haftprobe==="1" ?
          profil.haftgrund==="15" ? "Alle vier Eckstellen halten im Modell." : "Schicht löst sich in Feld "+feldnummern(15 ^ Number(profil.haftgrund)).join(", ")+"." :
          profil.putz==="4095" ? "Fläche geschlossen. Prüfe unten die Haftung." : "Ziehe das Plus über die Wand. Antippen wechselt zum Abnehmen."}
      </p>}
      {verbund && <div role="status" className={styles.verkehr}>{prueftext(werkteil(verbund,props.antwort),laufSignal>0)}</div>}
      {schar && bedarf && props.variante.art==="praxis" && <div role="status" className={styles.verkehr}>
        <strong>Aufkantung {massText(schar.winkel)}°</strong>
        {props.variante.station===0 ? " · Am Griff nach oben ziehen oder Pfeiltasten verwenden." :
          schar.fest===0 ? " · Wähle eine ganze Haftnummer von 1 bis 5." : <>
            <span> · Festhaft {schar.fest}</span>
            {schar.winkel!==90 && <strong> · Die Hafte liegen noch hinter der Kante. Prüfe die Aufkantung in Auftrag 1.</strong>}
            <br/>Links {massText(bedarf.links/1000)} m · rechts {massText(bedarf.rechts/1000)} m
            {props.variante.station===1 ? " · Orange hält fest, Grün lässt die Schar gleiten." : <>
              <br/>Dehnbedarf links {massText(bedarf.dl)} mm · rechts {massText(bedarf.dr)} mm
              <br/>Je Ende {massText(schar.weg)} mm frei · {bedarf.klemmtLinks && bedarf.klemmtRechts ?
              "Beide Anschläge zu nah" : bedarf.klemmtLinks ? "Links zu wenig Platz" :
              bedarf.klemmtRechts ? "Rechts zu wenig Platz" : "Beide Enden haben Platz"}
              <br/>Die gelben Striche markieren den kalten Zustand. Bewegung stark vergrößert.
            </>}
          </>}
      </div>}
      {fassade && luft && props.variante.art==="praxis" && <div role="status" className={styles.verkehr}>
        <strong>{luft.fehlt.length ? "Konsole fehlt · "+luft.fehlt.join(", ") : "Alle vier Konsolen montiert"}</strong>
        {props.variante.station>0 && <>
          <br/>{luft.gueltig ? "Spalt "+fassade.spalt+" mm" : "Spaltmaß zwischen 0 und 60 mm eingeben"} · {fassade.kanal ? "Reststück entfernt" : "Reststück im Weg"}
          <br/>{props.variante.station===1 ? "Am Pfeil ziehen oder Pfeiltasten verwenden. Die Nummern zeigen die Konsolen aus Auftrag 1." :
            luft.durchgang ? "Luftweg durchgehend" : "Luftweg unterbrochen"}
          {props.variante.station===2 && <>
            <br/>Eintritt {fassade.unten?"offen":"zu"} · Austritt {fassade.oben?"offen":"zu"}
            {(!luft.masshaltig || !fassade.kanal) && <span> · Maß und Hindernis in Auftrag 2 prüfen.</span>}
          </>}
        </>}
      </div>}
      {props.anschluss && props.variante.art==="praxis" && <div role="status" className={styles.verkehr}>
        <strong>{props.anschluss.grund===15 ? "Grund vorbereitet" :
          "Grund offen · Stelle "+nummern(15 ^ props.anschluss.grund).join(", ")}</strong>
        {props.variante.station>0 && <>
          <br/>Vliesbreite {props.anschluss.vlies} % · {props.anschluss.harz===63 ? "Alle sechs Felder gerollt" :
          "Trocken · Feld "+nummern(63 ^ props.anschluss.harz).join(", ")}
          <br/>{props.variante.station===1 ? "Griff über Wand und Boden ziehen. Antippen rollt das nächste Feld." :
          props.anschluss.harz!==63 || props.anschluss.vlies!==100 ? "Breite und Sättigung in Auftrag 2 korrigieren." :
          "Blasen an der Ecke antippen. Prüfe danach die Decklage."}
        </>}
      </div>}
      {props.schieferplan && props.variante.art==="praxis" && <div role="status" className={styles.verkehr}>
        <strong>{props.schieferplan.richtung===1 ? "Deckrichtung rechts" : props.schieferplan.richtung===-1 ? "Deckrichtung links" : "Wähle die Deckrichtung in Auftrag 1."}</strong>
        {props.variante.station>0 && <span> · Gebinde {props.schieferplan.winkel}° zur Bezugslinie</span>}
        {props.variante.station===0 ? <><br/>Der Pfeil gibt die Reihenfolge der Steine an. Blau zeigt den Wasserlauf im Modell.</> :
          props.variante.station===1 ? <><br/>Die helle Linie entspricht den 4° im Plan. Ziehe den gelben Arm zur gewünschten Steigung.</> :
          <><br/>Markierung · x {profil.nagelx} von links · y {profil.nagely} von unten. Der obere Bereich wird beim Test überdeckt.</>}
      </div>}
      {daemmstatus && props.variante.art==="praxis" && <div role="status" className={styles.verkehr}>
        {props.variante.station===0 ? <strong>Matten am Plus ins Gefach ziehen · {6-daemmstatus.luecken.length} von 6 eingesetzt</strong>
          : props.variante.station===1 ? <strong>Klebeband längs der Fuge ziehen · {12-daemmstatus.lecks.length} von 12 Abschnitten geschlossen</strong>
          : <strong>{uWert===null ? "Prüfe die Dämmstärke." : "U-Wert der ungestörten Schicht · "+uWert.toFixed(3).replace(".",",")+" W/(m²·K)"}</strong>}
        <br/>{daemmstatus.luecken.length ? "Dämmstoff fehlt in Feld "+daemmstatus.luecken.join(", ")+".":"Alle Dämmfelder sind gefüllt."}
        {props.variante.station>0 && <><br/>{daemmstatus.lecks.length ? "Offene Fugenabschnitte · "+daemmstatus.lecks.join(", ") : "Alle vier Fugen sind im Modell geschlossen."}</>}
        {props.variante.station===2 && <><br/>Die Folie ist zur Ansicht abgerückt. Orange zeigt fehlenden Dämmstoff, Blau offene Luftwege.
          {daemmstatus.offen.length>0 && <span> Prüfe Fuge {daemmstatus.offen.join(", ")} in Auftrag 2.</span>}
          {daemmstatus.luecken.length>0 && <span> Ergänze die Matten in Auftrag 1.</span>}</>}
      </div>}
      {holz?.station===0 && holz.felder[0]?.max!==85 && <p className={styles.verkehr} role="status">
        Brett {brettlaenge(holz)/10} cm · {marke===null ? "Prüfe deine Eingabe am Winkel." : "Anriss "+zahlText(marke/10)+" cm ab linker Kante · rechts bleiben vor dem Schnitt "+zahlText((brettlaenge(holz)-marke)/10)+" cm."}
      </p>}
      {holz?.station===1 && "schnittmass" in profil && <p className={styles.verkehr} role="status">
        {!Number(profil.schnittmass)?"Übernimm zuerst den Anriss aus Auftrag 1." :
          !teile?"Wähle die Seite für die Schnittfuge." :
          profil.saege==="100" ? <strong>Nutzstück {teile.links} mm · Schnittfuge {FUGE_MM} mm · Rest {teile.rest} mm</strong> :
          profil.gespannt!=="1"?"Spanne das Brett vor dem nächsten Hub." :
          "Ziehe den Sägegriff nach unten oder tippe ihn an. Hübe "+Number(profil.saege)/25+" von 4."}
        {teile && profil.saege==="100" && holzSoll!==undefined && <>
          <br/>{teile.links===holzSoll ? "Das Nutzstück hat die geplante Länge." :
            "Das Nutzstück ist "+Math.abs(teile.links-holzSoll)+" mm zu "+(teile.links<holzSoll?"kurz.":"lang.")}
          {Number(profil.schnittmass)!==holzSoll && " Prüfe den übernommenen Anriss."}
          {profil.schnittseite==="1" && " Die Fuge liegt auf der Seite des Nutzstücks."}
        </>}
        {Number(profil.saege)>0 && " Für einen Seitenwechsel ein neues Brett wählen."}
      </p>}
      {holz?.station===2 && <p className={styles.verkehr} role="status">
        Freier Abstand zur nassen Oberfläche · {profil.abstand} mm. Vergleiche beide Höhen in der Vorderansicht. Die Höhe ist vergrößert.
      </p>}
      {beton===0 && <p className={styles.verkehr} role="status">Ziehe den Griff an der Bewehrung nach oben. Der gelbe Strich im Schnitt misst von der Schalung bis zur Unterkante des unteren Stabs. Eingestellt sind {profil.deckung || "10"} mm. Die Höhe ist vergrößert.</p>}
      {beton===1 && <p className={styles.verkehr} role="status">Wähle die nummerierten Stellen für die Rüttelnadel. Beim Test fährt sie die Auswahl in Zahlenfolge an.
        {laufSignal>0 && fortschritt>=.99 && (verdichtung===15?" Alle vier Stellen wurden angefahren.":" Luft bleibt im Modell an folgenden Stellen sichtbar – "+[1,2,3,4].filter(i=>!(verdichtung&(1<<(i-1)))).join(", ")+".")}</p>}
      {beton===2 && <p className={styles.verkehr} role="status">Schutzfolie {profil.folie==="1"?"aufgelegt":"auf der Rolle"} · Feuchthaltung {profil.feuchte==="1"?"vorgesehen":"fehlt"}. Die dunklere Oberfläche kennzeichnet die geplante Feuchthaltung im Schulfall.</p>}
      {mauer===0 && <p className={styles.verkehr}>Ziehe die zweite und vierte Schicht am Griff. Die Randstücke passen sich an. Prüfe, ob die Stoßfugen übereinanderliegen.</p>}
      {mauer===1 && <p className={styles.verkehr} role="status">
        {Number(profil.moertel??0).toString(2).replaceAll("0","").length} von 9 Feldern bedeckt · Ziehe vom Plus über die Fläche. Antippen wechselt zwischen Auftragen (+) und Abziehen (−). Einzelfelder kannst du direkt schalten.
        {laufSignal>0 && fortschritt>=.5 && (profil.moertel==="511" ?
          " Die Probeschicht kann im Modell aufliegen." : " Die Probeschicht bleibt angehoben. Prüfe die orange markierten Lücken.")}
      </p>}
      {mauer===2 && <p className={styles.verkehr}>Ziehe am oberen Griff. Vergleiche die beiden türkisen Abstände zur ruhenden Lotschnur in der Vorderansicht.</p>}
      {dach && <p className={styles.verkehr} role="status">
        {12-ziegel.toString(2).replaceAll("0","").length} Ziegel übrig · Die vier Wasserwege verlaufen vom First zur Traufe.
        {laufSignal>0 && fortschritt>=.99 && (offen.length ?
          " Erste offene Felder je betroffener Spalte von links nach rechts · "+offen.join(", ")+". Hier trifft das Wasser auf die Unterlage." :
          " Alle vier Bahnen erreichen die Traufe. Sitz und Überdeckung in der Praxis gesondert prüfen.")}
      </p>}
      {diagnose && (!prueflauf || props.bewertung || status==="ersatz") && <p role="status">Regenprobe · {diagnose}</p>}
      {prueflauf && <small>Die Regenprobe gehört zum Auftrag und zählt hier nicht als Hilfe.</small>}
      {verkehr && fahrt && <section className={styles.einweisen} aria-label="Baustellenverkehr einweisen">
        {verkehr.konflikt && <p role="status">Platz {verkehr.konflikt} ist doppelt eingeplant. Die zweite Einrichtung wartet am Start.</p>}
        <strong>Wer darf zuerst los?</strong>
        <p>Der Lieferwagen soll vor dem Fußweg an der gelben Linie halten. Prüfe an der Kreuzung, wann du den zweiten Weg freigeben kannst.</p>
        <div>
          <button type="button" disabled={!!laufSignal && fortschritt<1} onClick={()=>starten("lieferung")}>Lieferwagen zuerst</button>
          <button type="button" disabled={!!laufSignal && fortschritt<1} onClick={()=>starten("person")}>Person zuerst</button>
        </div>
        {!!laufSignal && <p className={styles.verkehr} role="status">
          {fahrt.wagen===0 ? "Lieferwagen wartet" : fahrt.wagen<1 ? "Lieferwagen fährt" :
            verkehr.fahrspurFrei ? "Lieferwagen steht an der Haltelinie" : "Lieferwagen stoppt vor dem Hindernis"}
          <br/>
          {fahrt.person===0 ? "Person wartet" : fahrt.person<1 ? "Person geht" :
            verkehr.personenwegFrei ? "Person hat den Weg zurückgelegt" : "Person stoppt vor dem Hindernis"}
        </p>}
        {wartet && anweisung && <button className={styles.freigabe} type="button"
          onClick={()=>{setAuftrag({...anweisung,freigegeben:true});setPausiert(false);zeigeModell();}}>
          {anweisung.zuerst==="person"?"Lieferwagen freigeben":"Person freigeben"}
        </button>}
      </section>}
      <progress max={1} value={fortschritt} aria-label="Fortschritt des sichtbaren Funktionstests"/>
      <div><button type="button" onClick={()=>starten()}>▶ {verkehr?"Automatischer Durchlauf":status==="ersatz"?"Erklärungsschritte ansehen":fortschritt>0 ? "Test wiederholen" : prueflauf ? "Regenprobe starten" : verbund ? probeName(verbund) : schar && props.variante.art==="praxis" && props.variante.station===2 ? "Wärmeprobe starten" : "Ausprobieren"}</button><button type="button" disabled={!laufSignal||fortschritt>=1||wartet} onClick={()=>{setPosition(null);if(pausiert)zeigeModell();setPausiert(p=>!p);}}>{pausiert ? "▶ Weiter" : "Ⅱ Pause"}</button><label>Tempo<select aria-label="Ablauftempo" value={tempo} onChange={e=>setTempo(Number(e.target.value))}><option value={.5}>Langsam</option><option value={1}>Normal</option><option value={1.5}>Schneller</option></select></label></div>
      {props.variante.art==="praxis"&&<><div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:10}}><button type="button" onClick={()=>einzelSchritt(-1)}>← Schritt zurück</button><button type="button" onClick={()=>einzelSchritt(1)}>Einzelschritt →</button></div><p style={{marginTop:8,fontWeight:400}}>{props.variante.schritte[Math.min(3,Math.floor(fortschritt*4))].erklaerung}</p>{props.reduziert&&<small>Bewegung reduziert: ruhige Einzelbilder im zeitlichen Ablauf. Der Ablauf wird vollständig gezeigt.</small>}</>}
      {!props.bewertung && !prueflauf && <small>Teste deine Anordnung schon vor der Abgabe. Das gilt als genutzte Hilfe und vergibt keine Punkte.</small>}
      {status==="ersatz"&&props.bewertung&&<button type="button" onClick={()=>einzelSchritt(1)}>Nächsten Kontrollschritt anzeigen</button>}
    </div>
    <figcaption className={styles.caption}><span>Übungsmodell · {props.variante.art === "praxis" ? "Eigenes Schulmodell · Maße teils zur Sichtbarkeit überhöht" : props.variante.art === "werkbank" ? "Funktionsplätze · Bauteile schematisch" : props.variante.art === "winkel" ? "Messraster 0,25 m" : "Maße in Metern"}</span><span>Deine Eingaben verändern die Szene.</span></figcaption>
  </figure>;
}

export default SpielBuehne;
