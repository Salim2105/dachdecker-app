import { bauzustand } from "@/lib/lf07Montage";
import { useState } from "react";
import { stellen, type werkstueckFuer } from "@/lib/lf07Werkstueck";
import styles from "./Werkstueck.module.css";

type Daten = NonNullable<ReturnType<typeof werkstueckFuer>>;
const zahl = (n?: number) => n === undefined ? "offen" : n.toLocaleString("de-DE");

export function Werkstueck({ daten, index, gesperrt, waehle, wechsel, stoerung, umschalten, laubversuch, getestet }: {
  daten: Daten; index: number; gesperrt: boolean; waehle: (ref: boolean) => void; wechsel: (index: number) => void;
  laubversuch: (wert: number) => void;
  stoerung: boolean; umschalten: (an: boolean) => void; getestet: boolean;
}) {
  const [verdacht, vermute] = useState<number | null>(null);
  const { aufbau: a, referenz, fehler, plan } = daten;
  const bau=bauzustand(a);
  const letzte = index === 7;
  const werte = [
    zahl(a.flaeche) + " m²", zahl(a.zufluss) + " l/s", a.material === 3 ? zahl(a.halterachse)+" m" : "offen",
    zahl(a.gefaelle) + " mm", !a.rinne ? "ausgebaut" : !a.sitz ? "lose" : zahl(a.winkel)+"°",
    a.montage && !bau.stutzen ? "auf Ablage" : zahl(a.stutzen) + " m",
    a.montage && !bau.rohr ? "auf Ablage" : zahl(a.rohr)+" m · "+zahl(a.lot)+"°",
  ];
  return <section className={styles.feld} aria-label="Dein Werkstück">
    <div className={styles.kopf}>
      <strong>{plan.ort} · {referenz ? "Referenzaufbau" : "Mein Werkstück"}</strong>
      {index>0 && <div role="group" aria-label="Aufbau für die Vorarbeiten">
        <button type="button" disabled={gesperrt} aria-pressed={!referenz} onClick={()=>waehle(false)}>Mein Aufbau</button>
        <button type="button" disabled={gesperrt} aria-pressed={referenz} onClick={()=>waehle(true)}>Referenz · Hilfe</button>
      </div>}
    </div>
    {index>0 && <p>{referenz ? "Für diese Mission sind die Vorarbeiten nach Plan eingesetzt. Deine Eingaben bleiben erhalten. Die Hilfe ist vermerkt." :
      "Die Werte kommen aus deinen bisherigen Eingaben. Wähle eine Station zum Nacharbeiten. Die Referenz ersetzt frühere Schritte nur hier und zählt als Hilfe."}</p>}
    <div className={styles.werte}>
      {stellen.slice(0,index+1).map((text,n)=><button key={text} type="button" disabled={gesperrt}
        aria-current={index===n?"step":undefined} onClick={()=>wechsel(n)}>
        {text}<b>{daten.ungueltig.includes(n) ? "Eingabe offen" : werte[n]}</b>
      </button>)}
    </div>
    {a.montage?.mitRohr && <p>Am Modell · {Number(bau.oben)+Number(bau.unten)}/2 Bögen · {bau.rohr ? a.verbunden ? "Muffe verbunden" : "Muffe offen" : "Rohr auf Ablage"} · {bau.schellen.filter(Boolean).length}/2 Schellen</p>}
    {index===1 && <p>Kontrollrechnung mit Planfläche. Dein Aufmaß bleibt sichtbar und wird hier nicht erneut bewertet.</p>}
    {index>=2 && <p>Leistung des gewählten Sets · {zahl(daten.leistung)}{daten.leistung ? " l/s" : ""}. Die Regenmenge folgt der Planfläche und der Regenspende.</p>}
    {index>1 && !letzte && !referenz && fehler.length>0 &&
      <p role="status">Prüfe deine Vorarbeiten in Mission {fehler.map(n=>n+1).join(", ")}. Frühere Fehler zählen hier nicht erneut.</p>}
    {letzte && <>
      <div role="group" aria-label="Regenversuch">
        <button type="button" aria-pressed={!stoerung} onClick={()=>umschalten(false)}>Anlage prüfen</button>
        <button type="button" aria-pressed={stoerung} onClick={()=>umschalten(true)}>Störfall üben</button>
      </div>
      {!stoerung && a.montage && <>
        <p>Laubversuch · Wähle eine Stelle von links nach rechts und beobachte den Rückstau. Der Versuch ändert weder deine Montage noch deine Bewertung.</p>
        <div role="group" aria-label="Laubversuch">
          {[0,1,2,4,8].map((wert,n)=><button key={wert} type="button" aria-pressed={a.laub===wert}
            onClick={()=>laubversuch(wert)}>{n ? "Stelle "+n : "Ohne Laub"}</button>)}
        </div>
      </>}
      {stoerung && fehler.length>0 && <p>Fehler im eigenen Aufbau können den Störfall verdecken. Mit „Referenz · Hilfe“ kannst du die Ursache einzeln untersuchen.</p>}
      {stoerung ? <p>Zusätzlicher Fehler im Modell. Die Fragen unter der Bühne beziehen sich auf diesen Störfall. Die Reparatur ändert keine frühere Eingabe.</p>
        : a.laub ? <p role="status">{getestet ? daten.pruefung.fehler+" Wähle „Ohne Laub“ für die eigene Diagnose." : "Starte die Regenprobe und beobachte, wo das Wasser austritt."}</p>
        : !getestet ? <p>Starte die Regenprobe. Wo weicht deine Anlage vom Plan ab?</p>
        : <>
          <p>Wähle einen Prüfpunkt oder bestätige einen störungsfreien Aufbau.</p>
          <div role="group" aria-label="Eigene Diagnose">
            {[...stellen,"Alles in Ordnung"].map((titel,n)=><button key={titel} type="button"
              aria-pressed={verdacht===n} onClick={()=>vermute(n)}>{titel}</button>)}
          </div>
          {verdacht!==null && <p role="status">{fehler.length===0 ?
            (verdacht===7 ? "Richtig. " : "")+"Deine Anlage entspricht dem Plan. Wechsle jetzt zum Störfall." :
            (fehler.includes(verdacht) ? "Richtig erkannt. " : "Prüfe noch einmal. ")+"Abweichungen bei "+fehler.map(n=>stellen[n]).join(", ")+". "+(daten.pruefung.fehler ?? "Vergleiche deine Angaben mit dem Plan.")}</p>}
          {verdacht!==null && fehler.length>0 && <button type="button" onClick={()=>wechsel(fehler[0])}>
            {stellen[fehler[0]]} nacharbeiten →</button>}
        </>}
    </>}
  </section>;
}
