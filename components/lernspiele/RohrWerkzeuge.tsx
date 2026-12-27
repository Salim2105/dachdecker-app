"use client";
import { useState } from "react";
import { bauzustand, schwenkFrei, wandmass, RING } from "@/lib/lf07Montage";
import type { RinnenSituation } from "@/lib/lernspieleRinne";
import styles from "./RohrBedienung.module.css";

type Werkzeug = { aufbau: RinnenSituation; setzen: (n:number)=>void };
const zahl = (n: number) => n.toLocaleString("de-DE", {maximumFractionDigits:1});

export function Zuschnitt({aufbau,setzen}: Werkzeug) {
  const m = aufbau.montage!;
  const schritt = m.schnitt ?? 0;
  const bereit = bauzustand(aufbau).traeger && !m.achseOffen;
  return <div className={styles.werkzeug}>
    <svg viewBox="0 0 280 90" role="img" aria-label="Detail des Rinnenbodens am Anriss">
      <rect width="280" height="90" rx="8" fill="#163445"/>
      <path d="M8 11H272V79H8Z" fill="#8eb8c1" />
      <path d="M8 15H272M8 75H272" stroke="#c6e2e8" strokeWidth="3" />
      {bereit && <>
        <path d="M140 5V85M40 45H240" stroke="#183444" strokeDasharray="6 3"/>
        <circle cx="140" cy="45" r="26" fill="none" stroke="#173c4b" strokeWidth="2" strokeDasharray="3 2"/>
        {schritt>0 && <circle cx="140" cy="45" r={schritt===1?6:26} fill="#102c3b"
          stroke={schritt===2?"#ffaf62":"#d6f9ff"} strokeWidth="3" strokeDasharray={schritt===2?"4 1":undefined}/>}
      </>}
    </svg>
    <p role="status">{!bereit ? "Sichere die Rinne und zeichne die Achse an." :
      ["Kontur am Anriss. Prüfe vor dem Schnitt den Abstand vom Rand.", "Startöffnung hergestellt. Bleibe beim Ausschneiden auf der Kontur.",
      "Die orange Kante hat noch einen Grat.", "Öffnung entgratet. Prüfe den Sitz des Stutzens."][schritt]}</p>
    {schritt<3 && <button type="button" disabled={!bereit} onClick={()=>setzen(schritt+1)}>
      <span aria-hidden="true">{schritt+1}</span>{["Startöffnung herstellen","Kontur ausschneiden","Kante entgraten"][schritt]}
    </button>}
    {schritt>0 && <button type="button" onClick={()=>setzen(0)}>Neues Übungsprofil einlegen</button>}
  </div>;
}

export function Bogenlehre({aufbau,feld,setzen}: Werkzeug & {feld:"schwenk"|"ausladung"}) {
  const m = aufbau.montage!;
  const winkel = m.schwenk!, tiefe = m.ausladung!;
  const oben = feld==="schwenk";
  const wert = oben ? winkel : tiefe;
  const [block, stop] = useState<string>();
  const basis = winkel+"/"+tiefe;
  const {x,achse,frei} = wandmass(winkel,tiefe);
  const a = 140 + x*1.65, b = 15 + achse*1.65;
  const orientierung = oben ? "Schwenkwinkel" : "Montagetiefe";
  function bewege(n: number) {
    if (!schwenkFrei(winkel, oben?n:winkel, oben?tiefe:n)) {
      stop(basis);
      return;
    }
    stop(undefined);
    setzen(n);
  }
  return <div className={styles.werkzeug}>
    <svg viewBox="0 0 280 216" role="img" aria-label={oben?"Draufsicht auf den Bogenweg":"Seitenansicht von Wand, Schelle und Anschluss"}>
      <rect width="280" height="216" rx="10" fill="#112f42"/>
      <g fill="#e1ceb3">
        {oben ? <rect width="280" height="15" rx="4"/> : <rect width="15" height="216" rx="4"/>}
      </g>
      {oben ? <>
        <path d="M140 16V165" stroke="#dbf2ff" strokeDasharray="3 4"/>
        <path d={`M140 130.5L${a} ${b}`} stroke="#92ced6" strokeWidth="14" strokeLinecap="round"/>
        <circle cx="140" cy="130.5" r="10" fill="#ffb365" stroke="#fff3c8" strokeWidth="2"/>
        <circle cx={a} cy={b} r="21.12" stroke="#97c9d6" fill="#122f40" strokeWidth="4"/>
        <circle cx="140" cy="61.2" r="14" stroke="#5af1bb" fill="none" strokeWidth="3" strokeDasharray="5 3"/>
      </> : <>
        <path d={`M130.5 16V30Q130.5 40 ${(b+130.5)/2} 57T${b} 80V173`} stroke="#92ced6" fill="none" strokeWidth="15" />
        <path d="M61.2 176V212" stroke="#5af1bb" strokeWidth="20" />
        <rect x={b-RING*1.65} y="93" width={2*RING*1.65} height="11" fill="#e5a464"/>
        <path d={`M15 98H${b-RING*1.65}M15 136H${b}M${b} 116V151`} stroke="white" strokeDasharray="3 2"/>
        <path d="M61.2 10V176" stroke="#5af1bb" strokeDasharray="5 3"/>
      </>}
      <g fill="#fff" fontSize="12" fontWeight="600">
        <text x="175" y={oben?196:25}>{oben?"Draufsicht":"Seitenansicht"}</text>
        {!oben && <><text x="175" y="103">Ring · {zahl(frei)}</text><text x="175" y="140">Achse · {zahl(achse)}</text></>}
      </g>
    </svg>
    <label>{orientierung} · <strong>{wert}{oben?"°":" ME"}</strong>
      <input style={{display:"block",width:"100%",height:44,accentColor:"#108879"}} aria-label={orientierung}
        type="range" min={oben?-120:25} max={oben?120:65} value={wert} step={1} onChange={e=>bewege(e.target.valueAsNumber)}/>
    </label>
    <p role="status">{block===basis ? "Stopp an der Wand. Der Schellenring braucht mehr Platz. Verringere zuerst die Montagetiefe." :
      oben ? "Seitlicher Versatz " + zahl(Math.abs(x)) + " ME" + (x ? x>0?" nach rechts":" nach links":"") :
      "Wandabstand zur Rohrachse " + zahl(achse) + " ME · freier Platz bis zum Schellenring " + zahl(frei) + " ME"}</p>
    <small>{oben?"Orange zeigt den Stutzen, Grün den festen Anschluss. Richte das Bogenpaar mit den beiden Reglern aus.":"Prüfe den Abstand zur Achse und zum äußeren Ring getrennt. ME sind Modelleinheiten. Auf der Baustelle gelten die Systemmaße."}</small>
  </div>;
}
