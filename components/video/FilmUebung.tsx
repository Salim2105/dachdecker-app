"use client";
import { useState } from "react";
import { AktivitaetsKarte } from "@/components/AktivitaetsKarte";
import { LernLink } from "@/components/LernLink";
import { bewerteAktivitaet, starteAktivitaet } from "@/lib/aktivitaeten";
import type { FilmLernweg } from "@/lib/filmLernweg";
import { appStorage, flushStorage } from "@/lib/lernSpeicher";
import { type Lernvideo, videoZeit } from "@/lib/lernvideo";
import styles from "./LernvideoKurs.module.css";

type Eintrag = {
  stelle?:number;
  urteil?:"passt"|"pruefen";
  ergebnis?:"richtig"|"ueben";
};

function lese(key:string, dauer:number):Eintrag {
  try {
    const {stelle, urteil, ergebnis} = JSON.parse(appStorage.getItem(key) ?? "{}");
    return {
      stelle: Number.isFinite(stelle) && stelle>=0 && stelle<=dauer ? stelle : undefined,
      urteil: urteil==="passt" || urteil==="pruefen" ? urteil : undefined,
      ergebnis: ergebnis==="richtig" || ergebnis==="ueben" ? ergebnis : undefined,
    };
  } catch { return {}; }
}

export function FilmUebung({weg, video, einheit, player}: {
  weg:FilmLernweg; video:Lernvideo; einheit:string; player:()=>HTMLVideoElement|null;
}) {
  const a = weg.aktivitaet;
  const key = `lernvideo-praxis-${video.lernfeldId}-${video.id}-${einheit}-v${a.version}`;
  const [stand, merke] = useState(()=>lese(key,video.dauer));
  const [fehler, melde] = useState(false);
  const [offen, zeige] = useState(false);
  const [antwort, setze] = useState(()=>starteAktivitaet(a));
  const [geprueft, pruefe] = useState(false);
  async function sichern(teil:Eintrag) {
    const neu = {...stand,...teil};
    merke(neu);
    try {
      appStorage.setItem(key,JSON.stringify(neu));
      await flushStorage();
      melde(false);
    } catch { melde(true); }
  }
  function springen() {
    const film=player();
    if (!film || stand.stelle===undefined) return;
    film.pause();
    film.currentTime=stand.stelle;
    film.focus();
  }
  return <section className={styles.training} aria-label="Film und Übung">
    <strong>{weg.lernziel}</strong>
    <p>{weg.beobachtung}</p>
    <div className={styles.aktionen}>
      <button type="button" className={styles.knopf} aria-expanded={offen} onClick={()=>{
        if (!offen) player()?.pause();
        zeige(!offen);
      }}>{offen?"Übung einklappen":"Film anhalten und üben"}</button>
      <button type="button" className={styles.knopf} onClick={()=>{
        const film=player();
        if (film) void sichern({stelle:Math.min(film.currentTime,video.dauer)});
      }}>{stand.stelle===undefined?"Szene merken":"Markierung versetzen"}</button>
      {stand.stelle!==undefined && <button className={styles.knopf} type="button" onClick={springen}>
        Zur Szene · {videoZeit(stand.stelle)}
      </button>}
    </div>
    {stand.ergebnis && !geprueft && <small>Letzter Übungsversuch · {stand.ergebnis==="richtig"?"richtig":"noch üben"}</small>}
    {offen && <>
      <AktivitaetsKarte aktivitaet={a} antwort={antwort} geprueft={geprueft}
        onChange={neu=>{setze(neu);pruefe(false);}} onPruefen={()=>{
          pruefe(true);
          void sichern({ergebnis:bewerteAktivitaet(a,antwort).richtig?"richtig":"ueben"});
        }}/>
      {geprueft && <p><strong>Erkläre es selbst</strong> · {weg.transfer}</p>}
      <div className={styles.aktionen}>{weg.links.map(link=>
        <LernLink key={link.href} className={styles.knopf} href={link.href}>{link.titel}</LernLink>)}</div>
      <small>Der Übungsversuch bleibt beim Film. Die Lerneinheit schließt du im Kurs ab.</small>
    </>}
    <div className={styles.aktionen} role="group" aria-label="Passt der Film zum Lernziel?">
      <small>Dein Eindruck</small>
      {(["passt","pruefen"] as const).map(u=><button type="button" key={u} className={styles.knopf}
        aria-pressed={stand.urteil===u} onClick={()=>void sichern({urteil:stand.urteil===u?undefined:u})}>
        {u==="passt"?"Passt zum Lernziel":"Zuordnung prüfen"}
      </button>)}
    </div>
    {stand.urteil==="pruefen" && <p>Prüfe unten unter „Lerninhalt ändern“ die verknüpfte Einheit.</p>}
    {fehler && <p role="alert">Die Eingabe konnte nicht dauerhaft gespeichert werden.</p>}
  </section>;
}
