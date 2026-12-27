"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { LernLink } from "@/components/LernLink";
import { katalogPasst } from "@/components/katalog/KatalogKopf";
import { appStorage, flushStorage } from "@/lib/lernSpeicher";
import {
  aktualisiereVideostand, leseLernvideoKatalog, leseVideostand, sehzeit, videoZeit,
  type Lernvideo, type LernvideoStand, type Sehbereich,
} from "@/lib/lernvideo";
import type { FilmLernweg } from "@/lib/filmLernweg";
import { FilmUebung } from "./FilmUebung";
import styles from "./LernvideoKurs.module.css";

type Zuordnung = { id: string; titel: string; kapitelId: string; kapitel: string; href?: string; mission?: string | null; weg?:FilmLernweg };
const standKey = (v: Lernvideo) => `lernvideo-stand-${v.lernfeldId}-${v.id}`;
const zuordnungKey = (v: Lernvideo) => `lernvideo-zuordnung-${v.lernfeldId}-${v.id}`;
const leseStand = (v: Lernvideo) => leseVideostand(appStorage.getItem(standKey(v)), v.dauer);
const vertiefung = "Vertiefung · ";
const format = (v: Lernvideo) => v.beschreibung.startsWith(vertiefung) ? "Vertiefung" : "Kurzfilme";
const beschreibung = (v: Lernvideo) => v.beschreibung.startsWith(vertiefung)
  ? v.beschreibung.slice(vertiefung.length) : v.beschreibung;

function passendeEinheit(video: Lernvideo, einheiten: Zuordnung[]) {
  if (video.einheitId) {
    return einheiten.find(e => e.id === video.einheitId &&
      (e.href || !video.kapitelId || e.kapitelId === video.kapitelId));
  }
  if (video.kapitelId) {
    const ziele = einheiten.filter(e => e.kapitelId === video.kapitelId && !e.href);
    return ziele.length === 1 ? ziele[0] : undefined;
  }
  return undefined;
}

const Filmzugang = createContext<{
  videos:Lernvideo[]; zuordnungen:Record<string,string>; waehlen:(v:Lernvideo)=>void;
} | null>(null);

export function FilmeZurEinheit({id}:{id:string}) {
  const zugang = useContext(Filmzugang);
  const filme = zugang?.videos.filter(v=>zugang.zuordnungen[v.id]===id);
  if (!zugang || !filme?.length) return null;
  return <section className={styles.training} aria-label="Filme zur Einheit">
    <strong>Aus deiner Videothek</strong>
    <div className={styles.aktionen}>{filme.map(v=>
      <button type="button" className={styles.knopf} key={v.id} onClick={()=>zugang.waehlen(v)}>
        ▶ {v.titel} · {videoZeit(v.dauer)}
      </button>)}</div>
  </section>;
}

export function LernvideoKurs({ lernfeldId, einheiten, children }: { lernfeldId: string; einheiten: Zuordnung[]; children?:ReactNode }) {
  const [videos, setVideos] = useState<Lernvideo[]>([]);
  const [fehler, setFehler] = useState("");
  useEffect(() => {
    if (window.dachdeckerDesktop?.platform !== "darwin") return;
    const controller = new AbortController();
    async function laden() {
      try {
        const antwort = await fetch(`/__lernvideo/${lernfeldId}/katalog.json`, { cache: "no-store", signal: controller.signal });
        if (antwort.status === 404) return;
        if (!antwort.ok) throw new Error("Die Lernvideos konnten nicht geöffnet werden.");
        const katalog = leseLernvideoKatalog(await antwort.json(), lernfeldId);
        if (!controller.signal.aborted) setVideos(katalog);
      } catch (error) {
        if (!controller.signal.aborted) setFehler(error instanceof Error ? error.message : "Die Lernvideos konnten nicht geöffnet werden.");
      }
    }
    void laden();
    return () => controller.abort();
  }, [lernfeldId]);

  return <>
    {fehler && <p role="alert">{fehler}</p>}
    <Videothek videos={videos} einheiten={einheiten}>{children}</Videothek>
  </>;
}

function Videothek({ videos, einheiten, children }: { videos: Lernvideo[]; einheiten: Zuordnung[]; children?:ReactNode }) {
  const [updates, setStaende] = useState<Record<string,LernvideoStand>>({});
  const ersteStaende = useMemo(()=>Object.fromEntries(videos.map(v=>[v.id,leseStand(v)])),[videos]);
  const staende = {...ersteStaende,...updates};
  const [eigene, setZuordnungen] = useState<Record<string,string>>({});
  const zuordnungen = useMemo(()=>({...Object.fromEntries(videos.map(v =>
    [v.id, appStorage.getItem(zuordnungKey(v)) ?? passendeEinheit(v, einheiten)?.id ?? ""])),...eigene}),[videos,einheiten,eigene]);
  const [aktiv, setAktiv] = useState<Lernvideo | null>(null);
  const [suche, setSuche] = useState("");
  const [standFilter, setStandFilter] = useState("");
  const [formatFilter, setFormatFilter] = useState("");
  const suchfeld = useRef<HTMLInputElement>(null);
  const [tempo, setTempo] = useState(1);
  const [fehler, setFehler] = useState("");
  const abschluss = videos.filter(v => staende[v.id]?.abgeschlossen).length;
  const naechstes = aktiv ? videos[videos.indexOf(aktiv) + 1] : undefined;
  const playerPanel = useRef<HTMLDivElement>(null);
  const [offen, setOffen] = useState(() => typeof window!=="undefined" && window.location.hash === "#lernvideos");
  const zusammenfassung = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.location.hash === "#lernvideos") zusammenfassung.current?.scrollIntoView();
  }, [videos]);

  // Only the list is filtered. Chapter numbers, player and progress belong to the full course.
  const einheitVon = (v: Lernvideo) => einheiten.find(e => e.id === zuordnungen[v.id]);
  const ziel = aktiv && einheitVon(aktiv);
  const mission = ziel?.mission;
  const formate = [...new Set(videos.map(format))];
  const treffer = videos.map((v, i) => ({ v, nummer: i + 1, stand: staende[v.id], einheit: einheitVon(v) }))
    .filter(({ v, stand, einheit }) => {
      if (formatFilter && format(v) !== formatFilter) return false;
      if (standFilter === "angesehen" && !stand.abgeschlossen) return false;
      if (standFilter === "offen" && stand.abgeschlossen) return false;
      if (standFilter === "fortsetzen" && (stand.abgeschlossen || stand.position < 1)) return false;
      return katalogPasst(suche, v.titel, v.beschreibung, einheit?.titel ?? "", einheit?.kapitel ?? "");
    });

  function filterLoeschen() {
    setSuche("");
    setStandFilter("");
    setFormatFilter("");
    suchfeld.current?.focus();
  }

  function waehlen(video: Lernvideo) {
    setOffen(true);
    setAktiv(video);
    setFehler("");
    requestAnimationFrame(() => {
      playerPanel.current?.focus({preventScroll:true});
      playerPanel.current?.scrollIntoView?.({block:"start"});
    });
  }

  return <Filmzugang.Provider value={{videos,zuordnungen,waehlen}}>
    {videos.length>0 && <details id="lernvideos" className={styles.bereich} open={offen} onToggle={e => setOffen(e.currentTarget.open)}>
    <summary ref={zusammenfassung} className={styles.einstieg}>
      <span>Lernvideos</span>
      <span>{abschluss} von {videos.length} angesehen</span>
    </summary>
    {offen && <div className={styles.inhalt}>
      <p className={styles.info}>Private Vorschau. Die fachliche Freigabe steht noch aus.</p>
      <progress className={styles.fortschritt} aria-label="Gesamtfortschritt der Lernvideos" value={abschluss} max={videos.length} />
      {aktiv && <div className={styles.panel} ref={playerPanel} tabIndex={-1}>
        <div className={styles.kopf}>
          <div>
            <p className={styles.info}>Kapitel {videos.indexOf(aktiv) + 1} von {videos.length} · {format(aktiv) === "Kurzfilme" ? "Kurzfilm" : "Vertiefung"} · {videoZeit(aktiv.dauer)}</p>
            <h2>{aktiv.titel}</h2>
          </div>
          <button type="button" className={styles.knopf} onClick={() => { setAktiv(null); zusammenfassung.current?.focus(); }}>Player schließen</button>
        </div>
        {beschreibung(aktiv) && <p>{beschreibung(aktiv)}</p>}
        <KapitelPlayer key={aktiv.id} video={aktiv} anfang={staende[aktiv.id]} tempo={tempo} beiTempo={setTempo}
          beiStand={(stand) => setStaende(alt => ({ ...alt, [aktiv.id]: stand }))} />
        {ziel?.weg && <FilmUebung key={aktiv.id+":"+ziel.id} video={aktiv} einheit={ziel.id} weg={ziel.weg}
          player={()=>playerPanel.current?.querySelector("video") ?? null}/>}
        <div className={styles.aktionen}>
          {ziel &&
            <LernLink className={styles.knopf} href={ziel.href ?? `/lernen/${aktiv.lernfeldId}#${ziel.id}`}>
              {ziel.href ? "Zur Übung · " + ziel.titel : "Passenden Lerninhalt öffnen"}
            </LernLink>}
          {mission && <LernLink className={styles.knopf} href={mission}>Im Spielpfad anwenden</LernLink>}
          {naechstes && <button className={`${styles.knopf} ${styles.hauptaktion}`} type="button" onClick={() => waehlen(naechstes)}>Nächstes Kapitel</button>}
        </div>
        {!einheiten.some(e => e.href) && <details className={styles.zuordnung}>
          <summary>{zuordnungen[aktiv.id] ? "Lerninhalt ändern" : "Lerninhalt zuordnen"}</summary>
          <label>
            Passende Lerneinheit
            <select value={zuordnungen[aktiv.id]} onChange={async e => {
              const id = e.currentTarget.value;
              try {
                appStorage.setItem(zuordnungKey(aktiv), id);
                setZuordnungen(alt => ({ ...alt, [aktiv.id]: id }));
                await flushStorage();
                setFehler("");
              } catch { setFehler("Die Zuordnung konnte nicht dauerhaft gespeichert werden."); }
            }}>
              <option value="">Lerneinheit auswählen</option>
              {einheiten.map(e => <option key={e.id} value={e.id}>{e.kapitel} · {e.titel}</option>)}
            </select>
          </label>
        </details>}
        {fehler && <p role="alert">{fehler}</p>}
      </div>}
      {videos.length > 1 && <>
        <div className={styles.filter} role="search" aria-label="Lernvideos">
          <input ref={suchfeld} type="search" value={suche} onChange={e => setSuche(e.target.value)}
            aria-label="Lernvideos durchsuchen" placeholder="Titel, Inhalt oder Lerneinheit" />
          {formate.length > 1 && <select aria-label="Videoformat" value={formatFilter} onChange={e => setFormatFilter(e.target.value)}>
            <option value="">Alle Formate</option>
            {formate.map(f => <option key={f}>{f}</option>)}
          </select>}
          <select aria-label="Wiedergabestand" value={standFilter} onChange={e => setStandFilter(e.target.value)}>
            <option value="">Alle Videos</option>
            <option value="offen">Offen</option>
            <option value="fortsetzen">Fortsetzen</option>
            <option value="angesehen">Angesehen</option>
          </select>
        </div>
        {(suche || standFilter || formatFilter) && <div className={styles.ergebnis}>
          <span role="status">{treffer.length ? `${treffer.length} von ${videos.length} Videos` : "Kein passendes Video gefunden."}</span>
          <button type="button" onClick={filterLoeschen}>Filter zurücksetzen</button>
        </div>}
      </>}
      {formate.map(f => {
        const gruppe = treffer.filter(({ v }) => format(v) === f);
        if (!gruppe.length) return null;
        return <section key={f} className={styles.gruppe}>
          <h3>{f} <span>{gruppe.length}</span></h3>
          <ol className={styles.karten} aria-label={f}>
            {gruppe.map(({ v, nummer, stand, einheit }) => <li key={v.id} value={nummer}>
              <button type="button" className={styles.karte} aria-current={aktiv?.id === v.id ? "true" : undefined} onClick={() => waehlen(v)}>
                {/* Local posters bypass both Next image processing and the web export. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={v.vorschaubild} alt="" width={320} height={180} loading="lazy" decoding="async" />
                <span className={styles.kartentext}>
                  <span className={styles.nummer}>Kapitel {String(nummer).padStart(2, "0")} · {videoZeit(v.dauer)}</span>
                  <strong>{v.titel}</strong>
                  {einheit && einheit.titel !== v.titel && <span>{einheit.titel}</span>}
                  {beschreibung(v) && <span className={styles.beschreibung}>{beschreibung(v)}</span>}
                  {stand.abgeschlossen ? <span className={styles.fertig}>✓ Angesehen</span> : stand.position >= 1 &&
                    <span className={styles.weiter}>Fortsetzen bei {videoZeit(stand.position)}</span>}
                </span>
              </button>
            </li>)}
          </ol>
        </section>;
      })}
    </div>}
  </details>}
    {children}
  </Filmzugang.Provider>;
}

export function KapitelPlayer({ video, anfang, tempo, beiTempo, beiStand }: {
  video: Lernvideo; anfang: LernvideoStand; tempo: number; beiTempo: (neu: number) => void; beiStand: (stand: LernvideoStand) => void;
}) {
  const element = useRef<HTMLVideoElement>(null);
  const stand = useRef(anfang);
  const callbacks = useRef({ beiStand });
  const [gesehen, setGesehen] = useState(() => anfang.abgeschlossen ? 100 : Math.min(99, Math.floor(100 * sehzeit(anfang.gesehen) / video.dauer)));
  const [fehler, setFehler] = useState("");
  const [medienfehler, setMedienfehler] = useState(false);
  const gestartet = useRef(false), letzteSicherung = useRef(0);
  useEffect(() => { callbacks.current = { beiStand }; }, [beiStand]);
  useEffect(() => { if (element.current) element.current.playbackRate = tempo; }, [tempo]);

  useEffect(() => {
    const film = element.current;
    const sichern = () => {
      if (film && gestartet.current) {
        try {
          const neu = erfasseStand(film, video, stand.current);
          const daten = JSON.stringify(neu);
          if (appStorage.getItem(standKey(video)) !== daten) appStorage.setItem(standKey(video), daten);
          callbacks.current.beiStand(neu);
        } catch { /* Die gemeinsame Speicheranzeige meldet ausstehende Änderungen. */ }
      }
      void flushStorage().catch(() => {});
    };
    const verborgen = () => { if (document.hidden) sichern(); };
    const navigation = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (link && !link.hasAttribute("download") && link.getAttribute("target") !== "_blank") sichern();
    };
    window.addEventListener("pagehide", sichern);
    document.addEventListener("visibilitychange", verborgen);
    document.addEventListener("click", navigation, true);
    return () => {
      window.removeEventListener("pagehide", sichern);
      document.removeEventListener("visibilitychange", verborgen);
      document.removeEventListener("click", navigation, true);
      sichern();
    };
  }, [video]);

  function speichern(film: HTMLVideoElement, sofort = false) {
    if (!gestartet.current || film.readyState < 1) return;
    if (!sofort && Date.now() - letzteSicherung.current < 2000) return;
    const neu = erfasseStand(film, video, stand.current);
    const daten = JSON.stringify(neu);
    letzteSicherung.current = Date.now();
    stand.current = neu;
    setGesehen(neu.abgeschlossen ? 100 : Math.min(99, Math.floor(100 * sehzeit(neu.gesehen) / video.dauer)));
    try {
      if (appStorage.getItem(standKey(video)) !== daten) appStorage.setItem(standKey(video), daten);
      beiStand(neu);
      setFehler("");
      if (sofort) void flushStorage().catch(() => setFehler("Der Videofortschritt konnte nicht dauerhaft gespeichert werden."));
    } catch { setFehler("Der Videofortschritt konnte nicht gespeichert werden."); }
  }

  return <>
    <video ref={element} controls playsInline preload="metadata" poster={video.vorschaubild} src={video.videopfad}
      aria-label={video.titel} className={styles.film}
      onLoadedMetadata={e => {
        if (!stand.current.abgeschlossen && stand.current.position > 0) {
          e.currentTarget.currentTime = Math.min(stand.current.position, Math.max(0, video.dauer - 0.15));
        }
      }}
      onPlay={() => { gestartet.current = true; }}
      onTimeUpdate={e => { if (!e.currentTarget.seeking) speichern(e.currentTarget); }}
      onPause={e => speichern(e.currentTarget, true)}
      onSeeked={e => speichern(e.currentTarget, true)}
      onEnded={e => speichern(e.currentTarget, true)}
      onError={() => setMedienfehler(true)}>
      {video.untertitelpfad && <track kind="captions" src={video.untertitelpfad} srcLang="de" label="Deutsch" />}
    </video>
    <div className={styles.kopf}>
      <label className={styles.tempo}>Tempo
        <select value={tempo} onChange={e => beiTempo(Number(e.currentTarget.value))}>
          {[0.75, 1, 1.25, 1.5, 1.75, 2].map(rate => <option key={rate} value={rate}>{rate.toLocaleString("de-DE")}×</option>)}
        </select>
      </label>
      <span className={styles.info}>{gesehen} % angesehen{!video.untertitelpfad && " · Untertitel fehlen im Export"}</span>
    </div>
    {medienfehler && <p role="alert">Das Originalvideo konnte nicht abgespielt werden. Prüfe, ob die Videodatei unverändert im Exportordner liegt.</p>}
    {fehler && <p role="alert">{fehler}</p>}
  </>;
}

function erfasseStand(film: HTMLVideoElement, video: Lernvideo, vorher: LernvideoStand) {
  const gespielt: Sehbereich[] = [];
  for (let index = 0; index < film.played.length; index++) {
    gespielt.push([film.played.start(index), film.played.end(index)]);
  }
  return aktualisiereVideostand(vorher, film.currentTime, gespielt, video.dauer);
}
