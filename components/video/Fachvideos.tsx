import { LernvideoKurs } from "./LernvideoKurs";

type Fach = "mathe" | "deutsch" | "englisch" | "pruefung" | "zeichnen";

const pfade: Record<Fach, string> = {
  mathe: "/grundlagen/mathe",
  deutsch: "/sprache/deutsch",
  englisch: "/sprache/englisch",
  pruefung: "/pruefung",
  zeichnen: "/zeichnen",
};

// Only the application's own exercises can become navigation targets.
export function Fachvideos({ fach, ziele }: {
  fach: Fach;
  ziele: readonly { id: string; titel: string }[];
}) {
  const einheiten = ziele.map(({ id, titel }) => ({
    id, titel, kapitelId: fach, kapitel: "Training",
    href: pfade[fach] + (fach === "mathe" && id.startsWith("transfer:") ? "?ansicht=pruefungsaufgaben" : "") + "#" + id,
  }));
  return <LernvideoKurs key={fach} lernfeldId={fach} einheiten={einheiten} />;
}
