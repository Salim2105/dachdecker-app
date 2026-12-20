import { getLernspiel } from "@/lib/lernspieleInhalte";
import { parseLernspielStand } from "@/lib/lernspieleStand";
import type { LernspielDefinition, LernspielStand } from "@/lib/lernspieleTypen";
import { appStorage } from "@/lib/lernSpeicher";
import { lernspielSignaleKey, leseLernsignale, parseLernspielSignalSpeicher, type LernSignal } from "@/lib/lerndiagnose";

// Die Aufgabenfassungen 1 bis 3 speicherten acht feste Lernziel-IDs.
// Bereits abgegebene Lösungen behalten genau diese Zuordnung.
const historischeZiele = ["03-e02","03-e03","01-e01","05-e01","02-e02","05-e03","01-e02","06-e03"].map(k=>"lf07-k"+k);
function bekannteZiele(d: LernspielDefinition, aktuell: LernspielDefinition) {
  const ziele = d.id==="lf07-regen" && d.version<=3 ? historischeZiele : aktuell.einheitIds;
  return JSON.stringify(d.einheitIds)===JSON.stringify(ziele);
}

export function auftragsziel(d: LernspielDefinition, index: number) {
  return d.einheitIds[d.id==="lf07-regen" ? index : 0];
}

export const LERNSPIEL_NACHWEISE_SYNC_KEY = "lernspiel-nachweise-verarbeitet-v1";

function synchronisierteIds(): string[] {
  const raw = appStorage.getItem(LERNSPIEL_NACHWEISE_SYNC_KEY);
  if (raw === null) return [];
  try {
    const s: unknown = JSON.parse(raw);
    if (s && typeof s === "object" && !Array.isArray(s)) {
      const v = s as Record<string, unknown>;
      if (v.version === 1 && Array.isArray(v.ids) && v.ids.length <= 100000 &&
        v.ids.every(id => typeof id === "string" && id.length > 0 && id.length < 2000) && new Set(v.ids).size === v.ids.length) return v.ids;
    }
  } catch { /* Retain damaged synchronization data for the user's backup. */ }
  throw new Error("Die Auswertung der Lernspiele ist nicht lesbar. Bitte zuerst eine vollständige Sicherung erstellen.");
}

/** Replay actual frozen game submissions, including first errors, exactly once.
 * A game submission never answers a different daily picture question and never
 * awards practical competency or changes the Fachwissen counters.
 */
export function syncLernspielNachweise(s: LernspielStand): void {
  const stand = parseLernspielStand(JSON.stringify(s));
  const registriert = stand && getLernspiel(stand.definition.id);
  if (!stand || !registriert || stand.definition.art !== registriert.art ||
    !bekannteZiele(stand.definition,registriert)) {
    throw new Error("Der Lernspielstand ist unvollständig oder keinem bekannten Lernspiel zugeordnet.");
  }
  const key = lernspielSignaleKey(stand.definition.id), raw = appStorage.getItem(key);
  const journal = raw === null ? { version: 1 as const, ids: [], signale: [] } : parseLernspielSignalSpeicher(raw);
  if (!journal) throw new Error("Die Auswertung dieses Lernspiels ist nicht lesbar und bleibt erhalten. Bitte zuerst eine vollständige Sicherung erstellen.");
  // Previous app editions used the global marker and diagnosis. Keep both
  // byte-for-byte; only new events enter this game's independent journal.
  const bekannt = new Set([...synchronisierteIds(), ...journal.ids]), signale: LernSignal[] = [];
  for (const [index, auftrag] of stand.definition.auftraege.entries()) {
    const variante = auftrag.varianten[stand.variante];
    for (const abgabe of stand.abgaben[auftrag.id] ?? []) {
      const id = `lernspiel:${abgabe.id}`;
      if (bekannt.has(id)) continue;
      signale.push({
        id, am: abgabe.am, quelle: "projekt", aufgabeId: variante.id,
        lernzielId: auftragsziel(stand.definition,index), richtig: abgabe.ergebnis.richtig,
        kategorie: ["plan", "winkel"].includes(stand.definition.art) ? "rechenweg" : stand.definition.art === "baustelle" ? "ablauf" : "fachwissen",
        hilfen: [...abgabe.hilfen, ...(abgabe.nachErklaerung ? ["direkt-nach-erklaerung"] : [])],
        route: `/lernen/${stand.definition.lfId}/spiele#${stand.definition.id}`,
        thema: `Lernspiel: ${stand.definition.titel} · ${auftrag.titel}`,
        hinweis: abgabe.ergebnis.richtig
          ? "Den Schulauftrag gelöst. Wiederhole den Zusammenhang später an einer neuen Aufgabe."
          : variante.erklaerung.slice(0, 1200),
      });
      bekannt.add(id);
    }
  }
  if (!signale.length) return;
  const ids = [...journal.ids, ...signale.map(s => s.id)];
  if (ids.length > 100000) throw new Error("Dieser Lernspielstand enthält sehr viele Auswertungen. Bitte zuerst eine vollständige Sicherung erstellen.");
  // Signal history and its durable dedupe IDs commit in the same string write.
  appStorage.setItem(key, JSON.stringify({ version: 1, ids, signale: leseLernsignale(JSON.stringify([...journal.signale, ...signale])) }));
}
