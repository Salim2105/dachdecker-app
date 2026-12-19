"use client";
import { useEffect, useRef, useState } from "react";
import { getCurriculum } from "@/lib/curriculum";
import { appStorage, refreshStorage } from "@/lib/lernSpeicher";
import { AktivitaetsKarte } from "@/components/AktivitaetsKarte";
import { bewerteAktivitaet } from "@/lib/aktivitaeten";
import { useBearbeitungsSperre } from "@/components/useBearbeitungsSperre";
import { LernLink } from "@/components/LernLink";
import {
  abgabe,
  leseMission,
  missionen,
  missionsKey,
  modellKey,
  modellNr,
  modelle,
  startMission,
  type Mission,
  type MissionStand,
} from "@/lib/spielpfad";
import css from "./Spielpfad.module.css";

type Auswahl = { lf: string; oeffne: (ziel: string) => void };
function lese(e: Mission) {
  try {
    return leseMission(e, appStorage.getItem(missionsKey(e)));
  } catch {
    return null;
  }
}
export function SpielEingang({ lf, oeffne }: Auswahl) {
  const alle = missionen(lf);
  const erledigt = alle.filter((e) => lese(e)?.abgeschlossen).length;
  return (
    <section className={css.start} aria-label="Neue Spiele">
      <button onClick={() => oeffne("werkplatz")}>
        <small>Interaktives Modell · 2 Aufträge</small>
        <strong>{modelle[lf]}</strong>
        <span>Werkplatz öffnen →</span>
      </button>
      <button onClick={() => oeffne("spielpfad")}>
        <small>
          {erledigt} von {alle.length} Missionen gelöst
        </small>
        <strong>Dein Spielpfad</strong>
        <progress value={erledigt} max={alle.length} aria-label="Gelöste Missionen" />
        <span>Kapitel wählen →</span>
      </button>
    </section>
  );
}
function Modell({ lf }: { lf: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [fehler, zeige] = useState(false);
  const [hoehe, setHoehe] = useState(680);
  const key = modellKey(lf);
  useEffect(() => {
    function empfange(e: MessageEvent) {
      if (e.origin !== location.origin || !frame.current || e.source !== frame.current.contentWindow) return;
      const m = e.data;
      if (m?.typ === "modellstartbild" && frame.current.getBoundingClientRect().top < 0)
        frame.current.scrollIntoView({block:"start"});
      if (m?.typ === "modellhoehe" && Number.isFinite(m.wert))
        setHoehe(Math.max(320, Math.min(4096, Math.ceil(m.wert) + 2)));
      if (m?.typ === "modellstand" && typeof m.json === "string" && m.json.length < 16000) {
        try {
          const x = JSON.parse(m.json);
          if (x.feld !== modellNr(lf) || !x.staende?.[x.feld]) return;
          appStorage.setItem(key, m.json);
          zeige(false);
        } catch {
          zeige(true);
        }
      }
    }
    window.addEventListener("message", empfange);
    return () => window.removeEventListener("message", empfange);
  }, [lf, key]);
  function laden() {
    try {
      const json = appStorage.getItem(key);
      if (json !== null && JSON.parse(json)?.feld !== modellNr(lf)) throw Error();
      frame.current?.contentWindow?.postMessage(
        { typ: "modellstart", json, font: parseFloat(getComputedStyle(document.documentElement).fontSize) },
        location.origin,
      );
    } catch {
      zeige(true);
    }
  }
  return (
    <>
      {fehler && (
        <p role="alert">
          Das Modell konnte den Spielstand nicht lesen oder speichern. Bitte prüfe die Sicherung.
        </p>
      )}
      <iframe
        ref={frame}
        onLoad={laden}
        title={modelle[lf]}
        height={hoehe}
        src={"/spielwerkstatt/modell.html#" + modellNr(lf)}
        className={css.modell}
      />
    </>
  );
}
function Karte({ lf, oeffne }: Auswahl) {
  const liste = missionen(lf),
    fortschritte = new Map(liste.map((e) => [e.id, lese(e)]));
  const naechste = liste.find((e) => !fortschritte.get(e.id)?.abgeschlossen);
  return (
    <>
      <h1>Dein Spielpfad</h1>
      <p>
        Baue Kapitel für Kapitel dein Dach auf. Für jede gelöste Mission kommt ein Stück hinzu. Du kannst
        überall einsteigen.
      </p>
      {naechste && (
        <button className="hauptaktion" onClick={() => oeffne("mission-" + naechste.id)}>
          Weiterspielen · {naechste.titel}
        </button>
      )}
      {getCurriculum(lf)?.kapitel.map((k, i) => {
        const n = k.einheiten.filter((e) => fortschritte.get(e.id)?.abgeschlossen).length;
        return (
          <details className={css.kap} key={k.id} open={k.einheiten.some((e) => e.id === naechste?.id)}>
            <summary>
              {i + 1} · {k.titel} ({n}/{k.einheiten.length})
            </summary>
            {k.einheiten.map((e) => {
              const s = fortschritte.get(e.id);
              return (
                <button key={e.id} onClick={() => oeffne("mission-" + e.id)}>
                  <b>{s?.abgeschlossen ? "✓" : s?.versuche ? "↻" : "○"}</b> {e.titel}
                  <small>
                    {!s
                      ? "Spielstand prüfen"
                      : s.selbst === "ueben"
                        ? "Noch üben"
                        : s.abgeschlossen
                          ? "Gelöst" + (s.tipp ? " mit Hilfe" : "")
                          : s.versuche
                            ? "Verbessern"
                            : "Spielen"}{" "}
                    →
                  </small>
                </button>
              );
            })}
          </details>
        );
      })}
    </>
  );
}
function Auftrag({ lf, e, oeffne }: Auswahl & { e: Mission }) {
  const [stand, setStand] = useState(() => lese(e));
  const [hinweis,zeigeHinweis]=useState(false);
  const [fehler, meldung] = useState(false);
  if (!stand)
    return (
      <p role="alert">
        Dieser Spielstand lässt sich nicht lesen. Er bleibt erhalten.{" "}
        <LernLink href="/fortschritt">Sicherung prüfen</LernLink>
      </p>
    );
  const s = stand,
    alle = missionen(lf),
    i = alle.findIndex((x) => x.id === e.id);
  const richtig = s.geprueft && bewerteAktivitaet(e.aktivitaet, s.antwort).richtig;
  function set(p: Partial<MissionStand>) {
    const neu = { ...s, ...p };
    setStand(neu);
    try {
      appStorage.setItem(missionsKey(e), JSON.stringify(neu));
      meldung(false);
    } catch {
      meldung(true);
    }
  }
  const typ = {
    zuordnen: "Paare finden",
    skizzenfehler: "Fehler entdecken",
    baustellenfall: "Fall entscheiden",
    reihenfolge: "Reihenfolge planen",
  };
  return (
    <>
      <div className={css.ober}>
        <div>
          <small>
            {typ[e.aktivitaet.typ]} · Mission {i + 1} von {alle.length}
          </small>
          <h1>{e.titel}</h1>
        </div>
        <svg viewBox="0 0 276 116" role="img" aria-label="Jede gelöste Mission deckt einen Abschnitt ein">
          <path d="M22 18H242L275 86H54Z" fill="#725141" />
          <path d="M54 86H275V110H54Z" fill="#f3d9aa" />
          <path d="M22 18L1 86V110H54V86Z" fill="#d3a579" />
          {alle.map((m, z) => {
            const erledigt = (z === i ? s : lese(m))?.abgeschlossen;
            return (
              <path
                className={erledigt ? css.belohnt : undefined}
                key={m.id}
                d="M0 0h9l32 65h-9Z"
                transform={`translate(${23 + (z * 220) / alle.length} 19)`}
                fill={erledigt ? "#ff9259" : z === i ? "#81ecd8" : "#415668"}
              />
            );
          })}
        </svg>
      </div>
      {fehler && <p role="alert">Bitte lass diesen Bereich offen. Das Speichern ist fehlgeschlagen.</p>}
      {!s.geprueft && (
        <button className={css.link} onClick={() => {zeigeHinweis(!hinweis); set({ tipp: true });}}>
          {hinweis ? "Lernhinweis schließen" : "Lernhinweis öffnen"}
        </button>
      )}
      {hinweis && !s.geprueft && <p className={css.info}>{e.textschritte[0]}</p>}
      <AktivitaetsKarte
        aktivitaet={e.aktivitaet}
        antwort={s.antwort}
        geprueft={s.geprueft}
        onChange={(antwort) => set({ antwort })}
        onPruefen={() => set(abgabe(e, s))}
      />
      {s.geprueft && (
        <div className={css.info}>
          <strong>
            {richtig ? (s.tipp ? "Gelöst mit Hilfe" : "Gelöst") : "Prüfe deine Entscheidung noch einmal"}
          </strong>
          {richtig && (
            <>
              <p>{e.abrufFrage}</p>
              <label>
                In eigenen Worten erklären
                <textarea
                  rows={2}
                  maxLength={1500}
                  value={s.erklaerung}
                  onChange={(event) => set({ erklaerung: event.target.value })}
                />
              </label>
              {!s.vergleich ? (
                <button
                  className={css.link}
                  disabled={!s.erklaerung.trim()}
                  onClick={() => set({ vergleich: true })}
                >
                  Mit dem Muster vergleichen
                </button>
              ) : (
                <>
                  <p>{e.abrufMuster}</p>
                  <small>Deine Selbsteinschätzung</small>
                  <div>
                    {(["sicher", "ueben"] as const).map((x) => (
                      <button
                        key={x}
                        className={css.link}
                        aria-pressed={x === s.selbst}
                        onClick={() => set({ selbst: x })}
                      >
                        {x === "sicher" ? "Kann ich erklären" : "Noch üben"}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
          <div className={css.row}>
            <button
              onClick={() =>
                set({
                  ...startMission(e),
                  versuche: s.versuche,
                  abgeschlossen: s.abgeschlossen,
                  tipp: true,
                  selbst: s.selbst,
                })
              }
              className={css.link}
            >
              Diese Mission wiederholen
            </button>
            {richtig && (
              <button
                className="hauptaktion"
                onClick={() => oeffne(alle[i + 1] ? "mission-" + alle[i + 1].id : "spielpfad")}
              >
                {alle[i + 1] ? "Nächste Mission →" : "Zum Spielpfad"}
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
export function Spielpfad({ lf, id, oeffne }: Auswahl & { id: string }) {
  const lock = useBearbeitungsSperre("dachdecker-lernspiele");
  const [status, setStatus] = useState("lädt");
  useEffect(() => {
    if (!["frei", "nicht-verfuegbar"].includes(lock.status)) return;
    let aktiv = true;
    void refreshStorage()
      .then(() => {
        if (!aktiv) return;
        appStorage.setItem("lernwerkstatt-zuletzt-route", `/lernen/${lf}/spiele#${id}`);
        setStatus(id);
      })
      .catch(() => {
        if (aktiv) setStatus("fehler");
      });
    return () => {
      aktiv = false;
    };
  }, [lock.status, id, lf]);
  const e = missionen(lf).find((x) => "mission-" + x.id === id);
  return (
    <div className={css.pfad}>
      <div className={css.row}>
        <button className={css.link} onClick={() => oeffne("")}>
          ← Alle Lernspiele
        </button>
        {id !== "spielpfad" && (
          <button className={css.link} onClick={() => oeffne("spielpfad")}>
            Zum Spielpfad
          </button>
        )}
      </div>
      {lock.status === "gesperrt" ? (
        <p role="alert">{lock.fehler}</p>
      ) : status !== id ? (
        <p>{status === "fehler" ? "Der Speicher ist nicht verfügbar." : "Spielstand wird geladen …"}</p>
      ) : id === "werkplatz" ? (
        <Modell lf={lf} />
      ) : e ? (
        <Auftrag key={id} lf={lf} e={e} oeffne={oeffne} />
      ) : (
        <Karte lf={lf} oeffne={oeffne} />
      )}
    </div>
  );
}
