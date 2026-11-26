// Web Storage für Tests – auf jeder Node-Version dasselbe Verhalten.
//
// Node 25 und neuer bringen eigene Globals `localStorage`, `sessionStorage`
// und `Storage` mit. Vitest übernimmt aus jsdom nur Namen, die im Node-Global
// noch fehlen, plus eine feste Liste – darin steht `Storage`, die beiden
// Speicher aber nicht. Ohne diesen Block liefert `localStorage` deshalb Nodes
// eigenen Wert (ohne `--localstorage-file` nur `undefined`), während die Klasse
// `Storage` aus jsdom stammt. Spione auf `Storage.prototype` greifen dann ins
// Leere und die Speichertests schlagen fehl.
//
// Deshalb: In jsdom-Tests ausdrücklich die Speicher aus jsdom verwenden. In
// Tests mit `@vitest-environment node` gibt es kein jsdom; dort genügt ein
// einfacher Speicher im Arbeitsspeicher.
class MemoryStorage {
  private store: Record<string, string> = {};
  clear() {
    this.store = {};
  }
  getItem(key: string): string | null {
    return Object.prototype.hasOwnProperty.call(this.store, key) ? this.store[key] : null;
  }
  setItem(key: string, value: string) {
    this.store[key] = String(value);
  }
  removeItem(key: string) {
    delete this.store[key];
  }
  key(index: number): string | null {
    return Object.keys(this.store)[index] ?? null;
  }
  get length() {
    return Object.keys(this.store).length;
  }
}

type SpeicherName = "localStorage" | "sessionStorage";

// Bewusst ohne Lesezugriff auf das bisherige Global: Der Getter von Node 25+
// gibt bei jedem Zugriff eine Warnung aus.
function setzeSpeicher(name: SpeicherName, speicher: unknown) {
  Object.defineProperty(globalThis, name, { value: speicher, writable: true, configurable: true });
}

// Vitest stellt die jsdom-Instanz der laufenden Testdatei als `jsdom` bereit.
const dom = (globalThis as { jsdom?: { window: Record<SpeicherName, Storage> } }).jsdom;

if (dom) {
  setzeSpeicher("localStorage", dom.window.localStorage);
  setzeSpeicher("sessionStorage", dom.window.sessionStorage);
} else {
  setzeSpeicher("localStorage", new MemoryStorage());
}
