/** Pure playback clock. A positive run must also play on a freshly mounted Canvas. */
export function spielAblaufZeit(fortschritt: number, delta: number, reduziert: boolean, tempo = 1): number {
  if (reduziert) return 1;
  if (!Number.isFinite(delta) || delta <= 0) return fortschritt;
  return Math.min(1, fortschritt + Math.min(delta, .1) * Math.max(.5, Math.min(2, tempo)) / 7);
}
export function spielAblaufPhase(p: number): string {
  return p <= 0 ? "Bereit für deinen Funktionstest" : p < .25 ? "1 · Start und Ausgangslage" : p < .55 ? "2 · Bauteile und Wege prüfen" : p < 1 ? "3 · Ergebnis kontrollieren" : "Prüfung beendet · du kannst sie wiederholen";
}
