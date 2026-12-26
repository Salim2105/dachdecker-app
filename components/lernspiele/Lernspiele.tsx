"use client";

import { schar } from "@/lib/lf12Metall";
import { fassadenplan } from "@/lib/lf11Fassade";
import { anschluss } from "@/lib/lf10Abdichtung";
import { richtungImPlan } from "@/lib/lf09Schiefer";
import { gueltigerEinstieg } from "@/lib/spielpfad";
import { SpielEingang, Spielpfad } from "./Spielpfad";
import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { LernLink } from "@/components/LernLink";
import { useBearbeitungsSperre, type BearbeitungsSperre } from "@/components/useBearbeitungsSperre";
import { lernspieleFuer, getLernspiel, ARCHIV_SPIELE } from "@/lib/lernspieleInhalte";
import { neueSpielAntwort, spielAntwortVollstaendig } from "@/lib/lernspieleLogik";
import { appStorage, flushStorage, refreshStorage, retryStorageWrites } from "@/lib/lernSpeicher";
import { Werkstueck } from "./Werkstueck";
import { werkstueckFuer } from "@/lib/lf07Werkstueck";
import { letzterSchrittZurueck, merkeKamera, wechsleAufbau, aendereSpielAntwort, ladeLernspielStand, naechsterSpielAuftrag, neuerLernspielStand, pruefeSpielAuftrag, rueckgaengigSpielAntwort, setzeSpielAuftrag, speichereLernspielStand, spielHilfe, wiederholeLernspiel } from "@/lib/lernspieleStand";
import { getCurriculum } from "@/lib/curriculum";
import { auftragsziel, syncLernspielNachweise } from "@/lib/lernspieleNachweise";
import { leseDezimalzahl } from "@/lib/zahlen";
import type { LernspielDefinition, LernspielStand, SpielAktion, SpielAntwort, SpielVariante } from "@/lib/lernspieleTypen";
import { PraxisBedienung } from "./PraxisBedienung";
import { SpielBegleitung } from "./SpielBegleitung";
import { SpielBuehne } from "./SpielBuehne";
import styles from "./Lernspiele.module.css";

const subscribe = () => () => {};
const ja = () => true;
const nein = () => false;
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));
const gleich = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const route = (d: LernspielDefinition) => "/lernen/" + d.lfId + "/spiele#" + d.id;
const lfName = (id:string) => id.replace(/^lf0?/, "LF").toUpperCase();
const nummer = (n: number) => n.toLocaleString("de-DE", { maximumFractionDigits: 2 });

export function Lernspiele({ lfId }: { lfId: string }) {
  const client = useSyncExternalStore(subscribe, ja, nein);
  return client ? <SpielAuswahl key={lfId} lfId={lfId}/> : <p className="mt-6">Deine Lernspiele werden geladen …</p>;
}

function RegenEinstieg({ kurs, starten }: { kurs: LernspielDefinition; starten: () => void }) {
  let stand: LernspielStand | null = null;
  let fehler = false;
  try { stand = ladeLernspielStand(kurs.id); } catch { fehler = true; }
  const erledigt = stand ? Object.values(stand.abgaben).filter(a => a.length).length : 0;
  const aktion = fehler ? "Spielstand prüfen" : stand?.abgeschlossenAm ? "Ergebnis ansehen"
    : stand ? "Mission " + (stand.auftragIndex + 1) + " fortsetzen" : "Kurs starten";
  return <button type="button" className={styles.regenEinstieg} onClick={starten}>
    <span>
      <small>3D-Werkstatt · {kurs.auftraege.length} Missionen · {kurs.minuten} Minuten</small>
      <strong>{kurs.titel}</strong>
      <span>Vermiss das Dach, setze die Rinne ein und finde beim ersten Regen den Fehler im Wasserweg.</span>
      {stand && <span>{erledigt} von {kurs.auftraege.length} bearbeitet · Plan {stand.variante + 1} von {kurs.auftraege[0].varianten.length}</span>}
    </span>
    <b>{aktion} <span aria-hidden="true">→</span></b>
  </button>;
}

function SpielAuswahl({ lfId }: { lfId: string }) {
  const spiele = lernspieleFuer(lfId);
  const kurs = spiele.find(s => s.id === "lf07-regen");
  const gueltig = (id: string) => (gueltigerEinstieg(lfId,id)||getLernspiel(id)?.lfId === lfId) ? id : "";
  const [auswahl, setAuswahl] = useState(() => gueltig(window.location.hash.slice(1)));
  const [fehler, setFehler] = useState("");
  const kopf = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const wechsel = () => setAuswahl(gueltig(window.location.hash.slice(1)));
    window.addEventListener("popstate", wechsel);
    window.addEventListener("hashchange", wechsel);
    return () => { window.removeEventListener("popstate", wechsel); window.removeEventListener("hashchange", wechsel); };
  // The authored field, and therefore its game registry, is stable for this mount.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lfId]);
  useEffect(() => { kopf.current?.focus({ preventScroll: true }); }, [auswahl]);
  async function waehlen(id: string) {
    try {
      await flushStorage();
      window.history.pushState(null, "", "/lernen/" + lfId + "/spiele" + (id ? "#" + id : ""));
      setAuswahl(id); setFehler(""); window.scrollTo({ top: 0 });
    } catch { setFehler("Dein Stand konnte noch nicht dauerhaft gespeichert werden. Deine aktuelle Aufgabe bleibt geöffnet."); }
  }
  const spiel = getLernspiel(auswahl);
  return <div className={styles.welt}>
    <LernLink className={styles.zurueck} href={"/lernen/" + lfId}>← Zurück zum Lernfeld</LernLink>
    {fehler && <p role="alert" className={styles.fehler}>{fehler}</p>}
    {gueltigerEinstieg(lfId,auswahl) ? <Spielpfad id={auswahl} lf={lfId} oeffne={waehlen}/> : spiel ? <SpielEditor definition={spiel} onKatalog={() => void waehlen("")}/> : <>
      <header className={styles.hero}>
        <div><span className={styles.kicker}>DEINE LERNBAUSTELLE · {lfName(lfId)}</span><h1 ref={kopf} tabIndex={-1}>Selbst machen.<br/><span>Besser verstehen.</span></h1><p>{lfId === "lf01" ? "Richte die Baustelle ein, prüfe Gefahren und bring deinen Plan in die richtige Form." : "Baue das Übungsmodell selbst, prüfe seine Funktionen und repariere fehlerhafte Stellen."} Du entscheidest, was als Nächstes passiert.</p><div className={styles.heroTags}><span>{spiele.length + 1} Lernspiele + Spielpfad</span><span>Ohne Zeitdruck</span><span>Dein Stand bleibt gespeichert</span></div></div>
        <Image src="/lernspiele/v1/azubi.png" alt="" width={420} height={420} unoptimized priority className={styles.heroFigur}/>
      </header>
      {kurs && <RegenEinstieg kurs={kurs} starten={() => void waehlen(kurs.id)}/>}
      <SpielEingang lf={lfId} oeffne={waehlen}/>
      <section aria-labelledby="spiele-auswahl"><div className={styles.abschnittKopf}><h2 id="spiele-auswahl">Womit möchtest du anfangen?</h2><p>Jeder Auftrag lässt sich verbessern und wiederholen.</p></div>
        <div className={styles.spieleGrid}>{spiele.filter(s => s !== kurs).map((s, index) => {
          let stand: LernspielStand | null = null, kaputt = false;
          try { stand = ladeLernspielStand(s.id); } catch { kaputt = true; }
          const erledigt = stand ? Object.values(stand.abgaben).filter(a => a.length).length : 0;
          return <button type="button" className={styles.spielKarte + (index === 0 ? " " + styles.ersteKarte : "")} key={s.id} onClick={() => void waehlen(s.id)}>
            <div className={styles.cover}><Image src={s.art==="praxis" ? "/lernspiele/v4/"+s.lfId+".webp" : s.art==="werkbank" ? "/lernspiele/v2/" + s.lfId + ".svg" : "/lernspiele/v1/" + s.art + ".webp"} alt="" width={960} height={640} loading={index === 0 ? "eager" : "lazy"} unoptimized/><span className={styles.kartenNummer}>0{index + 1}</span>{stand?.abgeschlossenAm && <span className={styles.bearbeitet}>Bearbeitet ✓</span>}</div>
            <div className={styles.kartenText}><small>{s.minuten} Minuten · {s.auftraege.length} Aufträge</small><h3>{s.titel}</h3><p>{s.kurz}</p><span className={styles.kartenAktion}>{kaputt ? "Gespeicherten Stand prüfen" : stand?.abgeschlossenAm ? "Ansehen und wiederholen" : stand ? "Bei Auftrag " + (stand.auftragIndex + 1) + " weitermachen" : "Spielen"} <span aria-hidden="true">→</span></span>{stand && <progress max={s.auftraege.length} value={erledigt} aria-label={erledigt + " von " + s.auftraege.length + " Aufträgen bearbeitet"}/>}</div>
          </button>;
        })}</div>
      </section>
      {ARCHIV_SPIELE.filter(s=>s.lfId===lfId&&appStorage.getItem(`lernspiel-stand-${s.id}-v1`)).map(s=><details key={s.id} className={styles.modellhinweis}><summary>Früheren Werkbankversuch ansehen</summary><p>Dein bisheriger Versuch bleibt erhalten. Das neue Praxisspiel hat einen eigenen Lernstand.</p><button type="button" onClick={()=>void waehlen(s.id)}>Alten Versuch öffnen</button></details>)}
      <p className={styles.katalogHinweis}>Du übst an festgelegten Schulmodellen. Die Spiele ergänzen die Lerntexte und die praktische Ausbildung.</p>
    </>}
  </div>;
}

function SpielEditor({ definition, onKatalog }: { definition: LernspielDefinition; onKatalog: () => void }) {
  const sperre = useBearbeitungsSperre("dachdecker-lernspiele");
  const [bereit, setBereit] = useState(false), [fehler, setFehler] = useState(""), [versuch, setVersuch] = useState(0);
  useEffect(() => {
    if (sperre.status !== "frei" && sperre.status !== "nicht-verfuegbar") return;
    let aktiv = true;
    void refreshStorage().then(() => { if (aktiv) { setBereit(true); setFehler(""); } }).catch(() => {
      if (aktiv) setFehler("Dein aktueller Lernspeicher konnte noch nicht gelesen werden. Vorhandene Spielstände bleiben erhalten.");
    });
    return () => { aktiv = false; };
  }, [sperre.status, versuch]);
  if (sperre.status === "gesperrt") return <section className={styles.problem}><h1>In einem anderen Fenster geöffnet</h1><p role="alert">{sperre.fehler}</p><button type="button" onClick={onKatalog}>Zur Spielauswahl</button></section>;
  if (!bereit) return <section className={styles.problem} aria-busy={!fehler}><h1>Dein Spielstand wird geöffnet …</h1>{fehler && <><p role="alert">{fehler}</p><button type="button" onClick={() => setVersuch(n => n + 1)}>Erneut versuchen</button><LernLink href="/fortschritt">Lernstand und Sicherungen</LernLink></>}</section>;
  return <AktivesSpiel key={definition.id} definition={definition} onKatalog={onKatalog} sperre={sperre}/>;
}

function AktivesSpiel({ definition, onKatalog, sperre }: { definition: LernspielDefinition; onKatalog: () => void; sperre: BearbeitungsSperre }) {
  const [initial] = useState(() => {
    try { return { stand: ladeLernspielStand(definition.id) ?? neuerLernspielStand(definition), fehler: "" }; }
    catch (e) { return { stand: null, fehler: e instanceof Error ? e.message : "Dein vorhandener Spielstand bleibt erhalten." }; }
  });
  const [stand, setStand] = useState(initial.stand);
  const ref = useRef(stand), beschaeftigt = useRef(false);
  const aktiv = useRef(true);
  useEffect(() => { aktiv.current = true; return () => { aktiv.current = false; }; }, []);
  const [fehler, setFehler] = useState(initial.fehler), [busy, setBusy] = useState(false);
  const [ausgewaehlt, setAusgewaehlt] = useState<string | null>(null);
  const [stoerung, setStoerung] = useState(false);
  const [laub, setLaub] = useState(0);
  const [getestet, setGetestet] = useState(false);
  const probeFertig = useCallback(()=>setGetestet(true),[]);
  function neueSzene() {
    setGetestet(false); setStoerung(false); setLaub(0);
  }
  const [neustart, setNeustart] = useState(0);
  const [hilfeOffen, setHilfeOffen] = useState(false), [testSignal, setTestSignal] = useState(0);
  const [abschlussZeigen, setAbschlussZeigen] = useState(() => initial.stand?.abgeschlossenAm !== null && initial.stand?.abgeschlossenAm !== undefined);
  const [reduziert, setReduziert] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches), [ton, setTon] = useState(false);
  const titelRef = useRef<HTMLHeadingElement>(null);
  const editierbar = sperre.status === "frei" || sperre.status === "nicht-verfuegbar";
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const aktualisieren = () => setReduziert(media.matches);
    media.addEventListener("change", aktualisieren);
    return () => media.removeEventListener("change", aktualisieren);
  }, []);
  useEffect(() => {
    if (!initial.stand || !editierbar) return;
    try {
      speichereLernspielStand(initial.stand);
      if (!initial.stand.abgeschlossenAm) appStorage.setItem("lernwerkstatt-zuletzt-route", route(initial.stand.definition));
      void flushStorage().then(() => { if (aktiv.current) syncLernspielNachweise(initial.stand!); }).catch(() => { if (aktiv.current) setFehler("Dein Spielstand bleibt geöffnet. Bitte den Lernspeicher prüfen."); });
    } catch (e) { queueMicrotask(() => { if (aktiv.current) setFehler(e instanceof Error ? e.message : "Dein Spielstand konnte nicht gespeichert werden."); }); }
  }, [initial.stand, editierbar]);
  useEffect(() => { titelRef.current?.focus({ preventScroll: true }); }, [stand?.id, stand?.auftragIndex, stand?.abgeschlossenAm]);

  function speichern(neu: LernspielStand): boolean {
    if (!editierbar) return false;
    try {
      speichereLernspielStand(neu); ref.current = neu; setStand(neu);
      if (!neu.abgeschlossenAm) appStorage.setItem("lernwerkstatt-zuletzt-route", route(neu.definition));
      setFehler(""); return true;
    } catch (e) { setFehler(e instanceof Error ? e.message : "Deine Änderungen konnten nicht gespeichert werden."); return false; }
  }
  function aktion(a: SpielAktion) {
    const s = ref.current;
    if (!s || !editierbar || beschaeftigt.current) return;
    const auftrag = s.definition.auftraege[s.auftragIndex];
    const vorher = clone(s.antworten[auftrag.id]);
    try {
      const neu = aendereSpielAntwort(s, a);
      if (gleich(neu.antworten[auftrag.id], vorher)) return;
      speichern(neu);
    } catch (e) { setFehler(e instanceof Error ? e.message : "Diese Aktion ist nicht verfügbar."); }
  }
  async function pruefen() {
    if (!ref.current || beschaeftigt.current || !editierbar) return;
    beschaeftigt.current = true; setBusy(true);
    try {
      await flushStorage();
      if (!aktiv.current) return;
      const neu = pruefeSpielAuftrag(ref.current);
      if (!speichern(neu)) return;
      await flushStorage();
      if (!aktiv.current) return;
      syncLernspielNachweise(neu); await flushStorage();
      if (!aktiv.current) return;
      setTestSignal(n => n + 1);
      if (ton && typeof AudioContext !== "undefined") {
        try {
          const audio = new AudioContext();
          const osc = audio.createOscillator(), gain = audio.createGain();
          osc.type = "sine"; osc.frequency.value = neu.abgaben[neu.definition.auftraege[neu.auftragIndex].id].at(-1)?.ergebnis.richtig ? 660 : 330;
          gain.gain.setValueAtTime(.025, audio.currentTime); gain.gain.exponentialRampToValueAtTime(.001, audio.currentTime + .15);
          osc.connect(gain); gain.connect(audio.destination); osc.start(); osc.stop(audio.currentTime + .16);
          osc.onended = () => void audio.close();
          window.setTimeout(() => { if (audio.state !== "closed") void audio.close(); }, 1000);
        } catch { /* Optional sound must never turn a saved answer into an error. */ }
      }
    } catch (e) { if (aktiv.current) setFehler(e instanceof Error ? e.message : "Deine Antwort ist erhalten. Bitte erneut speichern."); }
    finally { freigeben(); }
  }
  async function wiederholen() {
    if (!ref.current || beschaeftigt.current || !editierbar) return;
    beschaeftigt.current = true; setBusy(true);
    try {
      const neu = await wiederholeLernspiel(ref.current, definition);
      if (!aktiv.current) return;
      ref.current = neu; setStand(neu); neueSzene(); setHilfeOffen(false); setAusgewaehlt(null); setTestSignal(0); setFehler(""); setAbschlussZeigen(false);
      appStorage.setItem("lernwerkstatt-zuletzt-route", route(neu.definition));
      window.scrollTo({ top: 0 });
    } catch (e) { if (aktiv.current) setFehler(e instanceof Error ? e.message : "Dein bisheriger Versuch bleibt erhalten. Bitte den Lernspeicher prüfen."); }
    finally { freigeben(); }
  }
  function freigeben() { beschaeftigt.current = false; if (aktiv.current) setBusy(false); }
  function wechseln(index: number) {
    if (!ref.current || beschaeftigt.current) return;
    if (index === ref.current.auftragIndex && !abschlussZeigen) return;
    if (speichern(setzeSpielAuftrag(ref.current, index))) { neueSzene(); setHilfeOffen(false); setAusgewaehlt(null); setTestSignal(0); setAbschlussZeigen(false); }
  }
  function weiter() {
    if (!ref.current || beschaeftigt.current) return;
    try { const neu = naechsterSpielAuftrag(ref.current); if (speichern(neu)) { neueSzene(); setHilfeOffen(false); setAusgewaehlt(null); setTestSignal(0); setAbschlussZeigen(neu.abgeschlossenAm !== null); window.scrollTo({ top: 0 }); } }
    catch (e) { setFehler(e instanceof Error ? e.message : "Prüfe zuerst deinen Auftrag."); }
  }
  if (!stand) return <section className={styles.problem}><h1>Dein Spielstand bleibt erhalten.</h1><p role="alert">{fehler}</p><LernLink href="/fortschritt">Lernstand und vollständige Sicherung öffnen</LernLink><button type="button" onClick={onKatalog}>Zur Spielauswahl</button></section>;
  if (sperre.status === "gesperrt") return <section className={styles.problem}><h1>In einem anderen Fenster geöffnet</h1><p role="alert">{sperre.fehler}</p><button type="button" onClick={onKatalog}>Zur Spielauswahl</button></section>;
  const d = stand.definition, auftrag = d.auftraege[stand.auftragIndex], v = auftrag.varianten[stand.variante];
  const ziel = auftragsziel(d, stand.auftragIndex);
  const einheit = getCurriculum(d.lfId)?.kapitel.flatMap(k => k.einheiten).find(e => e.id === ziel);
  const antwort = stand.antworten[auftrag.id] ?? neueSpielAntwort(v), abgaben = stand.abgaben[auftrag.id] ?? [], letzte = abgaben.at(-1);
  const geprueft = !!letzte && gleich(letzte.antwort, antwort), bewertung = geprueft ? letzte.ergebnis : null;
  const fertig = stand.abgeschlossenAm !== null && abschlussZeigen;
  const selected = ausgewaehlt ?? (v.art === "baustelle" ? v.objekte[0]?.id ?? null : null);
  const deaktiviert = busy || !editierbar;
  const daten = werkstueckFuer(stand, stoerung, laub);
  const eigenprobe = daten && stand.auftragIndex === 7 && !stoerung;
  const verlauf = stand.arbeitsplatz?.zurueck[auftrag.id] ?? [];
  function neuZeigen() {
    setTestSignal(0); setGetestet(false); setNeustart(n=>n+1);
  }
  return <>
    <button type="button" className={styles.zurueck} onClick={onKatalog} disabled={busy}>← Alle Lernspiele in {lfName(d.lfId)}</button>
    <header className={styles.spielKopf}><div><span className={styles.kicker}>{lfName(d.lfId)} · DEIN LERNSPIEL</span><h1 ref={titelRef} tabIndex={-1}>{d.titel}</h1><p>{d.lernziel}</p></div><span className={styles.versuchBadge}>{d.id==="lf07-regen" ? "Bauplan " + (stand.variante+1) + " von 3" : stand.nachErklaerung ? "Wiederholungsvariante" : "Dein erster Durchgang"}</span></header>
    {fehler && <div role="alert" className={styles.fehler}><p>{fehler}</p><button type="button" onClick={() => void retryStorageWrites().then(() => { if (ref.current) syncLernspielNachweise(ref.current); setFehler(""); }).catch(() => setFehler("Noch nicht dauerhaft gespeichert. Bitte sichere deinen Stand unter Lernstand & Sicherungen."))}>Speichern erneut versuchen</button></div>}
    {d.version<definition.version&&<section className={styles.hinweis}><strong>Eine überarbeitete Aufgabenfassung ist verfügbar.</strong><p>Dein bisheriger Versuch bleibt erhalten. Die aktuellen Aufgaben und Lernziele gelten ab dem nächsten Versuch.</p><button type="button" disabled={deaktiviert} onClick={()=>void wiederholen()}>Neue Aufgabenfassung starten</button></section>}
    {fertig ? <section className={styles.abschluss}>
      <Image src="/lernspiele/v1/azubi.png" alt="" width={210} height={210} unoptimized/>
      <div><span className={styles.kicker}>AUFTRAG ERLEDIGT</span><h2>{d.id==="lf07-regen" ? "Regenprobe abgeschlossen" : "Drei Schritte weiter."}</h2><p>Du hast alle {d.auftraege.length} Aufträge bearbeitet. Schau, was schon passt und was du noch einmal ausprobieren möchtest.</p>
      <ul className={styles.ergebnisse}>{d.auftraege.map((a, i) => { const first = stand.abgaben[a.id]?.[0], last = stand.abgaben[a.id]?.at(-1); return <li key={a.id}><span aria-hidden="true">{last?.ergebnis.richtig ? "✓" : "↻"}</span><div><strong>{a.titel}</strong><small>Erstversuch: {first?.ergebnis.erreicht ?? 0}/{first?.ergebnis.moeglich ?? 0} Kriterien · zuletzt: {last?.ergebnis.erreicht ?? 0}/{last?.ergebnis.moeglich ?? 0}{first?.hilfen.length || first?.nachErklaerung ? " · mit Hilfe oder nach Erklärung" : " · vor dem Prüfen ohne geöffnete Hilfe"}</small></div><button type="button" onClick={() => wechseln(i)}>Ansehen</button></li>; })}</ul>
      <button type="button" className={styles.primaer} disabled={deaktiviert} onClick={() => void wiederholen()}>{busy ? "Bisherigen Versuch sichern …" : "Diese Übung wiederholen"}</button><p className={styles.klein}>Die nächste Variante beginnt mit neuen Eingaben. Dein bisheriger Versuch bleibt in der vollständigen Sicherung erhalten.</p></div>
    </section> : <>
      <nav className={styles.auftraege} aria-label="Aufträge im Lernspiel">{d.auftraege.map((a, i) => <button key={a.id} type="button" aria-current={stand.auftragIndex === i ? "step" : undefined} disabled={deaktiviert} onClick={() => wechseln(i)}><span>{stand.abgaben[a.id]?.at(-1)?.ergebnis.richtig ? "✓" : stand.abgaben[a.id]?.length ? "↻" : i + 1}</span><span>{a.titel}</span></button>)}</nav>
      {daten && <Werkstueck key={auftrag.id+":"+neustart} daten={daten} index={stand.auftragIndex}
        gesperrt={deaktiviert} wechsel={wechseln} stoerung={stoerung} getestet={getestet}
        waehle={vorlage=>{if(ref.current && daten.referenz!==vorlage && speichern(wechsleAufbau(ref.current,vorlage))) neuZeigen();}}
        laubversuch={wert=>{if(wert!==laub){setLaub(wert);neuZeigen();}}}
        umschalten={an=>{if(an!==stoerung){setLaub(0);setStoerung(an);neuZeigen();}}}/>}
      <div className={styles.spielLayout}><div className={styles.buehnenSpalte}>
        <div className={styles.auftragBanner}><span>AUFTRAG {stand.auftragIndex + 1} VON {d.auftraege.length}</span><h2>{v.titel}</h2><p>{eigenprobe ? "Beobachte den Wasserweg und prüfe deinen bisherigen Aufbau. Danach übst du einen zusätzlichen Störfall." : v.auftrag}</p></div>
        <div className={styles.buehnenRahmen} aria-busy={busy}>
          <SpielBuehne werkstueck={daten?.aufbau} kameraStand={stand.arbeitsplatz?.kameras[auftrag.id]}
            onProbe={probeFertig}
            onKameraStand={k=>{
              const aktuell=ref.current;
              if(aktiv.current && aktuell && aktuell.id===stand.id && aktuell.auftragIndex===stand.auftragIndex && !beschaeftigt.current && !deaktiviert) speichern(merkeKamera(aktuell,k));
            }}
            verbund={d.version===4 && ["lf13a","lf13b","lf14","lf15","lf16","lf17"].includes(d.lfId)}
            schar={d.id==="lf12-praxis" && d.version===4 ? schar(stand) : undefined}
            fassade={d.id==="lf11-praxis" && d.version===4 ? fassadenplan(stand) : undefined}
            anschluss={d.id==="lf10-praxis" && d.version===4 ? anschluss(stand) : undefined}
            schieferplan={d.id==="lf09-praxis" && d.version>=4 ? {
              richtung:richtungImPlan(stand.antworten[d.auftraege[0].id]?.werte.richtung ?? ""),
              winkel:Number(stand.antworten[d.auftraege[1].id]?.werte.steigung?.replace(",", ".") ?? 0),
            } : undefined}
            daemmplan={d.id==="lf08-praxis" && d.version>=4 ? {
              matten:Number(stand.antworten[d.auftraege[0].id]?.werte.daemmung ?? 0),
              band:Number(stand.antworten[d.auftraege[1].id]?.werte.luftdicht ?? 0),
            } : undefined}
            putzgrund={Number(stand.antworten[d.auftraege[0].id]?.werte.sauber ?? 0)}
            key={stand.id + ":" + auftrag.id + ":" + neustart} variante={v} antwort={antwort} ausgewaehlt={selected} onAuswahl={id => { if (!deaktiviert) setAusgewaehlt(id); }} onAktion={aktion} bewertung={eigenprobe ? null : bewertung} testSignal={testSignal} reduziert={reduziert} onVorschau={() => !!ref.current && !deaktiviert && (d.id==="lf07-regen" && stand.auftragIndex===7 || speichern(spielHilfe(ref.current, "funktionstest")))}/>
        </div>
        {d.id==="lf07-regen" && <p className={styles.klein}>Plan {stand.variante + 1} von 3 · Dein Werkstück bleibt beim Wechsel erhalten. Für Berechnungen gelten die Planmaße. Die Darstellung ist verkürzt.</p>}
        {v.art==="praxis" && v.modell==="lf07" && d.id!=="lf07-regen" && <p className={styles.klein}>{v.station===1 ? "Der blaue Ring markiert den geplanten Rohranschluss. Die senkrechte Rohrstrecke ist verkürzt dargestellt. Rechne mit den Planangaben." : v.station===2 && v.felder.some(f=>f.id==="montage") ? "Materialplatz: 1 vorbereitete Rinne · 2 Fallrohr mit Schellen · 3 Rinnenhalter · 4 Ablaufstutzen. Die Nummern benennen die Teile, nicht die Montagereihenfolge. Der Funktionstest zeigt erst deine Montage, dann den Wasserweg." : "Der Wasserweg zeigt die Wirkung deiner Einstellungen. Rinnengefälle und Schichtabstände sind für die Betrachtung überhöht dargestellt."} Farben kennzeichnen Bauteile, keine Werkstoffe.</p>}
        <div className={styles.buehnenOptionen}><label><input type="checkbox" checked={reduziert} onChange={e => setReduziert(e.target.checked)}/> Bewegung reduzieren</label><label><input type="checkbox" checked={ton} onChange={e => setTon(e.target.checked)}/> Kurze Rückmeldetöne</label><span>Übungsmodell · frei erkunden zählt nicht als Antwort</span></div>
      </div>
      <aside className={styles.bedienung} aria-label="Deine Spielaktionen">
        <div className={styles.guide}><Image src="/lernspiele/v1/azubi.png" alt="" width={110} height={110} unoptimized/><div><strong>Du bist dran.</strong><p>{v.art === "praxis" ? "Du arbeitest direkt am Bauteil. Verändere es im Modell oder mit den Werkzeugen darunter und beobachte die Wirkung." : v.art === "werkbank" ? "Wähle ein Teil und danach seinen Funktionsplatz. Die Beschreibung sagt dir, was dort gebraucht wird." : v.art === "baustelle" ? "Wähle ein Objekt und dann einen Platz." : v.art === "winkel" ? "Versetze Punkt C und kontrolliere die Maße." : "Entscheide selbst. Mit „Lösung prüfen“ vergleichst du deinen Versuch."}</p></div></div>
        {eigenprobe ? <p className={styles.hinweis}>Teste deine Anlage mit dem Startknopf am Modell. Für die Abschlussfragen wähle anschließend „Störfall üben“.</p>
          : stoerung && daten?.aufbau.montage && !getestet && !geprueft ?
          <p className={styles.hinweis}>Lass die Regenprobe bis zum Ende laufen. Dann kannst du die Ursache bestimmen und die Reparatur auswählen.</p> : <>
        <SpielBegleitung key={stand.id + ":" + v.id + ":" + neustart} variante={v}
          gesperrt={deaktiviert} genutzt={!!stand.hilfen[auftrag.id]?.includes("begleitung")}
          dokumentieren={() => !!ref.current && speichern(spielHilfe(ref.current, "begleitung"))}/>
        <details className={styles.angaben} open><summary>Auftrag und Planangaben</summary><ul>{v.gegeben.map((g, i) => <li key={i}>{g}</li>)}</ul></details>
        {v.art==="praxis"&&v.verstehen&&<details key={stand.id+":"+v.id} className={styles.angaben} onToggle={e=>{if(e.currentTarget.open&&ref.current&&ref.current.definition.auftraege[ref.current.auftragIndex].id===auftrag.id)speichern(spielHilfe(ref.current,"grundlagen"));}}><summary>Zusammenhang verstehen</summary><p>{v.verstehen}</p><LernLink href={"/lernen/"+d.lfId+"#"+(d.version === definition.version ? ziel : d.einheitIds[Math.min(stand.auftragIndex,d.einheitIds.length-1)])}>Passende Erklärung im Lernfeld öffnen →</LernLink></details>}
        <fieldset className={styles.formular} disabled={deaktiviert}><legend>Meine Lösung</legend><SpielEingaben anriss={stand.antworten[d.auftraege[0].id]?.werte.anriss} aufbau={daten?.aufbau} variante={v} antwort={antwort} aktion={aktion} selected={selected} onSelect={setAusgewaehlt}/></fieldset>
        <div className={styles.werkzeuge}><button type="button" className={styles.sekundaer} disabled={deaktiviert || !verlauf.length} onClick={() => {
          if (ref.current) speichern(letzterSchrittZurueck(ref.current));
        }}>↶ Rückgängig</button><button type="button" className={styles.sekundaer} disabled={deaktiviert} aria-expanded={hilfeOffen} onClick={() => {
          if (!ref.current) return;
          if (hilfeOffen) { setHilfeOffen(false); return; }
          if (speichern(spielHilfe(ref.current, "hinweis"))) setHilfeOffen(true);
        }}>♡ Hinweis</button></div>
        <button type="button" className={styles.sekundaer} disabled={deaktiviert}
          onClick={() => {
            if (!ref.current) return;
            const start = neueSpielAntwort(v);
            if (speichern(rueckgaengigSpielAntwort(ref.current, start))) {
              setAusgewaehlt(null); setTestSignal(0); setHilfeOffen(false); setNeustart(n => n + 1);
            }
          }}>{d.id === "lf07-regen" ? "Mission neu beginnen" : "Auftrag neu beginnen"}</button>
        {hilfeOffen && <p className={styles.hinweis} role="status">{v.hinweis}</p>}
        <button type="button" className={styles.primaer + " " + styles.pruefen} disabled={deaktiviert || !spielAntwortVollstaendig(v, antwort)} onClick={() => void pruefen()}>{busy ? "Deine Antwort sichern …" : geprueft ? "Ablauf noch einmal ansehen" : "Lösung prüfen"}</button>
        {!spielAntwortVollstaendig(v, antwort) && <p className={styles.klein}>Vervollständige deine Auswahl und Eingaben, damit du prüfen kannst.</p>}
      </>}</aside></div>
      {!eigenprobe && bewertung && letzte && <section className={styles.rueckmeldung + (bewertung.richtig ? " " + styles.richtig : "")} aria-label="Rückmeldung zu deinem Auftrag" role="status">
        <span className={styles.rueckmeldungSymbol} aria-hidden="true">{bewertung.richtig ? "✓" : "↻"}</span><div><h2>{bewertung.richtig ? "Das passt zusammen." : "Hier kannst du nachbessern."}</h2><p>{bewertung.erreicht} von {bewertung.moeglich} Kriterien erfüllt.</p><ul>{bewertung.kriterien.map(k => <li key={k.id}><strong>{k.richtig ? "✓ " : "↻ "}{k.titel}</strong><span>{k.erklaerung}</span></li>)}</ul><p>{v.erklaerung}</p><small>{letzte.hilfen.length || letzte.nachErklaerung ? "Mit Hinweis oder nach einer Erklärung bearbeitet." : "Vor dem Prüfen ohne geöffnete Hilfe bearbeitet."} Deine erste Abgabe bleibt erhalten.</small>{einheit && <p><LernLink className={styles.lernziel} href={`/lernen/${d.lfId}#${ziel}`}>
          {d.version < definition.version ? "Bisherige Zuordnung" : "Für dein Lernziel"} · {einheit.titel} →
        </LernLink></p>}
        <div className={styles.ergebnisAktionen}><button type="button" className={styles.primaer} disabled={deaktiviert} onClick={weiter}>{stand.auftragIndex < d.auftraege.length - 1 ? "Nächster Auftrag →" : "Spiel abschließen"}</button><button type="button" className={styles.sekundaer} onClick={() => { document.querySelector<HTMLElement>("." + styles.bedienung)?.scrollIntoView({ block: "start", behavior: reduziert ? "instant" : "smooth" }); }}>Meine Lösung verbessern</button></div></div>
      </section>}
      <details className={styles.modellhinweis}><summary>Was dieses Übungsmodell zeigt</summary><p>{v.modellgrenze}</p></details>
    </>}
    {sperre.status === "nicht-verfuegbar" && <details className={styles.modellhinweis}><summary>Bearbeitung in einem Fenster</summary><p>{sperre.fehler}</p></details>}
  </>;
}

function SpielEingaben({ anriss, aufbau, variante: v, antwort: a, aktion, selected, onSelect }: { anriss?: string; aufbau?: import("@/lib/lernspieleRinne").RinnenSituation; variante: SpielVariante; antwort: SpielAntwort; aktion: (a: SpielAktion) => void; selected: string | null; onSelect: (s: string) => void }) {
  const prefix = useId();
  const wert = (feld: string, label: string, suffix?: string) => <label className={styles.eingabeLabel}>{label}<span className={styles.zahlFeld}><input inputMode="decimal" aria-label={label} aria-describedby={suffix ? prefix + "-" + feld + "-einheit" : undefined} value={a.werte[feld] ?? ""} onChange={e => aktion({ typ: "wert", feld, wert: e.target.value })}/>{suffix && <span id={prefix + "-" + feld + "-einheit"}>{suffix}</span>}</span></label>;
  const einheit = () => <label className={styles.eingabeLabel}>Einheit<select value={a.werte.einheit ?? ""} onChange={e => aktion({ typ: "wert", feld: "einheit", wert: e.target.value })}><option value="">Bitte wählen</option><option value="m">m</option><option value="cm">cm</option></select></label>;
  if (v.art === "praxis") return <PraxisBedienung anriss={anriss} aufbau={aufbau} variante={v} antwort={a} aktion={aktion}/>;
  if (v.art === "werkbank") return <><div className={styles.chips} role="group" aria-label="Teile auswählen">{v.teile.map(t=><button key={t.id} type="button" aria-pressed={selected===t.id} onClick={()=>onSelect(t.id)}>{t.label}</button>)}</div><div className={styles.zielListe+" "+styles.werkPlaetze}>{v.plaetze.map(slot=><div key={slot.id}><button type="button" disabled={!selected} onClick={()=>selected&&aktion({typ:"platzieren",objektId:slot.id,zielId:selected})}><strong>{slot.label}</strong><span>{slot.funktion}</span><small>Dein Teil: {v.teile.find(t=>t.id===a.platzierung[slot.id])?.label??"noch frei"}</small></button>{a.platzierung[slot.id]&&<button type="button" aria-label={slot.label+" freiräumen"} onClick={()=>aktion({typ:"platzieren",objektId:slot.id,zielId:""})}>↶</button>}</div>)}</div></>;
  if (v.art === "baustelle") return <><div className={styles.chips}>{v.objekte.map(o => <button key={o.id} type="button" aria-pressed={selected === o.id} onClick={() => onSelect(o.id)}>{o.label}</button>)}</div><div className={styles.zielListe}>{v.ziele.map(z => <button type="button" key={z.id} disabled={!selected} onClick={() => selected && aktion({ typ: "platzieren", objektId: selected, zielId: z.id })}><strong>{z.label}</strong><span>{z.beschreibung}</span>{v.objekte.filter(o => a.platzierung[o.id] === z.id).map(o => <small key={o.id}>↳ {o.label}</small>)}</button>)}</div></>;
  if (v.art === "sicherheit") return <div className={styles.gefahren}>{v.bereiche.map(g => <div key={g.id}><label className={styles.auswahlZeile}><input type="checkbox" checked={a.auswahl.includes(g.id)} onChange={() => aktion({ typ: "auswahl", id: g.id })}/><span>{g.label}</span></label>{a.auswahl.includes(g.id) && <label className={styles.eingabeLabel}>Maßnahme für {g.label}<select value={a.platzierung[g.id] ?? ""} onChange={e => aktion({ typ: "platzieren", objektId: g.id, zielId: e.target.value })}><option value="">Maßnahme wählen</option>{g.massnahmen.map(m => <option key={m.id} value={m.id}>{m.text}</option>)}</select></label>}</div>)}</div>;
  if (v.art === "plan") return <>{wert("wert", v.gesucht === "real" ? "Errechnete wirkliche Länge" : "Errechnete Zeichnungslänge")}{einheit()}<div className={styles.messKarte}><strong>Jetzt am Baukörper einstellen</strong><p>Stelle die wirkliche Gebäudelänge ein. Der Baukörper folgt deiner Eingabe.</p>{wert("laenge", "Baukörperlänge", "m")}<input aria-label="Baukörperlänge verschieben" type="range" min="1" max="30" step=".1" value={leseDezimalzahl(a.werte.laenge ?? "") ?? 3} onChange={e => aktion({ typ: "wert", feld: "laenge", wert: e.target.value })}/></div></>;
  if (v.art === "winkel") {
    const x = leseDezimalzahl(a.werte.x ?? "") ?? v.startPunkt[0], y = leseDezimalzahl(a.werte.y ?? "") ?? v.startPunkt[1];
    const bewegen = (dx: number, dy: number) => aktion({ typ: "punkt", x: Math.max(-12, Math.min(12, x + dx)), y: Math.max(-12, Math.min(12, y + dy)) });
    return <><div className={styles.doppelFeld}>{wert("x", "Punkt C: seitlicher Versatz", "m")}{wert("y", "Punkt C: Abstand zur Grundlinie", "m")}</div><div className={styles.pfeile} aria-label="Punkt C in Schritten von 0,25 Metern bewegen"><button type="button" aria-label="Punkt C 0,25 m nach links" onClick={() => bewegen(-.25, 0)}>←</button><button type="button" aria-label="Punkt C 0,25 m nach hinten" onClick={() => bewegen(0, .25)}>↑</button><button type="button" aria-label="Punkt C 0,25 m nach vorne" onClick={() => bewegen(0, -.25)}>↓</button><button type="button" aria-label="Punkt C 0,25 m nach rechts" onClick={() => bewegen(.25, 0)}>→</button></div>{wert("kontrolle", "Deine Kontrollstrecke B–C")}{einheit()}</>;
  }
  return <>{wert("radius", "Ausladung am Kran", "m")}<div className={styles.tabelle}><table><caption>Schulungstabelle dieses Modells</caption><thead><tr><th>Ausladung</th><th>Höchstlast</th></tr></thead><tbody>{v.tabelle.map(z => <tr key={z.radiusM} data-aktiv={Number(a.werte.radius) === z.radiusM || undefined}><td>{nummer(z.radiusM)} m</td><td>{nummer(z.maxKg)} kg</td></tr>)}</tbody></table></div><div className={styles.entscheidungen} role="group" aria-label="Entscheidung über den Transport">{[["heben", "Transport ausführen"], ["nicht-heben", "Nicht heben"], ["klaeren", "Erst klären"]].map(([id, text]) => <button type="button" key={id} aria-pressed={a.werte.entscheidung === id} onClick={() => aktion({ typ: "wert", feld: "entscheidung", wert: id })}>{text}</button>)}</div></>;
}
