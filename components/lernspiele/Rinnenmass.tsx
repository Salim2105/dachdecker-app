"use client";

import { useState } from "react";
import { anrissX, BAND_DM, meter, mitRinnenband, type Rinnenband } from "@/lib/lf07Anriss";
import { bauzustand } from "@/lib/lf07Montage";
import type { SpielBuehneProps } from "@/lib/lernspieleTypen";
import styles from "./Rinnenmass.module.css";

// Das Ausziehen ist eine Vorschau. Erst das Anzeichnen erzeugt genau
// einen Schritt im Verlauf und einen neuen Wert am eigenen Werkstück.
export function useRinnenmass(props: SpielBuehneProps) {
  const s = props.werkstueck;
  const raw = props.antwort.werte.stutzen;
  const [entwurf, zeichne] = useState<{ basis: string; dm: number } | null>(null);
  if (!s?.montage || !mitRinnenband(props.variante) || !bauzustand(s).traeger) return null;
  const offen = s.montage.achseOffen;
  const messen = offen || (entwurf && entwurf.basis === raw);
  const dm = entwurf?.basis === raw ? entwurf.dm : 0;
  // Die 3D-Ansicht wird zeitversetzt gezeichnet. Schnelle Tastenfolgen
  // beziehen sich immer auf den letzten Stand des Bandes.
  const einstellen: Rinnenband["einstellen"] = wert => zeichne(alt => {
    const vorher = alt?.basis === raw ? alt.dm : 0;
    const n = typeof wert === "function" ? wert(vorher) : wert;
    const neu = Math.max(0, Math.min(BAND_DM, Math.round(n)));
    return alt?.basis === raw && neu === vorher ? alt : { basis: raw, dm: neu };
  });
  const band: Rinnenband | undefined = messen ? { dm, einstellen } : undefined;
  const x = anrissX(dm);
  const markieren = () => {
    if (x === null) return;
    props.onAktion({ typ: "wert", feld: "stutzen", wert: String(x) });
    zeichne(null);
  };
  return {
    band,
    werkzeug: (
      <section className={styles.leiste} aria-label="Stutzenachse anzeichnen">
        {band ? <>
          <div className={styles.kopf}>
            <strong>Von der rechten Kante</strong>
            <output aria-label="Abstand vom rechten Rand">{meter(dm / 10)}</output>
          </div>
          <div className={styles.band}>
            <button type="button" aria-label="Band 10 cm weiter ausziehen" disabled={dm === BAND_DM} onClick={() => einstellen(n => n + 1)}>+</button>
            <input type="range" dir="rtl" aria-label="Maßband an der Rinne" min={0} max={BAND_DM} step={1}
              value={dm} aria-valuetext={meter(dm / 10)} onChange={e => einstellen(e.target.valueAsNumber)} />
            <button type="button" aria-label="Band 10 cm einziehen" disabled={!dm} onClick={() => einstellen(n => n - 1)}>−</button>
          </div>
          <div className={styles.aktion}>
            <button type="button" className={styles.stift} disabled={x === null} onClick={markieren}>Achse anzeichnen</button>
            {!offen && <button type="button" onClick={() => zeichne(null)}>Abbrechen</button>}
          </div>
          <p>{props.variante.gegeben[0]}</p>
          <p>Ziehe den gelben Griff an der Rinne nach links. Ein kleiner Strich entspricht 10 cm.</p>
          {x === null && <p>Im Schulmodell kannst du zwischen 1 und 5 m vom rechten Rand anzeichnen.</p>}
          {!offen && <p>Der bisherige Anriss bleibt bis zum Anzeichnen erhalten. Bei einem neuen Maß beginnt der Zuschnitt auf einem frischen Übungsprofil.</p>}
        </> : <>
          <div className={styles.kopf}>
            <strong>Anriss bei x = {meter(s.stutzen)}</strong>
            <button type="button" onClick={() => einstellen(0)}>Neu messen</button>
          </div>
          <p>3,00 m − {meter(3 - s.stutzen)} = {meter(s.stutzen)}. Prüfe deinen Anriss am Plan.</p>
        </>}
      </section>
    ),
  };
}
