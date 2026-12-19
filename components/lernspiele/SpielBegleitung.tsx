import { useState } from "react";
import type { SpielVariante } from "@/lib/lernspieleTypen";
import styles from "./Lernspiele.module.css";

function arbeitsschritte(v: SpielVariante): string[] {
  switch (v.art) {
    case "praxis": return v.schritte.map(s => s.titel);
    case "baustelle": return ["Zeige die freie Fahrspur und den Personenweg.", "Prüfe für jede Einrichtung, welche Fläche sie benötigt.", "Verfolge nach dem Abstellen beide Wege noch einmal."];
    case "sicherheit": return ["Untersuche die Bereiche einzeln.", "Unterscheide sichere Bereiche und Gefahrenstellen.", "Prüfe, welche Maßnahme die Gefahr beseitigt oder begrenzt."];
    case "plan": return [
      "Lies die Maßstabszahl und markiere, welche Länge gesucht ist.",
      v.gesucht === "real" ? "Multipliziere die Planlänge mit der Maßstabszahl." : "Rechne die Baulänge in Zentimeter um und teile durch die Maßstabszahl.",
      "Achte auf die Einheit am Eingabefeld und rechne zur Probe zurück.",
    ];
    case "winkel": return ["Suche die Grundlinie und ihre Endpunkte.", "Setze C auf die im Auftrag geforderte Seite.", "Kontrolliere die Seitenlängen und den Winkel im Messfeld."];
    case "kran": return ["Prüfe zuerst, ob Last und Zielausladung bekannt sind.", "Suche für die geforderte Ausladung den zulässigen Wert in der Tabelle.", "Vergleiche die Last mit dem Grenzwert. Kläre fehlende Werte vor dem Heben."];
    case "werkbank": return ["Lies die Funktion jedes Platzes.", "Ordne den passenden Bauteilen ihre Plätze zu.", "Kontrolliere die Übergänge der Bauteile."];
  }
}

/** Pro Auftrag neu öffnen. Der Hilfevermerk gehört zum Versuch und bleibt beim Ausblenden bestehen. */
export function SpielBegleitung({ variante, gesperrt, genutzt, dokumentieren }: {
  variante: SpielVariante;
  gesperrt: boolean;
  genutzt: boolean;
  dokumentieren: () => boolean;
}) {
  const [offen, zeigen] = useState(false);
  return <section className={styles.begleitung} aria-label="Arbeitsweise">
    <div role="group" aria-label="Unterstützung für diesen Auftrag">
      <button type="button" aria-pressed={!offen} onClick={() => zeigen(false)}>Selbst probieren</button>
      <button type="button" aria-pressed={offen} disabled={gesperrt} onClick={() => {
        if (genutzt || dokumentieren()) zeigen(true);
      }}>Mit Begleitung</button>
    </div>
    <small>{genutzt ? "Begleitung für diesen Auftrag als Hilfe vermerkt." : "Die Begleitung zählt als Hilfe für diesen Auftrag."}</small>
    {offen && <div className={styles.schritte} role="status">
      <strong>So gehst du vor</strong>
      <ol>{arbeitsschritte(variante).map((text, i) => <li key={i}>{text}</li>)}</ol>
      <p>{variante.hinweis}</p>
    </div>}
  </section>;
}
