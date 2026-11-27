/** Pure playback clock. A positive run must also play on a freshly mounted Canvas. */
export function spielAblaufZeit(fortschritt: number, delta: number, reduziert: boolean, tempo = 1, dauer = 7): number {
  // Accessibility changes camera/pose interpolation, never skips the lesson.
  void reduziert;
  if (!Number.isFinite(delta) || delta <= 0) return fortschritt;
  const sekunden = Number.isFinite(dauer) && dauer > 0 ? Math.min(30, dauer) : 7;
  return Math.min(1, fortschritt + Math.min(delta, .1) * Math.max(.5, Math.min(2, tempo)) / sekunden);
}
export function spielAblaufPhase(p: number): string {
  return p <= 0 ? "Bereit für deinen Funktionstest" : p < .25 ? "1 · Start und Ausgangslage" : p < .55 ? "2 · Bauteile und Wege prüfen" : p < 1 ? "3 · Ergebnis kontrollieren" : "Prüfung beendet · du kannst sie wiederholen";
}
