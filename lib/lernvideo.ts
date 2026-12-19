export interface Lernvideo {
  id: string;
  lernfeldId: string;
  kapitelId: string | null;
  einheitId: string | null;
  titel: string;
  beschreibung: string;
  dauer: number;
  videopfad: string;
  vorschaubild: string;
  untertitelpfad: string | null;
}

export type Sehbereich = [start: number, ende: number];
export interface LernvideoStand {
  position: number;
  gesehen: Sehbereich[];
  abgeschlossen: boolean;
}

export const leererVideostand: LernvideoStand = { position: 0, gesehen: [], abgeschlossen: false };

export function leseLernvideoKatalog(daten: unknown, lernfeldId: string): Lernvideo[] {
  const katalog = daten as { version?: unknown; lernfeldId?: unknown; videos?: Lernvideo[] } | null;
  if (katalog?.version !== 1 || katalog.lernfeldId !== lernfeldId || !Array.isArray(katalog.videos)) {
    throw new Error("Die lokale Videokonfiguration konnte nicht gelesen werden.");
  }
  const ids = new Set<string>();
  for (const v of katalog.videos) {
    const basis = `/__lernvideo/${lernfeldId}/${v?.id}`;
    if (!v || !/^[a-f0-9]{24}$/.test(v.id) || ids.has(v.id) || v.lernfeldId !== lernfeldId ||
        typeof v.titel !== "string" || !v.titel.trim() || typeof v.beschreibung !== "string" ||
        (v.kapitelId !== null && typeof v.kapitelId !== "string") ||
        (v.einheitId !== null && typeof v.einheitId !== "string") ||
        !Number.isFinite(v.dauer) || v.dauer <= 0 ||
        ![".mp4", ".m4v", ".mov", ".webm"].some(endung => v.videopfad === basis + endung) ||
        ![".jpg", ".webp"].some(endung => v.vorschaubild === basis + endung) ||
        (v.untertitelpfad !== null && v.untertitelpfad !== basis + ".vtt")) {
      throw new Error("Ein Kapitel im lokalen Videokatalog ist ungültig. Importiere die Exporte erneut.");
    }
    ids.add(v.id);
  }
  return katalog.videos;
}

export function videoZeit(sekunden: number): string {
  const gesamt = Math.max(0, Math.floor(sekunden));
  const min = Math.floor(gesamt / 60);
  const sec = String(gesamt % 60).padStart(2, "0");
  if (min < 60) return `${min}:${sec}`;
  return `${Math.floor(min / 60)}:${String(min % 60).padStart(2, "0")}:${sec}`;
}

export function sehzeit(bereiche: Sehbereich[]): number {
  return bereiche.reduce((summe, [start, ende]) => summe + ende - start, 0);
}

/** Only played ranges count as watched. Seeking still updates the bookmark. */
export function aktualisiereVideostand(
  vorher: LernvideoStand,
  position: number,
  gespielt: Sehbereich[],
  dauer: number,
): LernvideoStand {
  position = Number.isFinite(position) ? Math.min(dauer, Math.max(0, position)) : vorher.position;
  const sortiert = [...vorher.gesehen, ...gespielt]
    .filter(([start, ende]) => Number.isFinite(start) && Number.isFinite(ende) && ende > start && ende > 0 && start < dauer)
    .map(([start, ende]): Sehbereich => [Math.max(0, start), Math.min(dauer, ende)])
    .sort(([a], [b]) => a - b);
  const gesehen: Sehbereich[] = [];
  for (const bereich of sortiert) {
    const zuletzt = gesehen.at(-1);
    if (zuletzt && zuletzt[1] >= bereich[0]) zuletzt[1] = Math.max(zuletzt[1], bereich[1]);
    else gesehen.push(bereich);
  }
  const rest = Math.min(0.75, dauer * 0.02);
  return { position, gesehen, abgeschlossen: vorher.abgeschlossen || sehzeit(gesehen) >= dauer - rest };
}

export function leseVideostand(raw: string | null, dauer: number): LernvideoStand {
  try {
    const v = JSON.parse(raw ?? "null");
    if (v && Number.isFinite(v.position) && typeof v.abgeschlossen === "boolean" &&
        Array.isArray(v.gesehen) && v.gesehen.every((r: unknown) =>
          Array.isArray(r) && r.length === 2 && r.every(Number.isFinite))) {
      return aktualisiereVideostand(leererVideostand, v.position, v.gesehen, dauer);
    }
  } catch { /* Einzelne ungültige Einträge beeinflussen andere Kapitel nicht. */ }
  return leererVideostand;
}
