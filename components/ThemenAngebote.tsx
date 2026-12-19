"use client";
import type { LernEinheit } from "@/lib/curriculum";
import { themenAngeboteFuer } from "@/lib/themenVerknuepfungen";
import { spielpfadZiel } from "@/lib/spielpfad";
import { LernLink } from "@/components/LernLink";
import styles from "./ThemenAngebote.module.css";

export function ThemenAngebote({ einheit, onUeben }: { einheit: LernEinheit; onUeben: () => void }) {
  const angebote = themenAngeboteFuer(einheit);
  const mission = spielpfadZiel(einheit.id);
  return <details className={styles.angebote}>
    <summary>Passend zu diesem Thema <span aria-hidden="true">＋</span></summary>
    <p>Wähle, wie du den Zusammenhang vertiefen möchtest.</p>
    <ul>
      {einheit.aufgabenIds.length > 0 && <li><button type="button" onClick={onUeben}><small>Übung</small><strong>Kontrollfragen üben</strong><span>{einheit.aufgabenIds.length} passende Aufgaben · Deine bisherigen Antworten bleiben erhalten.</span></button></li>}
      {mission && <li><LernLink href={mission}><small>Spielpfad</small><strong>Diese Einheit selbst ausprobieren</strong><span>{einheit.lernziel}</span></LernLink></li>}
      {angebote.map(a => <li key={`${a.art}:${a.id}`}><LernLink href={a.href}><small>{a.art}</small><strong>{a.titel}</strong><span>{a.beschreibung}</span></LernLink></li>)}
    </ul>
  </details>;
}
