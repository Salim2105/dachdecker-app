import { scharUebernehmen } from "@/lib/lf12Metall";
import { fassadeUebernehmen } from "@/lib/lf11Fassade";
import { schichtenUebernehmen } from "@/lib/lf10Abdichtung";
import { putzAktion } from "@/lib/lf06Putz";
import { holzAktion } from "@/lib/lf05Holz";
import { appStorage, flushStorage } from "@/lib/lernSpeicher";
import { bewerteSpielAntwort, neueSpielAntwort, spielAktion, spielAntwortVollstaendig, validSpielAntwort, validSpielDefinition } from "@/lib/lernspieleLogik";
import type { KameraStand, Werkplatz, LernspielDefinition, LernspielStand, SpielAbgabe, SpielAktion, SpielAntwort } from "@/lib/lernspieleTypen";

const clone = <T,>(wert: T): T => JSON.parse(JSON.stringify(wert));
const gleich = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const objekt = (wert: unknown): wert is Record<string, unknown> => !!wert && typeof wert === "object" && !Array.isArray(wert);
const zeit = (wert: unknown): wert is number => typeof wert === "number" && Number.isFinite(wert) && wert >= 0 && wert <= 8_640_000_000_000_000;
const ganz = (wert: unknown, max: number): wert is number => Number.isSafeInteger(wert) && Number(wert) >= 0 && Number(wert) <= max;
const text = (wert: unknown, max = 500): wert is string => typeof wert === "string" && wert.length > 0 && wert.length <= max && !!wert.trim();
const sichererKey = (wert: unknown): wert is string => text(wert, 180) && /^[a-zA-Z0-9_-]+$/.test(wert) && !["__proto__", "prototype", "constructor"].includes(wert);
const hilfsliste = (wert: unknown): wert is string[] => Array.isArray(wert) && wert.length <= 500 && wert.every(h => text(h)) && new Set(wert).size === wert.length;
const istPraefix = (vorher: unknown[], nachher: unknown[]) => gleich(vorher, nachher.slice(0, vorher.length));
const STAND_FELDER = ["arbeitsplatz", "version", "id", "revision", "erstelltAm", "aktualisiertAm", "definition", "variante", "auftragIndex", "antworten", "abgaben", "hilfen", "abgeschlossenAm", "nachErklaerung"];

export const spielStandKey = (id: string): string => `lernspiel-stand-${id}-v1`;
export const spielArchivKey = (s: LernspielStand): string => `${spielStandKey(s.definition.id)}-archiv-${s.id}-r${s.revision}`;

/** The definition is copied once; later content changes cannot change this attempt. */
export function neuerLernspielStand(definition: LernspielDefinition, variante: 0 | 1 | 2 = 0, now = Date.now()): LernspielStand {
  if (!validSpielDefinition(definition) || !ganz(variante, definition.auftraege[0].varianten.length - 1) || !zeit(now)) throw new Error("Das Lernspiel oder sein Startzeitpunkt ist ungültig.");
  return {
    version: 1, id: `lernspiel-${globalThis.crypto.randomUUID()}`, revision: 0, erstelltAm: now, aktualisiertAm: now,
    definition: clone(definition), variante, auftragIndex: 0,
    antworten: Object.fromEntries(definition.auftraege.map(a => [a.id, neueSpielAntwort(a.varianten[variante])])),
    abgaben: {}, hilfen: {}, abgeschlossenAm: null, nachErklaerung: false,
  };
}

function validAbgabe(wert: unknown, s: LernspielStand, auftragIndex: number, index: number): wert is SpielAbgabe {
  const auftrag = s.definition.auftraege[auftragIndex], variante = auftrag.varianten[s.variante];
  if (!objekt(wert) || wert.id !== `${s.id}:${auftrag.id}:${index}` || !zeit(wert.am) || wert.am < s.erstelltAm || wert.am > s.aktualisiertAm ||
    !validSpielAntwort(variante, wert.antwort) || !spielAntwortVollstaendig(variante, wert.antwort) || !hilfsliste(wert.hilfen) ||
    !istPraefix(wert.hilfen, s.hilfen[auftrag.id] ?? []) || typeof wert.nachErklaerung !== "boolean") return false;
  if ((index > 0 || s.nachErklaerung || wert.hilfen.includes("erklaerung")) && !wert.nachErklaerung) return false;
  return gleich(wert.ergebnis, bewerteSpielAntwort(variante, wert.antwort));
}

// Alte Versuche bleiben unverändert lesbar. Erst bei der nächsten Bearbeitung
// kommen die Zusatzdaten in denselben atomar gespeicherten Spielstand.
function werkplatz(s: LernspielStand): Werkplatz {
  return s.arbeitsplatz ??= { version: 1, kameras: {}, zurueck: {}, referenz: [] };
}

function validWerkplatz(s: LernspielStand, ids: Set<string>) {
  const w = s.arbeitsplatz;
  if (w === undefined) return true;
  if (!objekt(w) || w.version !== 1 || Object.keys(w).length !== 4 || !objekt(w.kameras) ||
      !objekt(w.zurueck) || !hilfsliste(w.referenz)) return false;
  const punkt = (p: unknown) => Array.isArray(p) && p.length === 3 &&
    p.every(x => Number.isFinite(x) && Math.abs(x) <= 10000);
  return w.referenz.every(id => ids.has(id) && s.definition.id === "lf07-regen" &&
    s.hilfen[id]?.includes("referenzaufbau")) &&
    Object.entries(w.kameras).every(([id,k]) => ids.has(id) && objekt(k) &&
      Object.keys(k).length === 2 && punkt(k.auge) && punkt(k.ziel)) &&
    Object.entries(w.zurueck).every(([id,antworten]) => {
      const v = s.definition.auftraege.find(a => a.id === id)?.varianten[s.variante];
      return !!v && Array.isArray(antworten) && antworten.length <= 40 &&
        antworten.every(r => validSpielAntwort(v, r));
    });
}

export function merkeKamera(s: LernspielStand, kamera: KameraStand) {
  const id = s.definition.auftraege[s.auftragIndex].id;
  if (gleich(s.arbeitsplatz?.kameras[id], kamera)) return s;
  const neu = bearbeiten(s, Date.now());
  werkplatz(neu).kameras[id] = clone(kamera);
  return neu;
}

export function wechsleAufbau(s: LernspielStand, vorlage: boolean) {
  if (s.definition.id !== "lf07-regen" || !s.auftragIndex) return s;
  const id = s.definition.auftraege[s.auftragIndex].id;
  if (!!s.arbeitsplatz?.referenz.includes(id) === vorlage) return s;
  const neu = bearbeiten(s, Date.now());
  const w = werkplatz(neu);
  if (vorlage) {
    w.referenz.push(id);
    const hilfen = neu.hilfen[id] ?? [];
    if (!hilfen.includes("referenzaufbau")) neu.hilfen[id] = [...hilfen, "referenzaufbau"];
  } else w.referenz = w.referenz.filter(k => k !== id);
  return neu;
}

export function letzterSchrittZurueck(s: LernspielStand) {
  const id = s.definition.auftraege[s.auftragIndex].id;
  if (!s.arbeitsplatz?.zurueck[id]?.length) return s;
  const neu = bearbeiten(s, Date.now());
  neu.antworten[id] = werkplatz(neu).zurueck[id].pop()!;
  neu.abgeschlossenAm = null;
  untereLagen(neu);
  return neu;
}

/** Invalid and newer formats are retained by the caller rather than reset. */
export function parseLernspielStand(raw: string | null): LernspielStand | null {
  if (raw === null || raw.length > 5_000_000) return null;
  try {
    const wert: unknown = JSON.parse(raw);
    if (!objekt(wert) || Object.keys(wert).some(k => !STAND_FELDER.includes(k)) || wert.version !== 1 || !sichererKey(wert.id) || !ganz(wert.revision, Number.MAX_SAFE_INTEGER) ||
      !zeit(wert.erstelltAm) || !zeit(wert.aktualisiertAm) || wert.aktualisiertAm < wert.erstelltAm || !validSpielDefinition(wert.definition) ||
      !ganz(wert.variante, wert.definition.auftraege[0].varianten.length - 1) || typeof wert.variante !== "number" || !ganz(wert.auftragIndex, wert.definition.auftraege.length - 1) ||
      !objekt(wert.antworten) || !objekt(wert.abgaben) || !objekt(wert.hilfen) || typeof wert.nachErklaerung !== "boolean" ||
      !(wert.abgeschlossenAm === null || zeit(wert.abgeschlossenAm) && wert.abgeschlossenAm >= wert.erstelltAm && wert.abgeschlossenAm <= wert.aktualisiertAm)) return null;
    const s = wert as unknown as LernspielStand, auftraege = s.definition.auftraege;
    const bekannteIds = new Set(auftraege.map(a => a.id));
    if (!validWerkplatz(s, bekannteIds) || Object.keys(s.antworten).length !== auftraege.length || !Object.keys(s.antworten).every(id => bekannteIds.has(id)) ||
      !Object.keys(s.abgaben).every(id => bekannteIds.has(id)) || !Object.values(s.abgaben).every(Array.isArray) ||
      !Object.keys(s.hilfen).every(id => bekannteIds.has(id)) || !Object.values(s.hilfen).every(hilfsliste)) return null;
    for (let index = 0; index < auftraege.length; index++) {
      const auftrag = auftraege[index], variante = auftrag.varianten[s.variante], verlauf = s.abgaben[auftrag.id] ?? [];
      if (!validSpielAntwort(variante, s.antworten[auftrag.id]) || !Array.isArray(verlauf) || verlauf.length > 1000 ||
        !verlauf.every((abgabe, i) => validAbgabe(abgabe, s, index, i))) return null;
      for (let i = 1; i < verlauf.length; i++) {
        if (verlauf[i].am < verlauf[i - 1].am || !istPraefix(verlauf[i - 1].hilfen, verlauf[i].hilfen) || gleich(verlauf[i - 1].antwort, verlauf[i].antwort)) return null;
      }
      if (s.abgeschlossenAm !== null && (!verlauf.length || !gleich(verlauf.at(-1)!.antwort, s.antworten[auftrag.id]) || verlauf.at(-1)!.am > s.abgeschlossenAm)) return null;
    }
    return s;
  } catch { return null; }
}

export function ladeLernspielStand(id: string): LernspielStand | null {
  const raw = appStorage.getItem(spielStandKey(id));
  if (raw === null) return null;
  const s = parseLernspielStand(raw);
  if (!s || s.definition.id !== id) throw new Error("Der vorhandene Lernspielstand ist nicht lesbar und bleibt erhalten. Bitte zuerst eine vollständige Sicherung erstellen.");
  return s;
}

/** The mounted editor owns the Web Lock; revisions also reject stale local saves. */
export function speichereLernspielStand(s: LernspielStand): void {
  const serialisiert = JSON.stringify(s);
  if (!parseLernspielStand(serialisiert)) throw new Error("Der Lernspielstand ist unvollständig und wurde nicht gespeichert.");
  const key = spielStandKey(s.definition.id), raw = appStorage.getItem(key), alt = parseLernspielStand(raw);
  if (raw !== null && (!alt || alt.definition.id !== s.definition.id)) throw new Error("Der vorhandene Lernspielstand ist nicht lesbar und bleibt erhalten. Bitte zuerst sichern.");
  if (raw === serialisiert) return;
  if (alt?.id === s.id && !gleich(alt, s)) {
    if (s.revision <= alt.revision || s.aktualisiertAm < alt.aktualisiertAm) throw new Error("Ein neuerer Lernspielstand ist bereits gespeichert. Bitte neu öffnen.");
    if (!gleich(alt.definition, s.definition) || alt.variante !== s.variante || alt.erstelltAm !== s.erstelltAm || alt.nachErklaerung !== s.nachErklaerung) throw new Error("Die Aufgaben und die Variante eines begonnenen Versuchs bleiben unverändert.");
    for (const auftrag of s.definition.auftraege) {
      const hilfen = alt.hilfen[auftrag.id] ?? [], verlauf = alt.abgaben[auftrag.id] ?? [];
      if (!istPraefix(hilfen, s.hilfen[auftrag.id] ?? [])) throw new Error("Bereits geöffnete Hilfen und Erklärungen bleiben dokumentiert.");
      if (!istPraefix(verlauf, s.abgaben[auftrag.id] ?? [])) throw new Error("Die erste Antwort und alle früheren Abgaben bleiben unverändert.");
      if ((s.abgaben[auftrag.id] ?? []).slice(verlauf.length).some(a => !istPraefix(hilfen, a.hilfen))) throw new Error("Bereits geöffnete Hilfen bleiben auch bei neuen Abgaben dokumentiert.");
    }
  }
  if (alt && alt.id !== s.id && appStorage.getItem(spielArchivKey(alt)) !== raw) throw new Error("Bitte den bisherigen Lernspielversuch zuerst archivieren.");
  appStorage.setItem(key, serialisiert);
}

function untereLagen(s:LernspielStand) {
  schichtenUebernehmen(s);
  fassadeUebernehmen(s);
  scharUebernehmen(s);
  for (const a of s.definition.auftraege) {
    const v=a.varianten[s.variante];
    if(v.art!=="praxis")continue;
    for(const f of v.felder){
      const quelle=/^vor([12])-(.+)$/.exec(f.id);
      if(!quelle)continue;
      const id=s.definition.auftraege[Number(quelle[1])-1].id;
      s.antworten[a.id].werte[f.id]=s.antworten[id].werte[quelle[2]]??"";
    }
  }
}

function bearbeiten(s: LernspielStand, now: number): LernspielStand {
  if (!parseLernspielStand(JSON.stringify(s))) throw new Error("Der Lernspielstand kann nicht bearbeitet werden.");
  if (!zeit(now) || s.revision >= Number.MAX_SAFE_INTEGER) throw new Error("Ungültiger Bearbeitungszeitpunkt oder Bearbeitungsstand.");
  const neu = clone(s); neu.revision++; neu.aktualisiertAm = Math.max(now, s.aktualisiertAm); return neu;
}

export function rueckgaengigSpielAntwort(s: LernspielStand, antwort: SpielAntwort, now = Date.now()): LernspielStand {
  const auftrag = s.definition.auftraege[s.auftragIndex], variante = auftrag?.varianten[s.variante];
  if (!variante || !validSpielAntwort(variante, antwort)) throw new Error("Die Spielantwort ist ungültig.");
  const neu = bearbeiten(s, now);
  if (gleich(antwort, s.antworten[auftrag.id])) return clone(s);
  const w = werkplatz(neu);
  w.zurueck[auftrag.id] = [...(w.zurueck[auftrag.id] ?? []).slice(-39), clone(s.antworten[auftrag.id])];
  neu.antworten[auftrag.id] = clone(antwort); neu.abgeschlossenAm = null;
  untereLagen(neu);
  return neu;
}

export function aendereSpielAntwort(s: LernspielStand, aktion: SpielAktion, now = Date.now()): LernspielStand {
  if (!parseLernspielStand(JSON.stringify(s))) throw new Error("Der Lernspielstand kann nicht bearbeitet werden.");
  const auftrag = s.definition.auftraege[s.auftragIndex], variante = auftrag.varianten[s.variante];
  const alt = s.antworten[auftrag.id];
  let antwort = spielAktion(variante, alt, aktion);
  if (variante.art === "praxis" && variante.modell === "lf05" && variante.station === 1 &&
      "schnittmass" in alt.werte && aktion.typ === "wert") {
    antwort = holzAktion(variante, alt, antwort, aktion.feld, s.antworten[s.definition.auftraege[0].id].werte.anriss);
  }
  if (variante.art === "praxis" && variante.modell === "lf06" && variante.station === 1 &&
      "haftprobe" in alt.werte && aktion.typ === "wert") {
    antwort = putzAktion(alt, antwort, aktion.feld, Number(s.antworten[s.definition.auftraege[0].id].werte.sauber));
  }
  return rueckgaengigSpielAntwort(s, antwort, now);
}

export function setzeSpielAuftrag(s: LernspielStand, index: number, now = Date.now()): LernspielStand {
  if (!ganz(index, s.definition.auftraege.length - 1)) throw new Error("Der Spielauftrag ist unbekannt.");
  const neu = bearbeiten(s, now);
  if (index === s.auftragIndex) return clone(s);
  neu.auftragIndex = index; return neu;
}

export function spielHilfe(s: LernspielStand, art: string, now = Date.now()): LernspielStand {
  if (!text(art)) throw new Error("Die Spielhilfe ist unbekannt.");
  const neu = bearbeiten(s, now), id = s.definition.auftraege[s.auftragIndex].id, hilfen = s.hilfen[id] ?? [];
  if (hilfen.includes(art)) return clone(s);
  if (hilfen.length >= 500) throw new Error("Dieser Lernspielversuch enthält bereits sehr viele Hilfen. Bitte den Stand sichern und einen neuen Versuch beginnen.");
  neu.hilfen[id] = [...hilfen, art]; return neu;
}

export function pruefeSpielAuftrag(s: LernspielStand, now = Date.now()): LernspielStand {
  const neu = bearbeiten(s, now), auftrag = neu.definition.auftraege[neu.auftragIndex], variante = auftrag.varianten[neu.variante];
  untereLagen(neu);
  const antwort = neu.antworten[auftrag.id], verlauf = neu.abgaben[auftrag.id] ?? [];
  if (!spielAntwortVollstaendig(variante, antwort)) throw new Error("Bearbeite zuerst den vollständigen Auftrag und prüfe deine Eingaben.");
  if (verlauf.length && gleich(verlauf.at(-1)!.antwort, antwort)) return clone(s);
  if (verlauf.length >= 1000) throw new Error("Dieser Lernspielauftrag enthält bereits sehr viele Abgaben. Bitte den Stand sichern und einen neuen Versuch beginnen.");
  const hilfen = neu.hilfen[auftrag.id] ?? [];
  neu.abgaben[auftrag.id] = [...verlauf, { id: `${neu.id}:${auftrag.id}:${verlauf.length}`, am: neu.aktualisiertAm,
    antwort: clone(antwort), ergebnis: bewerteSpielAntwort(variante, antwort), hilfen: [...hilfen],
    nachErklaerung: neu.nachErklaerung || verlauf.length > 0 || hilfen.includes("erklaerung") }];
  return neu;
}

export function naechsterSpielAuftrag(s: LernspielStand, now = Date.now()): LernspielStand {
  const neu = bearbeiten(s, now), auftrag = s.definition.auftraege[s.auftragIndex];
  if (!gleich(s.abgaben[auftrag.id]?.at(-1)?.antwort, s.antworten[auftrag.id])) throw new Error("Prüfe zuerst deine aktuelle Antwort.");
  if (s.auftragIndex < s.definition.auftraege.length - 1) { neu.auftragIndex++; return neu; }
  if (s.definition.auftraege.some(a => !gleich(s.abgaben[a.id]?.at(-1)?.antwort, s.antworten[a.id]))) throw new Error(s.definition.auftraege.length === 3 ? "Prüfe zuerst alle drei Spielaufträge." : "Prüfe zuerst alle acht Missionen.");
  if (s.abgeschlossenAm !== null) return clone(s);
  neu.abgeschlossenAm = neu.aktualisiertAm; return neu;
}

/** Commit the complete archive before replacing the current attempt. */
export async function wiederholeLernspiel(s: LernspielStand, definition = s.definition): Promise<LernspielStand> {
  if(!validSpielDefinition(definition)||definition.id!==s.definition.id||definition.lfId!==s.definition.lfId||definition.version<s.definition.version)throw new Error("Diese Aufgabenfassung passt nicht zum bisherigen Spiel.");
  speichereLernspielStand(s);
  const key = spielStandKey(s.definition.id), vorher = appStorage.getItem(key)!;
  await flushStorage();
  const archivKey = spielArchivKey(s), archiv = appStorage.getItem(archivKey);
  if (archiv !== null && archiv !== vorher) throw new Error("Ein früherer Archivstand bleibt unverändert. Bitte zuerst eine vollständige Sicherung erstellen.");
  if (archiv === null) appStorage.setItem(archivKey, vorher);
  await flushStorage();
  if (appStorage.getItem(key) !== vorher) throw new Error("Ein neuerer Lernspielstand bleibt geöffnet. Bitte den Bereich neu öffnen.");
  const neu = neuerLernspielStand(definition, s.variante === 0 ? 1 : s.variante === 1 && definition.auftraege[0].varianten.length === 3 ? 2 : 0, Math.max(Date.now(), s.aktualisiertAm));
  // Ein neuer Bauplan ist eine eigene Transferaufgabe. Die vorherige
  // Erklärung gehört zum archivierten Plan und wird dort ausgewertet.
  neu.nachErklaerung = definition.id !== "lf07-regen";
  try {
    speichereLernspielStand(neu);
    await flushStorage();
    return neu;
  } catch (error) {
    // The caller keeps its previous screen; restore the recoverable storage view too.
    if (appStorage.getItem(key) === JSON.stringify(neu)) {
      try { appStorage.setItem(key, vorher); } catch { /* the complete previous attempt is also in the archive */ }
    }
    throw error;
  }
}
