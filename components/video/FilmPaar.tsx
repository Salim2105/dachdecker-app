"use client";

import { useEffect, useState } from "react";
import { KapitelPlayer } from "./LernvideoKurs";
import { appStorage } from "@/lib/lernSpeicher";
import {
  leseLernvideoKatalog,
  leseVideostand,
  videoZeit,
  type Lernvideo,
  type LernvideoStand,
} from "@/lib/lernvideo";
import styles from "./FilmPaar.module.css";

type Bereich = "bildtraining" | "zeichnen" | "werkstatt" | "dach" | "projekte" | "praxis" | "rechner";
type Props = {
  bereich: Bereich;
  ziel: string;
  versucht: boolean;
  onHilfe?: (art: string) => boolean | void;
};
type Paar = { a: Lernvideo; b: Lernvideo };
let katalog: Promise<Map<string, Paar>> | undefined;

export function gruppiereFilme(videos: Lernvideo[]) {
  const paare = new Map<string, Partial<Paar>>();
  for (const film of videos) {
    const key = film.einheitId;
    const rolle = film.kapitelId;
    if (!key || (rolle !== "a" && rolle !== "b")) throw new Error("Unbekannte Videozuordnung.");
    const paar = paare.get(key) ?? {};
    if (paar[rolle]) throw new Error("Doppelte Videozuordnung.");
    paar[rolle] = film;
    paare.set(key, paar);
  }
  const komplett = new Map<string, Paar>();
  for (const [id, { a, b }] of paare) {
    if (!a || !b) throw new Error("Unvollständiges Filmpaar.");
    komplett.set(id, { a, b });
  }
  return komplett;
}

async function lesen() {
  const res = await fetch("/__lernvideo/filmpaare/katalog.json", { cache: "no-store" });
  if (res.status === 404) return new Map<string, Paar>();
  if (!res.ok) throw new Error("Katalog konnte nicht geladen werden.");
  return gruppiereFilme(leseLernvideoKatalog(await res.json(), "filmpaare"));
}

export function FilmPaar(props: Props) {
  const [liste, setzen] = useState<Map<string, Paar> | null>(null);
  const [fehler, meldung] = useState(false);
  useEffect(() => {
    if (window.dachdeckerDesktop?.platform !== "darwin") return;
    let aktiv = true;
    katalog ??= lesen();
    katalog.then(
      (daten) => {
        if (aktiv) setzen(daten);
      },
      () => {
        katalog = undefined;
        if (aktiv) meldung(true);
      },
    );
    return () => {
      aktiv = false;
    };
  }, []);
  const id = props.bereich + ":" + props.ziel;
  const paar = liste?.get(id);
  if (fehler)
    return <p role="alert">Die lokalen Lernfilme sind gerade nicht verfügbar. Du kannst weiterüben.</p>;
  return paar ? <FilmAuswahl key={id + ":" + String(props.versucht)} {...props} paar={paar} /> : null;
}

function fortschritt(film: Lernvideo) {
  return leseVideostand(appStorage.getItem("lernvideo-stand-filmpaare-" + film.id), film.dauer);
}

function merkzeichen(stand: LernvideoStand) {
  if (stand.abgeschlossen) return " · ✓ Angesehen";
  return stand.position > 0 ? " · Weiter bei " + videoZeit(stand.position) : "";
}

function FilmAuswahl({ paar, versucht, onHilfe, bereich }: Props & { paar: Paar }) {
  const [wahl, waehlen] = useState<"a" | "b" | null>(null);
  const [tempo, setTempo] = useState(1);
  const [fehler, meldung] = useState(false);
  const [staende, setStaende] = useState(() => ({ a: fortschritt(paar.a), b: fortschritt(paar.b) }));
  const video = wahl && paar[wahl];
  const hilfe = !versucht && bereich !== "rechner";
  function oeffnen(rolle: "a" | "b") {
    try {
      if (hilfe && onHilfe?.("video:" + paar[rolle].id) === false) {
        meldung(true);
        return;
      }
      meldung(false);
      waehlen(rolle);
    } catch {
      meldung(true);
    }
  }
  return (
    <details
      className={styles.paar}
      onToggle={(e) => {
        if (!e.currentTarget.open) waehlen(null);
      }}
    >
      <summary>
        Lernvideos zum Thema{" "}
        <span>
          {videoZeit(paar.a.dauer)} + {videoZeit(paar.b.dauer)}
        </span>
      </summary>
      <div className={styles.inhalt}>
        <p>
          {hilfe
            ? "Beide Filme zählen vor deiner Abgabe als Hilfe. Probier die Aufgabe vor Film B selbst."
            : "Vergleiche deinen Weg mit den beiden Filmen."}
        </p>
        <div className={styles.auswahl}>
          <button type="button" aria-pressed={wahl === "a"} onClick={() => oeffnen("a")}>
            A · Vormachen{merkzeichen(staende.a)}
          </button>
          <button type="button" aria-pressed={wahl === "b"} onClick={() => oeffnen("b")}>
            {hilfe ? "B · Als Lösungshilfe öffnen" : "B · Fehleranalyse"}
            {merkzeichen(staende.b)}
          </button>
        </div>
        {fehler && (
          <p role="alert">
            Die Hilfe konnte nicht eingetragen werden. Prüfe deinen Speicher und das aktive Fenster.
          </p>
        )}
        {video && wahl && (
          <>
            <strong>{video.titel}</strong>
            <KapitelPlayer
              key={video.id}
              video={video}
              tempo={tempo}
              beiTempo={setTempo}
              beiStand={(neu) => setStaende((alt) => ({ ...alt, [wahl]: neu }))}
              anfang={staende[wahl]}
            />
            <button className={styles.schliessen} type="button" onClick={() => waehlen(null)}>
              Film schließen
            </button>
          </>
        )}
        <small>Private Vorschau · Fachliche Freigabe offen</small>
      </div>
    </details>
  );
}
