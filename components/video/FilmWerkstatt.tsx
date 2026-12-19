"use client";
import { useEffect, useState } from "react";
import { DachBetrachter } from "@/components/dach3d/DachBetrachter";
import { WerkstattSzene } from "@/components/werkstatt/WerkstattSzene";
import { DACH_SCHICHTEN } from "@/lib/dach3dMedien";
import { auswahlFuerFilm, filmAuftrag } from "@/lib/filmWerkstatt";
import type { PraxisVideo } from "@/lib/praxisVideoTypen";
import css from "./FilmWerkstatt.module.css";

const schichten = [...DACH_SCHICHTEN];
type Auftrag = NonNullable<ReturnType<typeof filmAuftrag>>;

function Ansicht({ auftrag, index, fehler, vorschau }: { auftrag: Auftrag; index: number; fehler: boolean; vorschau: boolean }) {
  const [ruhig, setRuhig] = useState(true);
  useEffect(() => {
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!media) return;
    const wechseln = () => setRuhig(media.matches);
    wechseln();
    media.addEventListener?.("change", wechseln);
    return () => media.removeEventListener?.("change", wechseln);
  }, []);
  if (auftrag.typ === "handgriff") {
    const bild = auftrag.schritte[index];
    return <WerkstattSzene systemkarte={auftrag.einheit.systemkarte} szene={bild.szene}
      ansicht={bild.ansicht} schritt={index} />;
  }
  return <DachBetrachter eingebettet form={auftrag.form} deckung={auftrag.deckung}
    detailId={auftrag.detail.id} ansicht={auftrag.schritte[index].ansicht}
    phase={fehler ? "kontrolle" : vorschau ? "erkennen" : "montage"} schritt={index} schichten={schichten}
    kamera="nah" wasser={0} reduzierteBewegung={ruhig} fehler={fehler} onDetail={() => {}} />;
}

export default function FilmWerkstatt({ video }: { video: PraxisVideo }) {
  const auftrag = filmAuftrag(video);
  if (!auftrag) return <p>Für diesen Film fehlt noch eine Modellzuordnung.</p>;
  return <Runde key={video.id} auftrag={auftrag} filmId={video.id}/>;
}

function Runde({ auftrag, filmId }: { auftrag: Auftrag; filmId: string }) {
  const [begleitet, begleiten] = useState(false);
  const [hilfe, hilfeMerken] = useState(false);
  const [runde, neu] = useState(0);
  const [stand, setzen] = useState(0);
  const [gewaehlt, waehlen] = useState<number | null>(null);
  const [fehlerbild, vergleichen] = useState(false);
  const [versuche, zaehlen] = useState(0);
  const [rueckblick, zeigen] = useState(0);
  const schritte = auftrag.schritte;
  const fertig = stand === schritte.length;
  const index = fertig ? rueckblick : Math.max(0, stand - 1);
  const jetzt = schritte[index];
  const folge = auswahlFuerFilm(filmId, schritte.length, runde);
  function antwort(i: number) {
    if (fertig || i < stand) return;
    if (i !== stand) {
      waehlen(i);
      zaehlen(n => n + 1);
      return;
    }
    waehlen(null);
    zeigen(stand);
    setzen(stand + 1);
  }
  return <div className={css.rahmen}>
    <div className={css.kopf}>
      <strong>{auftrag.typ === "dach" ? "Montage am 3D-Modell" : "Handgriff am Schnittbild"}</strong>
      <span>{stand} von {schritte.length} Schritten</span>
    </div>
    <progress className={css.fortschritt} aria-label="Arbeitsschritte im Film" max={schritte.length} value={stand}/>
    <div className={css.modell}>
      <Ansicht key={runde} auftrag={auftrag} index={index} fehler={fehlerbild} vorschau={stand === 0}/>
    </div>
    <div className={css.innen}>
      {!fertig && <div className={css.aktionen} role="group" aria-label="Unterstützung">
        <button type="button" aria-pressed={!begleitet} onClick={() => begleiten(false)}>Selbst probieren</button>
        <button type="button" aria-pressed={begleitet} onClick={() => { begleiten(true); hilfeMerken(true); }}>Mit Begleitung</button>
      </div>}
      <div role="status" aria-atomic="true">
        {stand > 0 && !fehlerbild && <p><strong>{jetzt.titel}</strong> · {jetzt.kontrolle}</p>}
        {gewaehlt !== null && <p className={css.korrektur}>„{schritte[gewaehlt].titel}“ kommt im gezeigten Ablauf später. {schritte[stand].warum}</p>}
        {!fertig && begleitet && <p><strong>Hinweis</strong> · {schritte[stand].handlung}</p>}
        {fertig && <p>Reihenfolge vollständig · {hilfe ? "mit Begleitung" : "ohne Begleitung"} · {versuche} {versuche === 1 ? "Korrektur" : "Korrekturen"}</p>}
      </div>
      {!fertig ? <>
        <h3>{stand ? "Was kommt als Nächstes?" : "Womit beginnst du im gezeigten Ablauf?"}</h3>
        <div className={css.auswahl}>
          {folge.map(i => <button key={i} type="button" disabled={i < stand} onClick={() => antwort(i)}>
            <span>{i < stand ? i + 1 : "＋"}</span>{schritte[i].titel}
          </button>)}
        </div>
      </> : <>
        <div className={css.aktionen}>
          {schritte.map((s, i) => <button type="button" key={s.id} aria-pressed={!fehlerbild && i === index}
            onClick={() => { zeigen(i); vergleichen(false); }}>Schritt {i + 1}</button>)}
          {auftrag.typ === "dach" && <button type="button" aria-pressed={fehlerbild}
            onClick={() => vergleichen(!fehlerbild)}>{fehlerbild ? "Zum Aufbau" : "Fehlerbild vergleichen"}</button>}
        </div>
        {fehlerbild && auftrag.typ === "dach" && <details className={css.fehler}>
          <summary>Wo liegt der Fehler? Auflösung zeigen</summary>
          <p>{auftrag.detail.kontrolle.fehler}</p><p>{auftrag.detail.kontrolle.korrektur}</p>
        </details>}
        <button type="button" onClick={() => {
          setzen(0); zeigen(0); neu(n => n + 1); vergleichen(false); zaehlen(0); hilfeMerken(begleitet);
        }}>Erneut üben</button>
      </>}
      <small>Freie Übung zum Film. Sie ändert keine Prüfungsnote. Beim Schließen endet die Runde.</small>
    </div>
  </div>;
}
