"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Bewertung, BewertungsKontext } from "@/content/schema";
import { getAufgabe, getAufgaben, getLektionen } from "@/lib/content";
import { getCurriculum, type LernCurriculum, type LernEinheit } from "@/lib/curriculum";
import { appStorage } from "@/lib/lernSpeicher";
import { bereichsAuswahl } from "@/lib/bereichsAuswahl";
import { getBegriff, sucheBegriffe } from "@/lib/glossar";
import { kursStandKey, ladeKursArchiv, ladeKursStand, wiederholeKursEinheit, type KursStand } from "@/lib/kursStand";
import { GlossarText, oeffneGlossarBegriff } from "@/components/GlossarText";
import { SafeSvg } from "@/components/SafeSvg";
import { speichereLernsignal } from "@/lib/lerndiagnose";
import { bewerteAktivitaet, istAktivitaetVollstaendig, type AktivitaetAntwort } from "@/lib/aktivitaeten";
import { LernSkizze } from "@/components/LernSkizze";
import { AktivitaetsKarte } from "@/components/AktivitaetsKarte";
import { AufgabenKontext } from "@/components/useAufgabenEntwurf";
import { AufgabeSwitch } from "@/components/session/AufgabeSwitch";
import { Erklaerung } from "@/components/aufgaben/Erklaerung";
import { LektionCard } from "@/components/LektionCard";
import { useProgress } from "@/components/useProgress";
import { SessionRunner } from "@/components/session/SessionRunner";
import { ladeGespeicherteAufgaben } from "@/lib/uebungStand";
import { LearningArtwork } from "@/components/learning/LearningArtwork";
import { LernIllustration } from "@/components/design/LernIllustration";
import styles from "@/components/learning/Learning.module.css";
import { useKatalogFokus } from "@/components/katalog/KatalogKopf";
import katalogStyles from "@/components/katalog/Katalog.module.css";
import { FilmeZurEinheit } from "@/components/video/LernvideoKurs";
import { ThemenAngebote } from "@/components/ThemenAngebote";
import { kontrollfragenEinstieg, kursFortsetzungsRoute } from "@/lib/themenVerknuepfungen";

const PHASEN = ["Verstehen", "Selbst erklären", "Kontrollfragen", "Anwenden", "Abschluss"];
export function LernwerkstattKurs({ lfId }: { lfId: string }) {
  const kurs = getCurriculum(lfId);
  const [wiederholung, setWiederholung] = useState(0);
  const [alteRunde] = useState(() => ladeGespeicherteAufgaben(`dd-session-${lfId}-einheit`, getAufgaben(lfId)));
  const [alteRundeOffen, setAlteRundeOffen] = useState(() => !!alteRunde && appStorage.getItem("letzte-session") === `${lfId}-einheit` && (typeof window === "undefined" || !window.location.hash && new URLSearchParams(window.location.search).get("ansicht") !== "uebersicht"));
  const [auswahl, setAuswahl] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    return bereichsAuswahl(kurs?.kapitel.flatMap(k => k.einheiten.map(e => e.id)) ?? [], appStorage.getItem(`lernwerkstatt-auswahl-${lfId}`)) || null;
  });
  const [offenesKapitel, setOffenesKapitel] = useState(() => {
    const id = typeof window === "undefined" ? null : window.location.hash.slice(1) || appStorage.getItem(`lernwerkstatt-auswahl-${lfId}`);
    return kurs?.kapitel.find(k => k.einheiten.some(e => e.id === id))?.id ?? kurs?.kapitel.find(k => k.einheiten.some(e => !ladeKursStand(e).abgeschlossen))?.id ?? kurs?.kapitel[0]?.id ?? "";
  });
  useEffect(()=>{
    const wechseln=()=>{const id=window.location.hash.slice(1);const kapitel=kurs?.kapitel.find(k=>k.einheiten.some(e=>e.id===id));setAuswahl(kapitel?id:null);if(kapitel)setOffenesKapitel(kapitel.id);setAlteRundeOffen(false);};
    window.addEventListener("hashchange",wechseln);window.addEventListener("popstate",wechseln);
    return()=>{window.removeEventListener("hashchange",wechseln);window.removeEventListener("popstate",wechseln);};
  },[kurs]);
  useKatalogFokus(`${auswahl}:${alteRundeOffen}:${wiederholung}`, "[data-kurs-einstieg] h2");
  if (!kurs) return null;
  if (alteRunde && alteRundeOffen) return <section className="mt-6"><button className="mb-4 min-h-11 underline" onClick={() => setAlteRundeOffen(false)}>← Zu den neuen Kapiteln</button><p className="mb-5">Deine bisherige Übungsrunde ist erhalten geblieben. Du kannst sie hier beenden.</p><SessionRunner aufgaben={alteRunde} lfId={`${lfId}-einheit`} zurueck={`/lernen/${lfId}`} /></section>;
  const einheiten = kurs.kapitel.flatMap((k) => k.einheiten);
  const archiv = ladeKursArchiv(lfId, einheiten);
  const einheit = einheiten.find((e) => e.id === auswahl);
  function waehle(id: string | null) {
    setAuswahl(id);
    if (id) { setOffenesKapitel(kurs!.kapitel.find(k => k.einheiten.some(e => e.id === id))?.id ?? ""); appStorage.setItem(`lernwerkstatt-auswahl-${lfId}`, id); appStorage.setItem("lernwerkstatt-zuletzt", JSON.stringify({ lfId, unitId: id })); appStorage.setItem("lernwerkstatt-zuletzt-route", `/lernen/${lfId}#${id}`); }
    window.history.pushState(null, "", `${window.location.pathname}${id ? `#${id}` : "?ansicht=uebersicht"}`);
    window.scrollTo({ top: 0 });
  }
  const fertig = new Map(einheiten.map((e) => [e.id, ladeKursStand(e).abgeschlossen || archiv.some((a) => a.einheitId === e.id && a.version === e.version && a.abgeschlossen)]));
  const abgeschlossen = [...fertig.values()].filter(Boolean).length;
  const naechsteEinheit = einheiten.find((e) => !fertig.get(e.id));
  return <section className="mt-7" aria-label="Kapitel und Lerneinheiten" data-kurs-einstieg>
    {alteRunde && <button className="mb-5 min-h-12 rounded-xl border p-3 text-left" onClick={() => setAlteRundeOffen(true)}>Bisherige Übungsrunde fortsetzen →</button>}
    {einheit ? <Einheit key={`${einheit.id}:${einheit.version}:${wiederholung}`} kurs={kurs} einheit={einheit} zurueck={() => waehle(null)} naechste={() => waehle(einheiten[einheiten.indexOf(einheit) + 1]?.id ?? null)} onWiederholung={() => setWiederholung((n) => n + 1)} />
    : <>
      <div className={katalogStyles.kapitelIntro}>
        <h2>Deine Kapitel</h2><p>Öffne ein Kapitel und wähle eine kurze Einheit. {abgeschlossen} von {einheiten.length} Einheiten abgeschlossen.</p>
      </div>
      <div className={katalogStyles.kapitelListe}>
        {kurs.kapitel.map((k, index) => {
          const kapitelFertig = k.einheiten.filter((e) => fertig.get(e.id)).length;
          const offen = offenesKapitel === k.id;
          return <section key={k.id} className={katalogStyles.kapitel}>
            <h3><button className={katalogStyles.kapitelKnopf} aria-expanded={offen} aria-controls={`kapitel-${k.id}`} onClick={() => setOffenesKapitel(offen ? "" : k.id)}><span className={katalogStyles.kapitelNummer}>{String(index + 1).padStart(2, "0")}</span><span><strong>{k.titel}</strong><small>{kapitelFertig ? `${kapitelFertig} von ${k.einheiten.length} Einheiten abgeschlossen` : `${k.einheiten.length} kurze Einheiten`}</small></span><span aria-hidden="true">{offen ? "−" : "+"}</span></button></h3>
            <div id={`kapitel-${k.id}`} hidden={!offen} className={katalogStyles.einheiten}>
              {k.einheiten.map((e, einheitIndex) => {
                const erledigt = fertig.get(e.id);
                const naechste = e.id === naechsteEinheit?.id;
                return <button key={e.id} className={`${styles.unitButton} ${erledigt ? styles.unitDone : naechste ? styles.unitCurrent : ""}`} onClick={() => waehle(e.id)}>
                  <span className={styles.unitNode} aria-hidden="true">{erledigt ? "✓" : einheitIndex + 1}</span>
                  <span className={styles.unitCopy}><strong>{e.titel}</strong><small>{e.minuten} Minuten · {e.aufgabenIds.length} Kontrollaufgaben</small>{(erledigt || naechste) && <span className={styles.unitStatus}>{erledigt ? "Abgeschlossen" : "Dein nächster Schritt"}</span>}</span>
                  <span className={styles.unitArrow} aria-hidden="true">›</span>
                </button>;
              })}
            </div>
          </section>;
        })}
      </div>
    </>}
    {archiv.length > 0 && <details className="mt-7 rounded-2xl border p-4" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
      <summary className="min-h-11 cursor-pointer font-semibold">Frühere Notizen und Lernstände ({archiv.length})</summary>
      <p className="mt-3 max-w-prose text-sm" style={{ color: "var(--text-muted)" }}>Deine bisherigen Einträge bleiben erhalten. Hier findest du frühere Versuche, Einheiten und Fassungen. Überarbeitete Aufgaben haben einen eigenen Lernstand.</p>
      <ul className="mt-4 space-y-4">{archiv.map((a) => <li key={a.key} className="rounded-xl border p-4" style={{ borderColor: "var(--border)" }}>
        <h3 className="font-semibold">{einheiten.find((e) => e.id === a.einheitId)?.titel ?? getLektionen(lfId).find((l) => a.einheitId.startsWith(`${l.id}-e`))?.titel ?? "Frühere Lerneinheit"}</h3>
        <p className="break-words text-sm" style={{ color: "var(--text-muted)" }}>{a.einheitId} · Version {a.version}</p>
        <p className="mt-2 text-sm">Früherer Stand: {a.abgeschlossen ? "als bearbeitet abgeschlossen" : "angefangen"} · {a.ergebnisse.length} gespeicherte Kontrollantworten{a.selbstbewertung ? " · mit eigener Selbsteinschätzung" : ""}.</p>
        {a.archiviertAm && <p className="text-sm">Gesichert am {new Date(a.archiviertAm).toLocaleString("de-DE")}</p>}
        {a.hilfen.length > 0 && <p className="text-sm">{a.hilfen.includes("wiederholung") ? "Wiederholung nach Rückmeldung." : "Mit Lernhilfe oder Rückmeldung bearbeitet."}</p>}
        {a.ergebnisse.length > 0 && <ul className="mt-2 text-sm">{a.ergebnisse.map((r, index) => <li key={r.id}>Kontrollfrage {index + 1}: {({ richtig: "richtig", teilweise: "teilweise richtig", falsch: "noch üben" })[r.bewertung]}</li>)}</ul>}
        {a.notiz.trim() && <div className="mt-3"><h4 className="text-sm font-semibold">Deine frühere Notiz</h4><p className="mt-1 whitespace-pre-wrap break-words">{a.notiz}</p></div>}
      </li>)}</ul>
    </details>}
  </section>;
}

function Einheit({ kurs, einheit: e, zurueck, naechste, onWiederholung }: { kurs: LernCurriculum; einheit: LernEinheit; zurueck: () => void; naechste: () => void; onWiederholung: () => void }) {
  const [stand, setStand] = useState(() => kontrollfragenEinstieg(e, ladeKursStand(e), typeof window === "undefined" ? "" : window.location.search));
  const [fehler, setFehler] = useState("");
  const standRef = useRef(stand);
  const neustartLaeuft = useRef(false);
  const [wiederholungBusy, setWiederholungBusy] = useState(false);
  const { bewerte } = useProgress();
  const aufgaben = e.aufgabenIds.flatMap((id) => { const a = getAufgabe(id); return a ? [a] : []; });
  const quellen = getLektionen(kurs.lfId).filter((l) => e.lektionIds.includes(l.id));
  function speichern(aenderung: Partial<KursStand>) {
    const neu = { ...standRef.current, ...aenderung };
    standRef.current = neu;
    setStand(neu);
    try {
      appStorage.setItem(kursStandKey(e), JSON.stringify(neu));
      appStorage.setItem("lernwerkstatt-zuletzt-route", kursFortsetzungsRoute(kurs.lfId, e.id, neu.kontrollfragenDirekt));
    }
    catch { setFehler("Dein Entwurf konnte nicht gespeichert werden. Bitte den Lernspeicher prüfen."); }
  }
  useEffect(() => {
    try {
      appStorage.setItem(`lernwerkstatt-auswahl-${kurs.lfId}`,e.id);
      appStorage.setItem("lernwerkstatt-zuletzt",JSON.stringify({lfId:kurs.lfId,unitId:e.id}));
      appStorage.setItem("lernwerkstatt-zuletzt-route",kursFortsetzungsRoute(kurs.lfId,e.id,standRef.current.kontrollfragenDirekt));
      if (standRef.current.kontrollfragenDirekt) appStorage.setItem(kursStandKey(e),JSON.stringify(standRef.current));
      // An explicit question is an entry target. Remove it after applying it so
      // a reload resumes the subsequently saved question instead of rewinding.
      const url = new URL(window.location.href);
      if (url.searchParams.has("aufgabe")) {
        url.searchParams.delete("aufgabe");
        window.history.replaceState(null,"",`${url.pathname}${url.search}${url.hash}`);
      }
    } catch { /* Speicherfehler erscheinen in der gemeinsamen Statusanzeige. */ }
    const hilfe = () => {
      if (neustartLaeuft.current) return;
      const neu = { ...standRef.current, hilfen: [...new Set([...standRef.current.hilfen, "begriffshilfe"])] };
      standRef.current = neu; setStand(neu);
      try { appStorage.setItem(kursStandKey(e), JSON.stringify(neu)); } catch { /* Speicherfehler erscheinen in der gemeinsamen Statusanzeige. */ }
    };
    window.addEventListener("dachdecker:begriff", hilfe);
    return () => window.removeEventListener("dachdecker:begriff", hilfe);
  }, [e,kurs.lfId]);
  const aktuell = aufgaben[stand.kontrolleIndex];
  const ergebnis = aktuell && stand.ergebnisse.find((r) => r.id === aktuell.id);
  const anwendungUnsicher = !!e.aktivitaet && (!stand.aktivitaetGeprueft || !bewerteAktivitaet(e.aktivitaet, stand.aktivitaet).richtig);
  const begriffe = e.begriffe.flatMap((id) => { const b = getBegriff(id) ?? sucheBegriffe(id)[0]; return b ? [b] : []; });
  const anzeigePhase = stand.kontrollfragenDirekt ? 2 : stand.phase;
  function direkteFragen(oeffnen: boolean) {
    speichern({ kontrollfragenDirekt: oeffnen });
    const url = new URL(window.location.href);
    url.searchParams.delete("aufgabe");
    if (oeffnen) url.searchParams.set("schritt", "kontrollfragen");
    else url.searchParams.delete("schritt");
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    window.scrollTo({ top: 0 });
  }
  const phase = (n: number) => { direkteFragen(false); speichern({ phase: n, kontrollfragenDirekt: false }); };
  function aendereAktivitaet(antwort: AktivitaetAntwort) {
    const vorher = standRef.current;
    speichern({ aktivitaet: antwort, aktivitaetGeprueft: false, abgeschlossen: false,
      hilfen: vorher.aktivitaetGeprueft ? [...new Set([...vorher.hilfen, "aktivitaet-rueckmeldung"])] : vorher.hilfen });
  }
  function pruefeAktivitaet() {
    const vorher = standRef.current;
    if (!e.aktivitaet || vorher.aktivitaetGeprueft || !istAktivitaetVollstaendig(e.aktivitaet, vorher.aktivitaet)) return;
    const ergebnis = bewerteAktivitaet(e.aktivitaet, vorher.aktivitaet);
    speichern({ aktivitaetGeprueft: true });
    speichereLernsignal({ quelle: "fachwissen", aufgabeId: e.aktivitaet.id, lernzielId: e.id,
      richtig: ergebnis.richtig, kategorie: "fachwissen", hilfen: vorher.hilfen,
      route: `/lernen/${kurs.lfId}#${e.id}`, thema: e.titel });
  }
  async function wiederholen() {
    if (neustartLaeuft.current) return;
    neustartLaeuft.current = true;
    setWiederholungBusy(true);
    setFehler("");
    try {
      await wiederholeKursEinheit(e, standRef.current);
      const url = new URL(window.location.href);
      url.searchParams.delete("aufgabe");
      url.searchParams.delete("schritt");
      window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
      onWiederholung();
      window.scrollTo({ top: 0 });
    } catch {
      setFehler("Dein bisheriger Versuch bleibt erhalten. Die Wiederholung konnte noch nicht sicher gespeichert werden. Bitte den Lernspeicher prüfen und erneut versuchen.");
    } finally {
      neustartLaeuft.current = false;
      setWiederholungBusy(false);
    }
  }
  return <fieldset className="min-w-0" disabled={wiederholungBusy}>
    <button className="mb-5 min-h-11 underline" onClick={zurueck}>← Alle Kapitel</button>
    <header className={styles.unitHeader}>
      <div><span className={styles.unitEyebrow}><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg> Etwa {e.minuten} Minuten · Dein nächster Lernschritt</span><h2>{e.titel}</h2></div>
      <LearningArtwork variant={Math.max(0, kurs.kapitel.findIndex((k) => k.einheiten.some((u) => u.id === e.id)))} className={styles.unitHeaderArt} />
    </header>
    {stand.uebernommenAusVersion !== undefined && <p className="mb-5 rounded-xl border p-4 text-sm" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>Deine frühere Notiz aus Version {stand.uebernommenAusVersion} bleibt erhalten. Die überarbeiteten Aufgaben haben einen eigenen Lernstand; frühere Bewertungen findest du im Archiv unten.</p>}
    {stand.hilfen.includes("wiederholung") && <p className="mb-5 rounded-xl border p-4 text-sm" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>Du wiederholst diese Übung nach der Rückmeldung. Deine bisherigen Notizen und Ergebnisse findest du im Archiv unten. Diese Wiederholung zählt nicht als langfristiger Abruf.</p>}
    <div className={styles.goal}><svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="15" cy="17" r="11"/><circle cx="15" cy="17" r="6"/><path d="M15 17 28 4m-7 0h7v7" strokeLinecap="round"/></svg><p><strong>Dein Lernziel:</strong>{e.lernziel}</p></div>
    <FilmeZurEinheit id={e.id} />
    <ol className={styles.phases} aria-label="Schritte der Lerneinheit">{PHASEN.map((p, index) => <li key={p}><button aria-current={anzeigePhase === index ? "step" : undefined} disabled={index > stand.phase && !(stand.kontrollfragenDirekt && index === 2)} onClick={() => stand.kontrollfragenDirekt && index === 2 ? direkteFragen(true) : phase(index)}>{index + 1}. {p}</button></li>)}</ol>
    {fehler && <p role="alert" style={{ color: "var(--bad)" }}>{fehler}</p>}
    {anzeigePhase === 0 && <section className={`werkstatt-karte ${styles.reader}`}><h3>Kurz verstehen</h3><p className="mt-4 max-w-prose whitespace-pre-line text-lg leading-relaxed"><GlossarText text={e.textschritte[stand.textIndex]} /></p>{e.illustration && <LernSkizze illustration={e.illustration} />}{quellen[0]?.svg && !e.illustration && <figure className="my-5 rounded-xl border p-3" style={{borderColor:"var(--border)"}}><SafeSvg markup={quellen[0].svg} className="mx-auto max-w-xl [&_svg]:h-auto [&_svg]:max-w-full" /><figcaption className="mt-2 text-sm" style={{color:"var(--text-muted)"}}>Darstellung zum Quellenabschnitt „{quellen[0].titel}“</figcaption></figure>}<div className="mt-5 flex items-center justify-between gap-3"><span className="text-sm">Textschritt {stand.textIndex + 1} von {e.textschritte.length}</span><button className="hauptaktion" onClick={() => stand.textIndex < e.textschritte.length - 1 ? speichern({ textIndex: stand.textIndex + 1 }) : phase(1)}>{stand.textIndex < e.textschritte.length - 1 ? "Nächster Textschritt" : "Jetzt selbst erklären"}</button></div></section>}
    {anzeigePhase === 1 && <section className={`werkstatt-karte ${styles.reader}`}><h3>Aus dem Kopf erklären</h3><p>{e.abrufFrage}</p><label className="mt-4 block">Deine Erklärung (du kannst auch laut antworten)<textarea value={stand.notiz} onChange={(event) => speichern({ notiz: event.target.value })} className="mt-2 min-h-32 w-full rounded-xl border p-3" style={{ borderColor: "var(--border)", background: "var(--surface-2)" }} /></label>{!stand.verglichen ? <button className="hauptaktion mt-4" onClick={() => speichern({ verglichen: true })}>Mit der Musterantwort vergleichen</button> : <><div className="mt-5 rounded-xl p-4" style={{ background: "var(--accent-soft)" }}><h4 className="font-semibold">Musterantwort</h4><p><GlossarText text={e.abrufMuster} /></p></div><p>Wie gut passt deine erste Erklärung? Das ist deine Selbsteinschätzung.</p><div className="mt-3 flex flex-wrap gap-3">{([["richtig", "Sicher erklärt"], ["teilweise", "Teilweise erklärt"], ["falsch", "Noch unsicher"]] as const).map(([b, text]) => <button key={b} className="min-h-12 rounded-xl border p-3" aria-pressed={stand.selbstbewertung === b} onClick={() => speichern({ selbstbewertung: b })}>{text}</button>)}</div><button className="hauptaktion mt-5" disabled={!stand.selbstbewertung} onClick={() => phase(2)}>Zu den Kontrollfragen</button></>}</section>}
    {anzeigePhase === 2 && <section className={`werkstatt-karte ${styles.reader}`}><h3>Selbst beantworten</h3><p className="mb-5">Kontrollfrage {stand.kontrolleIndex + 1} von {aufgaben.length}. Nimm dir Zeit für eine eigene Antwort.</p>{aktuell ? <>{ergebnis ? <div role="status"><strong>Gespeicherte Rückmeldung: {ergebnis.bewertung === "richtig" ? "richtig" : ergebnis.bewertung === "teilweise" ? "teilweise richtig" : "noch üben"}</strong><Erklaerung text={aktuell.erklaerung} quelle={aktuell.quelle} /></div> : <AufgabenKontext.Provider value={e.id}><AufgabeSwitch key={aktuell.id} aufgabe={aktuell} onErgebnis={(b: Bewertung, kontext?: BewertungsKontext) => {
      if (stand.ergebnisse.some((r) => r.id === aktuell.id)) return;
      bewerte(aktuell.id, b, { ...kontext, nachErklaerung: true });
      speichereLernsignal({ quelle: "fachwissen", aufgabeId: aktuell.id, lernzielId: e.id, richtig: b === "richtig", selbstBewertet: kontext?.selbstBewertet === true, kategorie: "fachwissen", hilfen: [...stand.hilfen, ...(kontext?.mitHilfe ? ["auswahlhilfe"] : [])], route: `/lernen/${kurs.lfId}#${e.id}`, thema: e.titel });
      speichern({ ergebnisse: [...stand.ergebnisse, { id: aktuell.id, bewertung: b }] });
    }} /></AufgabenKontext.Provider>}{ergebnis && <button className="hauptaktion mt-5" onClick={() => stand.kontrolleIndex < aufgaben.length - 1 ? speichern({ kontrolleIndex: stand.kontrolleIndex + 1 }) : stand.kontrollfragenDirekt ? direkteFragen(false) : phase(3)}>{stand.kontrolleIndex < aufgaben.length - 1 ? "Nächste Kontrollfrage" : stand.kontrollfragenDirekt ? "Zur Lerneinheit" : "Jetzt anwenden"}</button>}</> : <button className="hauptaktion mt-5" onClick={() => phase(3)}>Zur Anwendung</button>}</section>}
    {anzeigePhase === 3 && <>{e.aktivitaet ? <AktivitaetsKarte aktivitaet={e.aktivitaet} antwort={stand.aktivitaet} geprueft={stand.aktivitaetGeprueft} onChange={aendereAktivitaet} onPruefen={pruefeAktivitaet} /> : <section className="werkstatt-karte"><h3>Auf die Baustelle übertragen</h3><p>Lies deine Erklärung noch einmal. Wo würde dir dieser Zusammenhang bei einer echten Aufgabe helfen? Ergänze ein konkretes Beispiel in deiner Notiz.</p><label className="mt-4 block">Mein Beispiel<textarea className="mt-2 min-h-28 w-full rounded-xl border p-3" value={stand.notiz} onChange={(event) => speichern({ notiz: event.target.value })} /></label></section>}{(!e.aktivitaet || stand.aktivitaetGeprueft) && <button className="hauptaktion mt-5" onClick={() => { speichern({ phase: 4, abgeschlossen: true }); }}>Einheit abschließen</button>}</>}
    {anzeigePhase === 4 && <section className={styles.success}>
      <LernIllustration motiv="erfolg" className={styles.successArt} />
      <span className={styles.chip}>✓ Einen Schritt weiter</span>
      <h3>Ein Lernschritt geschafft.</h3><p>{e.lernziel}</p>
      <div className={styles.successStats}><span><strong>{stand.ergebnisse.length}</strong> Kontrollfragen bearbeitet</span><span><strong>{anwendungUnsicher ? "↻" : "✓"}</strong> {e.aktivitaet ? anwendungUnsicher ? "Anwendung noch üben" : "Anwendung bearbeitet" : "Beispiel entwickelt"}</span></div>
      <p>{stand.ergebnisse.some((r) => r.bewertung !== "richtig") || stand.selbstbewertung !== "richtig" || anwendungUnsicher ? "Einige Antworten oder Schritte waren noch unsicher. Wiederhole den Zusammenhang und nutze die Tagesrunde für die nächsten fälligen Aufgaben." : "Du hast die Kontrollfragen bearbeitet. Ob der Zusammenhang auch später sitzt, zeigen deine nächsten Wiederholungen."}</p>
      <div className="mt-5 flex flex-wrap gap-3"><button type="button" className="hauptaktion" onClick={() => void wiederholen()}>{wiederholungBusy ? "Bisherigen Versuch sichern …" : "Diese Übung wiederholen"}</button><button className="min-h-11 rounded-xl border px-4 py-3" onClick={naechste}>Nächste Einheit →</button><Link className="inline-flex min-h-11 items-center underline" href="/heute">Später wiederholen</Link></div>
      <p className="text-sm">Ein abgeschlossener Lernschritt ist noch kein Nachweis langfristiger Beherrschung.</p>
    </section>}
    {stand.kontrollfragenDirekt && <button className="mt-4 min-h-11 underline" onClick={() => direkteFragen(false)}>← Zurück zu meinem Lernschritt</button>}
    <ThemenAngebote einheit={e} onUeben={() => direkteFragen(true)} />
    {begriffe.length > 0 && <section className="mt-5 rounded-xl border p-4" style={{ borderColor: "var(--border)" }} aria-label="Fachbegriffe der Einheit"><h3 className="font-semibold">Begriffe dieser Einheit</h3><div className="mt-3 flex flex-wrap gap-2">{begriffe.map((b) => <button key={b.id} className="min-h-11 rounded-lg border px-3" onClick={() => oeffneGlossarBegriff(b.id)}>{b.begriff}</button>)}</div></section>}
    <details className="mt-5 rounded-xl border p-4" style={{ borderColor: "var(--border)" }}><summary className="min-h-11 cursor-pointer font-semibold">Quellen, Tabellen und ausführliche Lektionen</summary><p className="text-sm">Eigene Lernaufbereitung auf Grundlage der folgenden vorhandenen Schulbuchabschnitte. Aufgaben-IDs bleiben erhalten; diese Einheit hat Version {e.version}.</p>{quellen.map((l) => <LektionCard key={l.id} lektion={l} />)}</details>
  </fieldset>;
}
