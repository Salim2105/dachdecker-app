import type { Bewertung } from "@/content/schema";

export type SpielArt = "baustelle" | "sicherheit" | "plan" | "winkel" | "kran" | "werkbank" | "praxis";
export type SpielPosition = [number, number, number];
export interface SpielVarianteBasis {
  id: string; art: SpielArt; titel: string; auftrag: string; gegeben: string[];
  hinweis: string; erklaerung: string; modellgrenze: string;
}
export interface SpielZiel { id: string; label: string; position: SpielPosition; beschreibung: string }
export interface SpielObjekt {
  id: string; label: string; modell: "palette" | "wagen" | "bauwagen";
  start: SpielPosition; gueltigeZiele: string[];
}
export interface BaustellenVariante extends SpielVarianteBasis {
  art: "baustelle"; objekte: SpielObjekt[]; ziele: SpielZiel[];
}
export interface SpielGefahr {
  id: string; label: string; position: SpielPosition; modell: "kabel" | "palette" | "rand" | "lager";
  gefaehrlich: boolean; erklaerung: string;
  massnahmen: { id: string; text: string; geeignet: boolean }[];
}
export interface SicherheitsVariante extends SpielVarianteBasis { art: "sicherheit"; bereiche: SpielGefahr[] }
export interface PlanVariante extends SpielVarianteBasis {
  art: "plan"; massstab: number; zeichnungCm: number; realLaengeM: number;
  gesucht: "real" | "zeichnung"; toleranz: number;
}
export interface WinkelVariante extends SpielVarianteBasis {
  art: "winkel"; basisM: number; hoeheM: number; seite: 1 | -1; toleranzM: number;
  startPunkt: [number, number];
}
export interface KranVariante extends SpielVarianteBasis {
  art: "kran"; lastKg: number | null; zielRadiusM: number;
  tabelle: { radiusM: number; maxKg: number }[];
}
export type WerkstueckForm = "platte" | "holz" | "ziegel" | "schiefer" | "rinne" | "rohr" | "metall" | "reet" | "solar" | "vlies";
export interface WerkbankVariante extends SpielVarianteBasis {
  art: "werkbank"; szene: WerkstueckForm; modus: "bauen" | "anschluss" | "reparieren";
  plaetze: { id: string; label: string; funktion: string }[];
  teile: { id: string; label: string; form: WerkstueckForm; farbe: string }[];
  loesung: Record<string, string>; startBelegung: Record<string, string>;
}
export const PRAXIS_MODELLE = ["lf02","lf03","lf04","lf05","lf06","lf07","lf08","lf09","lf10","lf11","lf12","lf13a","lf13b","lf14","lf15","lf16","lf17"] as const;
export type PraxisModell = typeof PRAXIS_MODELLE[number];
export interface PraxisFeld {
  id:string; label:string; einheit:string; min:number; max:number; schritt:number; start:number;
  zielVon:number; zielBis:number; erklaerung:string;
  steuerung:"regler"|"maske"|"schalter"|"hub"|"auswahl"|"folge"; spalten:number; optionen?:string[];
}
export interface PraxisVariante extends SpielVarianteBasis {
  art:"praxis"; modell:PraxisModell; station:0|1|2|3|4|5|6|7; dauer:number;
  verstehen?:string; felder:PraxisFeld[]; schritte:{titel:string;erklaerung:string}[];
}
export type SpielVariante = BaustellenVariante | SicherheitsVariante | PlanVariante | WinkelVariante | KranVariante | WerkbankVariante | PraxisVariante;
export interface SpielAuftrag { id: string; einheitId?: string; titel: string; lernziel: string; varianten: SpielVariante[] }
export interface LernspielDefinition {
  id: string; version: number; lfId: string; art: SpielArt; titel: string; kurz: string;
  lernziel: string; minuten: number; einheitIds: string[]; auftraege: SpielAuftrag[];
}
export interface SpielAntwort { platzierung: Record<string, string>; auswahl: string[]; werte: Record<string, string> }
export type SpielAktion =
  | { typ: "werkzeug"; feld: string; taste: string | number }
  | { typ: "blechTaste"; taste: string }
  | { typ: "spaltTaste"; taste: string }
  | { typ: "schieferTaste"; taste: string }
  | { typ: "rinneDrehen"; schritt: -45 | 45 }
  | { typ: "platzieren"; objektId: string; zielId: string }
  | { typ: "auswahl"; id: string }
  | { typ: "wert"; feld: string; wert: string }
  | { typ: "punkt"; x: number; y: number };
export interface SpielKriterium { id: string; titel: string; richtig: boolean; erklaerung: string }
export interface SpielBewertung { bewertung: Bewertung; richtig: boolean; erreicht: number; moeglich: number; kriterien: SpielKriterium[] }
export interface SpielAbgabe {
  id: string; am: number; antwort: SpielAntwort; ergebnis: SpielBewertung;
  hilfen: string[]; nachErklaerung: boolean;
}
export type KameraStand = { auge: SpielPosition; ziel: SpielPosition };
export type Werkplatz = {
  version: 1;
  kameras: Record<string, KameraStand>;
  zurueck: Record<string, SpielAntwort[]>;
  referenz: string[];
};
export interface LernspielStand {
  arbeitsplatz?: Werkplatz;
  version: 1; id: string; revision: number; erstelltAm: number; aktualisiertAm: number;
  definition: LernspielDefinition; variante: 0 | 1 | 2; auftragIndex: number;
  antworten: Record<string, SpielAntwort>; abgaben: Record<string, SpielAbgabe[]>;
  hilfen: Record<string, string[]>; abgeschlossenAm: number | null;
  nachErklaerung: boolean;
}
export interface SpielBuehneProps {
  rinnenband?: import("./lf07Anriss").Rinnenband;
  verbund?: boolean;
  schar?: import("./lf12Metall").Schar;
  fassade?: import("./lf11Fassade").Fassadenplan;
  anschluss?: import("./lf10Abdichtung").Anschluss;
  schieferplan?: { richtung:number; winkel:number };
  daemmplan?: { matten:number; band:number };
  putzgrund?: number;
  kameraStand?: KameraStand;
  onKameraStand?: (k: KameraStand) => void;
  werkstueck?: import("./lernspieleRinne").RinnenSituation;
  onProbe?: () => void;
  vorrang?: import("./lf01Einweisen").Vorrang;
  einweisen?: boolean;
  variante: SpielVariante; antwort: SpielAntwort; ausgewaehlt: string | null;
  onAuswahl: (id: string) => void; onAktion: (aktion: SpielAktion) => void;
  bewertung: SpielBewertung | null; testSignal: number; reduziert: boolean;
  onVorschau?: () => boolean;
  position?: number | null;
  pausiert?: boolean; tempo?: number; onAblauf?: (fortschritt: number) => void;
}
