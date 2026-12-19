import { getCurriculum, type LernEinheit } from "@/lib/curriculum";
import {
  bewerteAktivitaet,
  starteAktivitaet,
  type Aktivitaet,
  type AktivitaetAntwort,
} from "@/lib/aktivitaeten";

export const modelle: Record<string, string> = {
  lf01: "Bring die Ziegel ans Ziel",
  lf02: "Wasser unter der Deckung",
  lf03: "Die versetzte Fuge",
  lf04: "Stahl im Querschnitt",
  lf05: "Zwei Stücke aus einem Brett",
  lf06: "Wärme auf Abwegen",
  lf07: "Hält der Stutzen mit?",
  lf08: "Passt die letzte Reihe?",
  lf09: "Dem Gebinde folgen",
  lf10: "Finde die Senke",
  lf11: "Bring Luft hinter die Fassade",
  lf12: "Bewegung zulassen",
  lf13a: "Zwei Flächen, ein Wasserweg",
  lf13b: "Die Traufkante richten",
  lf14: "Die richtige Bezugsebene",
  lf15: "Wie viel Giebel bleibt?",
  lf16: "Wohin mit dem Sonnenlicht?",
  lf17: "Die Leckspur",
};
export const modellNr = (lf: string) => (lf === "lf13a" ? 131 : lf === "lf13b" ? 132 : Number(lf.slice(2)));
export const modellKey = (lf: string) => "spielmodell-v1-" + lf;
export type Mission = LernEinheit & { aktivitaet: Aktivitaet };
export const missionen = (lf: string) =>
  (getCurriculum(lf)?.kapitel ?? []).flatMap((k) => k.einheiten.filter((e): e is Mission => !!e.aktivitaet));
export const missionsKey = (e: Mission) => `spielpfad-v1-${e.id}-${e.version}-${e.aktivitaet.version}`;
export function gueltigerEinstieg(lf: string, id: string) {
  return (
    Object.hasOwn(modelle, lf) &&
    (id === "werkplatz" ||
      id === "spielpfad" ||
      (id.startsWith("mission-") && missionen(lf).some((e) => "mission-" + e.id === id)))
  );
}
/** Only a real unit with an activity may open a mission. Private video identifiers are not routes. */
export function spielpfadZiel(einheit: string, bereich = einheit.split("-")[0]) {
  const ziel = "mission-" + einheit;
  return einheit.startsWith(bereich + "-") && ziel.startsWith("mission-lf") &&
    gueltigerEinstieg(bereich, ziel) ? `/lernen/${bereich}/spiele#${ziel}` : null;
}
export type MissionStand = {
  antwort: AktivitaetAntwort;
  geprueft: boolean;
  tipp: boolean;
  versuche: number;
  abgeschlossen: boolean;
  erklaerung: string;
  vergleich: boolean;
  selbst: "offen" | "sicher" | "ueben";
};
export const startMission = (e: Mission): MissionStand => ({
  antwort: starteAktivitaet(e.aktivitaet),
  geprueft: false,
  tipp: false,
  versuche: 0,
  abgeschlossen: false,
  erklaerung: "",
  vergleich: false,
  selbst: "offen",
});
export function leseMission(e: Mission, raw: string | null): MissionStand | null {
  if (raw === null) return startMission(e);
  try {
    const s: MissionStand = JSON.parse(raw);
    if (
      ![s.geprueft, s.tipp, s.abgeschlossen, s.vergleich].every((v) => typeof v === "boolean") ||
      typeof s.erklaerung !== "string" ||
      !Number.isSafeInteger(s.versuche) ||
      s.versuche < 0 ||
      !["offen", "sicher", "ueben"].includes(s.selbst)
    )
      return null;
    const a = e.aktivitaet,
      r = s.antwort;
    if (
      !r ||
      !Array.isArray(r.auswahl) ||
      !Array.isArray(r.reihenfolge) ||
      !r.zuordnung ||
      typeof r.zuordnung !== "object"
    )
      return null;
    if (
      a.typ === "reihenfolge" &&
      (r.reihenfolge.length !== a.schritte.length ||
        new Set(r.reihenfolge).size !== a.schritte.length ||
        !a.schritte.every((x) => r.reihenfolge.includes(x.id)))
    )
      return null;
    if (
      a.typ === "zuordnen" &&
      !Object.entries(r.zuordnung).every(
        ([k, v]) => a.paare.some((x) => x.id === k) && (!v || a.paare.some((x) => x.id === v)),
      )
    )
      return null;
    if (
      (a.typ === "skizzenfehler" || a.typ === "baustellenfall") &&
      !r.auswahl.every((id) => a.optionen.some((x) => x.id === id))
    )
      return null;
    return s;
  } catch {
    return null;
  }
}
export function abgabe(e: Mission, s: MissionStand): MissionStand {
  if (s.geprueft) return s;
  return {
    ...s,
    geprueft: true,
    versuche: s.versuche + 1,
    abgeschlossen: s.abgeschlossen || bewerteAktivitaet(e.aktivitaet, s.antwort).richtig,
  };
}
