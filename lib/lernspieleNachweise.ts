import { getLernspiel } from "@/lib/lernspieleInhalte";
import { parseLernspielStand } from "@/lib/lernspieleStand";
import type { LernspielDefinition, LernspielStand } from "@/lib/lernspieleTypen";
import { appStorage } from "@/lib/lernSpeicher";
import { lernspielSignaleKey, leseLernsignale, parseLernspielSignalSpeicher, type LernSignal } from "@/lib/lerndiagnose";

// Die Aufgabenfassungen 1 bis 3 speicherten acht feste Lernziel-IDs.
// Bereits abgegebene Lösungen behalten genau diese Zuordnung.
const historischeZiele = ["03-e02","03-e03","01-e01","05-e01","02-e02","05-e03","01-e02","06-e03"].map(k=>"lf07-k"+k);

// Eingefrorene Praxisversuche bis dev.8 wurden vollständig der ersten Einheit
// zugerechnet. Ein späterer Import darf ihre Diagnose nicht rückwirkend ändern.
const frueherePraxis: Record<string, { bis: number; ids: string[] }> = {
  "lf02-praxis": { bis: 2, ids: ["lf02-l06-e01", "lf02-l01-e01", "lf02-l08-e01"] },
  "lf03-praxis": { bis: 3, ids: ["lf03-l03-e01", "lf03-l04-e01", "lf03-l11-e01"] },
  "lf04-praxis": { bis: 3, ids: ["lf04-l04-e01", "lf04-l03-e01", "lf04-l11-e01"] },
  "lf05-praxis": { bis: 3, ids: ["lf05-l08-e01", "lf05-l03-e01", "lf05-l04-e01"] },
  "lf06-praxis": { bis: 2, ids: ["lf06-l06-e01", "lf06-l05-e01", "lf06-l12-e01"] },
  "lf07-praxis": { bis: 2, ids: ["lf07-k01-e01", "lf07-k05-e01", "lf07-k01-e03"] },
  "lf08-praxis": { bis: 2, ids: ["lf08-l01-e01", "lf08-l08-e01", "lf08-l04-e01"] },
  "lf09-praxis": { bis: 2, ids: ["lf09-l03-e01", "lf09-l04-e01", "lf09-l11-e01"] },
  "lf10-praxis": { bis: 2, ids: ["lf10-l03-e01", "lf10-l11-e01", "lf10-l10-e01"] },
  "lf11-praxis": { bis: 2, ids: ["lf11-l01-e01", "lf11-l02-e01", "lf11-l03-e01"] },
  "lf12-praxis": { bis: 2, ids: ["lf12-l01-e01", "lf12-l02-e01", "lf12-l03-e01"] },
  "lf13a-praxis": { bis: 2, ids: ["lf13a-l01-e01", "lf13a-l03-e01", "lf13a-l09-e01"] },
  "lf13b-praxis": { bis: 2, ids: ["lf13b-l06-e01", "lf13b-l08-e01", "lf13b-l11-e01"] },
  "lf14-praxis": { bis: 2, ids: ["lf14-l01-e01", "lf14-l02-e01", "lf14-l07-e01"] },
  "lf15-praxis": { bis: 2, ids: ["lf15-l03-e01", "lf15-l01-e01", "lf15-l02-e01"] },
  "lf16-praxis": { bis: 2, ids: ["lf16-l01-e01", "lf16-l04-e01", "lf16-l03-e01"] },
  "lf17-praxis": { bis: 2, ids: ["lf17-l01-e01", "lf17-l02-e01", "lf17-l04-e01"] },
};

function bekannteZiele(d: LernspielDefinition, aktuell: LernspielDefinition) {
  if (d.version > aktuell.version) return false;
  const alt = frueherePraxis[d.id];
  const bisher = alt && d.version <= alt.bis;
  const ziele = bisher ? alt.ids : d.id === "lf07-regen" && d.version <= 3 ? historischeZiele : aktuell.einheitIds;
  if (JSON.stringify(d.einheitIds) !== JSON.stringify(ziele)) return false;
  if (!alt || bisher) return d.auftraege.every(a => a.einheitId === undefined);
  return d.auftraege.every((a, i) => a.id === aktuell.auftraege[i].id &&
    a.einheitId !== undefined && a.einheitId === aktuell.auftraege[i].einheitId);
}

export function auftragsziel(d: LernspielDefinition, index: number) {
  return d.auftraege[index].einheitId ?? d.einheitIds[d.id === "lf07-regen" ? index : 0];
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
