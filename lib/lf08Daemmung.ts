// Innenansicht eines geneigten Dachs. Die Nummerierung läuft zeilenweise.
// Vier Fugen der Luftdichtheitsebene, je drei einzeln sichtbare Abschnitte.
export const SPARREN = [-2.4, -.8, .8, 2.4] as const;

export function gefach(x:number, y:number) {
  const spalte = Math.floor((x+2.4)/1.6);
  if (spalte<0 || spalte>2 || Math.abs(y)>1.95 || Math.abs(x+1.6-spalte*1.6)>.72) return -1;
  return spalte + (y < 0 ? 3 : 0);
}

export function bandfeld(x:number, y:number) {
  const spalte = SPARREN.findIndex(s=>Math.abs(x-s)<.54);
  if (spalte<0 || Math.abs(y)>1.95) return -1;
  return spalte + (y>.65 ? 0 : y<-.65 ? 8 : 4);
}

// Die Rolle bleibt in der gewählten Fuge. Beim Abheben beginnt ein neuer Zug.
export function bandzug(maske:number, von:number, bis:number) {
  if (von<0 || bis<0 || von>=12 || bis>=12 || von%4!==bis%4) return maske;
  for(let i=Math.min(von,bis);i<=Math.max(von,bis);i+=4) maske|=1<<i;
  return maske;
}

export function daemmprobe(matten:number, band:number) {
  const luecken = Array.from({length:6},(_,i)=>i+1).filter(i=>!(matten & (1<<(i-1))));
  const lecks = Array.from({length:12},(_,i)=>i+1).filter(i=>!(band & (1<<(i-1))));
  const offen = SPARREN.flatMap((_,i)=>lecks.some(n=>(n-1)%4===i) ? [i+1] : []);
  return {luecken,lecks,offen};
}

// Eindimensionales Modell der ungestörten Dämmschicht gemäß Planangaben.
// Kein U-Wert für die gesamte Konstruktion und keine Messung der Dichtheit.
export function modellU(cm:number) {
  return Number.isFinite(cm) && cm>=6 && cm<=30 ? 1/(.17 + cm/100/.035) : null;
}
