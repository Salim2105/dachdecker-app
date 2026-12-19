import { mischeAnzeige } from "@/lib/aktivitaeten";
import { getDachDetail } from "@/lib/dach3dInhalte";
import { getWerkstattEinheit } from "@/lib/werkstattInhalte";
import type { PraxisVideo } from "@/lib/praxisVideoTypen";

// The same context keys as the player. Never infer a roof or a tool from a title.
export function filmAuftrag(film: PraxisVideo) {
  if (film.typ === "handgriff" && film.pfadId && film.slug) {
    const einheit = getWerkstattEinheit(`werkstatt-${film.pfadId}-${film.slug}`);
    if (einheit?.bildschritte.length) return {
      typ: "handgriff" as const, einheit, schritte: einheit.bildschritte,
    };
  }
  if (film.typ === "dachdetail" && film.form && film.deckung && film.detailId) {
    const detail = getDachDetail(film.detailId);
    if (detail?.formen.includes(film.form) && detail.schritte.length &&
        (film.form === "flachdach") === (film.deckung === "warmdach")) return {
      typ: "dach" as const, detail, form: film.form, deckung: film.deckung, schritte: detail.schritte,
    };
  }
  return null;
}

export function auswahlFuerFilm(filmId: string, anzahl: number, runde: number) {
  const reihe = Array.from({ length: anzahl }, (_, i) => i);
  const zufall = mischeAnzeige(reihe, filmId + "-" + runde);
  return zufall.every((w, i) => w === i) ? zufall.reverse() : zufall;
}
