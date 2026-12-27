import { ANSCHLUSS, bauzustand, teilWechsel } from "@/lib/lf07Montage";
import type { RinnenSituation } from "@/lib/lernspieleRinne";
import styles from "./RohrBedienung.module.css";

export function RohrBedienung({ aufbau, setzen }: { aufbau: RinnenSituation; setzen: (n:number)=>void }) {
  const m = aufbau.montage!;
  const bau = bauzustand(aufbau);
  const fehlt = !bau.traeger ? "Lege zuerst die Rinne ein und sichere sie in Auftrag 5."
    : !m.mitRohr && m.achseOffen ? "Zeichne am Maßband die Achse an oder gib die Stutzenposition ein."
    : !m.mitRohr && (m.schnitt ?? 3) !== 3 ? "Stelle die Öffnung her und entgrate die Schnittkante."
    : m.mitRohr && !bau.bereit ? "Kontrolliere Sitz und Richtung des Stutzens in Auftrag 6." : null;
  const knoepfe = m.mitRohr ? ANSCHLUSS : [["Stutzen ansetzen","Stutzen abnehmen"]];
  return <div className={styles.werkzeug}>
    {fehlt && <p role="status">{fehlt} {(!bau.traeger || m.mitRohr) && "Alternativ kannst du oben die Referenz als Hilfe wählen."} Die Teile bleiben auf der Ablage.</p>}
    {!fehlt && <small>Ziehe das Teil am Pfeil frei zum Ring. Beim Häkchen loslassen. Ein Kreispfeil zeigt einen verfehlten Anschluss. Der Ring folgt deinem gewählten Maß. Prüfe den Sitz anschließend am Modell. Du kannst auch direkt antippen.</small>}
    {knoepfe.map(([ein,aus],i)=>{
      const sitzt = m.mitRohr ? Boolean(m.teile & (1<<i)) : m.angesetzt;
      const neu = m.mitRohr ? teilWechsel(m.teile,i) : Number(!sitzt);
      return <button type="button" key={ein} aria-pressed={sitzt} onClick={()=>setzen(neu)}
        disabled={(!sitzt && !!fehlt) || (m.mitRohr && neu===m.teile)}>
        <span aria-hidden="true">{sitzt?"✓":i+1}</span>{sitzt?aus:ein}
      </button>;
    })}
    {m.mitRohr && <small>Beim Abnehmen gehen daran befestigte Teile mit zurück auf den Materialplatz. Beide Schellen sind am Schulmodell erforderlich.</small>}
  </div>;
}
