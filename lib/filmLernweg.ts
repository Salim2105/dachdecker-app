import { getAufgabe } from "@/lib/content";
import type { LernEinheit } from "@/lib/curriculum";
import { themenAngeboteFuer } from "@/lib/themenVerknuepfungen";

const beobachten = {
  reihenfolge: "Halte vor einem Arbeitsschritt an. Was kommt als Nächstes und warum?",
  zuordnen: "Achte auf die Fachbegriffe. Welches Beispiel erklärt ihre Bedeutung?",
  skizzenfehler: "Vergleiche das gezeigte Detail mit der Skizze. Wo liegt der Fehler?",
  baustellenfall: "Welche Entscheidung würdest du auf der Baustelle treffen? Begründe sie an einer Szene.",
};

// Nur Beziehungen aus der konkreten Einheit verwenden. Ein gemeinsames LF
// oder ein ähnlicher Filmtitel belegt noch keine fachliche Übereinstimmung.
export function filmLernweg(lf: string, e: LernEinheit) {
  const aktivitaet = e.aktivitaet;
  if (!aktivitaet) return;
  const angebote = themenAngeboteFuer(e);
  const links: {titel:string; href:string}[] = [];
  for (const typ of ["calc","draw"] as const) {
    const id = e.aufgabenIds.find(id=>getAufgabe(id)?.typ===typ);
    if (id) links.push({titel:typ==="calc"?"Selbst rechnen":"Selbst zeichnen",
      href:`/lernen/${lf}?schritt=kontrollfragen&aufgabe=${encodeURIComponent(id)}#${e.id}`});
  }
  for (const art of ["3D-Modell","Handwerk","Film"] as const) {
    const a = angebote.find(a=>a.art===art);
    if (a) links.push({titel:art+" · "+a.titel,href:a.href});
  }
  return { aktivitaet, lernziel:e.lernziel, beobachtung:beobachten[aktivitaet.typ],
    transfer:e.abrufFrage, links };
}

export type FilmLernweg = NonNullable<ReturnType<typeof filmLernweg>>;
