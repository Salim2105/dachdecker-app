import { schwenkFrei } from "@/lib/lf07Montage";
import { mitRinnenband } from "@/lib/lf07Anriss";
import { nagelpunkt } from "@/lib/lf09Schiefer";
import { anrissMm, brettlaenge } from "@/lib/lf05Holz";
import { PRAXIS_MODELLE } from "@/lib/lernspieleTypen";
import type {
  LernspielDefinition, SpielAktion, SpielAntwort, SpielBewertung,
  SpielKriterium, SpielVariante,
} from "@/lib/lernspieleTypen";

const arten = ["baustelle", "sicherheit", "plan", "winkel", "kran", "werkbank", "praxis"];
const isRecord = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v) && [Object.prototype, null].includes(Object.getPrototypeOf(v));
const text = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;
const sichereId = (v: unknown): v is string => typeof v === "string" && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(v) && !["prototype", "constructor"].includes(v);
const positiv = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v) && v > 0;
const endlich = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const eindeutig = (v: string[]) => new Set(v).size === v.length;
const liste = (v: unknown): v is unknown[] => Array.isArray(v) && Object.keys(v).length === v.length && Object.keys(v).every((k, i) => k === String(i));
const texte = (v: unknown): v is string[] => liste(v) && v.length > 0 && v.every(text);
const position = (v: unknown) => liste(v) && v.length === 3 && v.every(endlich) && Math.abs(v[0]) <= 10 && v[1] >= 0 && Math.abs(v[2]) <= 8;
const nurFelder = (v: Record<string, unknown>, erlaubt: string[]) => Object.keys(v).every(k => erlaubt.includes(k));
const basisFelder = ["id", "art", "titel", "auftrag", "gegeben", "hinweis", "erklaerung", "modellgrenze"];

/** Nur geschriebene Dezimalzahlen, keine implizite Leerstring-Null und kein parseFloat-Präfix. */
export function dezimal(v: unknown): number | null {
  if (typeof v !== "string" || !/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(v.trim())) return null;
  const n = Number(v.trim().replace(",", "."));
  return Number.isFinite(n) ? n : null;
}
function nahe(v: unknown, soll: number, toleranz: number): boolean {
  const n = dezimal(v);
  return n !== null && Math.abs(n - soll) <= toleranz + 1e-9;
}
function felder(v: SpielVariante): string[] {
  switch (v.art) {
    case "praxis": return v.felder.map(f=>f.id);
    case "plan": return ["wert", "einheit", "laenge"];
    case "winkel": return ["x", "y", "kontrolle", "einheit"];
    case "kran": return ["radius", "entscheidung"];
    default: return [];
  }
}

export function neueSpielAntwort(v: SpielVariante): SpielAntwort {
  // Der leere Eintrag unterscheidet eine unmarkierte Rinne von einer
  // bewusst angezeichneten Mitte. Gespeicherte Antworten bleiben erhalten.
  const unmarkiert = mitRinnenband(v);
  return {
    platzierung: v.art === "werkbank" ? { ...v.startBelegung } : {}, auswahl: [],
    werte: Object.fromEntries(felder(v).map(f => [f, unmarkiert && f === "stutzen" ? "" : v.art === "winkel" && (f === "x" || f === "y") ? String(v.startPunkt[f === "x" ? 0 : 1]) : v.art === "praxis" ? String(v.felder.find(z=>z.id===f)!.start) : ""])),
  };
}

/** Entwürfe dürfen unvollständige/falsche Texte enthalten. Referenzen und Schema bleiben strikt. */
export function validSpielAntwort(v: SpielVariante, value: unknown): value is SpielAntwort {
  if (!isRecord(value) || Object.keys(value).some(k => !["platzierung", "auswahl", "werte"].includes(k)) ||
    !isRecord(value.platzierung) || !isRecord(value.werte) || !liste(value.auswahl) ||
    !value.auswahl.every(text) || !eindeutig(value.auswahl) ||
    !Object.values(value.platzierung).every(text) || !Object.values(value.werte).every(w => typeof w === "string" && w.length <= 200) ||
    Object.keys(value.werte).some(k => !felder(v).includes(k))) return false;
  const r = value as unknown as SpielAntwort;
  if (v.art === "werkbank") return r.auswahl.length === 0 && Object.entries(r.platzierung).every(([slot, teil]) => v.plaetze.some(p => p.id === slot) && v.teile.some(t => t.id === teil));
  if (v.art === "baustelle") return r.auswahl.length === 0 && Object.entries(r.platzierung).every(([objekt, ziel]) => v.objekte.some(o => o.id === objekt) && v.ziele.some(z => z.id === ziel));
  if (v.art === "sicherheit") return r.auswahl.every(id => v.bereiche.some(b => b.id === id)) && Object.entries(r.platzierung).every(([id, massnahme]) => v.bereiche.some(b => b.id === id && b.massnahmen.some(m => m.id === massnahme)));
  return r.auswahl.length === 0 && Object.keys(r.platzierung).length === 0;
}

export function spielAktion(v: SpielVariante, antwort: SpielAntwort, aktion: SpielAktion): SpielAntwort {
  const r = validSpielAntwort(v, antwort)
    ? { platzierung: { ...antwort.platzierung }, auswahl: [...antwort.auswahl], werte: { ...antwort.werte } }
    : neueSpielAntwort(v);
  if (aktion.typ==="werkzeug" && v.art==="praxis") {
    const f=v.felder.find(f=>f.id===aktion.feld);
    if(!f || f.id.startsWith("vor"))return r;
    const wert=dezimal(r.werte[f.id])??f.start;
    const t=aktion.taste;
    if(f.steuerung==="maske" && typeof t==="number" && Number.isInteger(t) && t>=0 && t<Math.log2(f.max+1)){
      r.werte[f.id]=String(wert ^ (1<<t));
    } else if(f.steuerung==="schalter" && t===0)r.werte[f.id]=wert?"0":"1";
    else if(f.steuerung==="regler"){
      const delta=t==="ArrowRight"||t==="ArrowUp"?1:t==="ArrowLeft"||t==="ArrowDown"?-1:0;
      if(delta || t==="Home" || t==="End")r.werte[f.id]=String(
        t==="Home"?f.min:t==="End"?f.max:Math.max(f.min,Math.min(f.max,wert+delta*f.schritt)));
    }
    return r;
  }
  if (aktion.typ === "rinneDrehen" && v.art === "praxis" && v.station === 4) {
    // Tastendrücke können vor dem nächsten 3D-Bild eintreffen.
    const feld = v.felder.find(f => f.id === "winkel");
    if (feld && (aktion.schritt === -45 || aktion.schritt === 45)) {
      const grad = Number(r.werte.winkel?.replace(",", "."));
      const start = Number.isFinite(grad) ? grad : feld.start;
      r.werte.winkel = String(Math.min(feld.max, Math.max(feld.min, start + aktion.schritt)));
    }
  } else if (aktion.typ === "platzieren") {
    const bekannt = v.art === "werkbank" ? v.plaetze.some(p => p.id === aktion.objektId) : v.art === "baustelle" ? v.objekte.some(o => o.id === aktion.objektId) : v.art === "sicherheit" && v.bereiche.some(b => b.id === aktion.objektId);
    if (bekannt && aktion.zielId === "") {
      delete r.platzierung[aktion.objektId];
      return r;
    }
    const erlaubt = v.art === "werkbank" ? v.plaetze.some(p => p.id === aktion.objektId) && v.teile.some(t => t.id === aktion.zielId) : v.art === "baustelle"
      ? v.objekte.some(o => o.id === aktion.objektId) && v.ziele.some(z => z.id === aktion.zielId)
      : v.art === "sicherheit" && v.bereiche.some(b => b.id === aktion.objektId && b.massnahmen.some(m => m.id === aktion.zielId));
    if (erlaubt) {
      if (v.art === "werkbank") for (const [slot,teil] of Object.entries(r.platzierung)) if (teil === aktion.zielId && slot !== aktion.objektId) delete r.platzierung[slot];
      r.platzierung[aktion.objektId] = aktion.zielId;
    }
  } else if (aktion.typ === "auswahl" && v.art === "sicherheit" && v.bereiche.some(b => b.id === aktion.id)) {
    if (r.auswahl.includes(aktion.id)) {
      r.auswahl = r.auswahl.filter(id => id !== aktion.id);
      delete r.platzierung[aktion.id];
    } else r.auswahl.push(aktion.id);
  } else if (aktion.typ === "wert" && felder(v).includes(aktion.feld) && typeof aktion.wert === "string" && aktion.wert.length <= 200) {
    r.werte[aktion.feld] = aktion.wert;
  } else if (aktion.typ==="blechTaste" && v.art==="praxis" && v.modell==="lf12" && v.station!==1) {
    const feld=v.station===0?"winkel":"gleitweg";
    const t=aktion.taste, mass=dezimal(r.werte[feld])??0;
    const schritt=v.station===0?5:.5, max=v.station===0?90:10;
    const delta=t==="ArrowRight" || t==="ArrowUp" ? schritt : t==="ArrowLeft" || t==="ArrowDown" ? -schritt : 0;
    if(delta || t==="Home" || t==="End")r.werte[feld]=String(t==="Home"?0:t==="End"?max:Math.min(max,Math.max(0,mass+delta)));
  } else if (aktion.typ==="spaltTaste" && v.art==="praxis" && v.modell==="lf11" && v.station===1) {
    const t=aktion.taste, mm=dezimal(r.werte.luftspalt)??0;
    const schritt=t==="ArrowRight" || t==="ArrowUp" ? 5 : t==="ArrowLeft" || t==="ArrowDown" ? -5 : 0;
    if(schritt || t==="Home" || t==="End")r.werte.luftspalt=String(t==="Home"?0:t==="End"?60:Math.min(60,Math.max(0,mm+schritt)));
  } else if (aktion.typ === "schieferTaste" && v.art === "praxis" && v.modell === "lf09") {
    // Tastendrücke können vor dem nächsten Frame eintreffen. Der gespeicherte
    // Entwurf ist die gemeinsame Grundlage für Modell und Eingabefelder.
    const t = aktion.taste;
    const dx = t==="ArrowRight" ? 1 : t==="ArrowLeft" ? -1 : 0;
    const dy = t==="ArrowUp" ? 1 : t==="ArrowDown" ? -1 : 0;
    if (v.station === 1 && (dx || dy || t==="Home" || t==="End")) {
      const wert = dezimal(r.werte.steigung) ?? 0;
      r.werte.steigung = String(t==="Home" ? 0 : t==="End" ? 25 : Math.max(0, Math.min(25, wert+dx+dy)));
    } else if (v.station === 2 && (dx || dy)) {
      const x = (dezimal(r.werte.nagelx) ?? 50) + dx*5;
      const y = (dezimal(r.werte.nagely) ?? 30) + dy*5;
      if (nagelpunkt(x,y)) {
        r.werte.nagelx = String(x);
        r.werte.nagely = String(y);
      }
    }
  } else if (aktion.typ === "punkt" && v.art === "praxis" && v.modell === "lf09" &&
      v.station === 2 && nagelpunkt(aktion.x, aktion.y)) {
    r.werte.nagelx = String(aktion.x);
    r.werte.nagely = String(aktion.y);
  } else if (aktion.typ === "punkt" && v.art === "winkel" && endlich(aktion.x) && endlich(aktion.y)) {
    r.werte.x = String(aktion.x); r.werte.y = String(aktion.y);
  }
  if (mitRinnenband(v) && dezimal(antwort.werte.stutzen) !== dezimal(r.werte.stutzen)) {
    // Ein an der alten Achse montiertes Teil muss neu angesetzt werden.
    r.werte.ansetzen = "0";
    if ("schnitt" in r.werte) r.werte.schnitt = "0";
  }
  if (v.art === "praxis" && v.modell === "lf07" && v.station === 6 && "schwenk" in r.werte) {
    const {schwenk, ausladung} = r.werte;
    if (!schwenkFrei(Number(antwort.werte.schwenk), Number(schwenk), Number(ausladung)))
      return antwort;
  }
  if (mitRinnenband(v) && "schnitt" in r.werte && r.werte.schnitt !== "3") {
    r.werte.ansetzen = "0";
  }
  if (v.art === "praxis" && v.modell === "lf07" && v.station === 4 &&
      r.werte.einlegen && (dezimal(antwort.werte.winkel) !== dezimal(r.werte.winkel) ||
        (antwort.werte.profil !== r.werte.profil && (r.werte.profil !== "2" || antwort.werte.profil !== "0")))) {
    // Beim Neuausrichten liegt das Profil wieder auf dem Bock.
    r.werte.einlegen = "0";
  }
  return r;
}

export function spielAntwortVollstaendig(v: SpielVariante, antwort: SpielAntwort): boolean {
  if (!validSpielAntwort(v, antwort)) return false;
  switch (v.art) {
    case "praxis":
      if (v.modell === "lf06" && "haftprobe" in antwort.werte && antwort.werte.haftprobe !== "1") return false;
      if (v.modell==="lf05" && v.station===0 && v.felder[0].max!==85 &&
          anrissMm(antwort.werte.anriss,brettlaenge(v))===null) return false;
      if (v.modell==="lf05" && "schnittmass" in antwort.werte && !Number(antwort.werte.schnittmass)) return false;
      return v.felder.every(f=>{const x=dezimal(antwort.werte[f.id]);return x!==null&&x>=f.min&&x<=f.max&&(!["maske","schalter","auswahl","folge"].includes(f.steuerung)||Number.isInteger(x))&&(f.steuerung!=="auswahl"||x>=1)&&(f.steuerung!=="folge"||String(x).split("").sort().join("")===f.optionen?.map((_,i)=>String(i+1)).join(""));});
    case "werkbank": return v.plaetze.every(p => !!antwort.platzierung[p.id]);
    case "baustelle": return v.objekte.every(o => !!antwort.platzierung[o.id]);
    case "sicherheit": return antwort.auswahl.length > 0 && antwort.auswahl.every(id => !!antwort.platzierung[id]);
    case "plan": return dezimal(antwort.werte.wert) !== null && dezimal(antwort.werte.laenge) !== null && ["m", "cm"].includes(antwort.werte.einheit?.trim());
    case "winkel": return ["x", "y", "kontrolle"].every(k => dezimal(antwort.werte[k]) !== null) && ["m", "cm"].includes(antwort.werte.einheit?.trim());
    case "kran": return dezimal(antwort.werte.radius) !== null && ["heben", "nicht-heben", "klaeren"].includes(antwort.werte.entscheidung);
  }
}

function kranEntscheidung(v: Extract<SpielVariante, { art: "kran" }>): string {
  const z = v.tabelle.find(z => z.radiusM === v.zielRadiusM);
  return v.lastKg === null || !z ? "klaeren" : v.lastKg <= z.maxKg ? "heben" : "nicht-heben";
}

export function bewerteSpielAntwort(v: SpielVariante, antwort: SpielAntwort): SpielBewertung {
  const gueltig = validSpielAntwort(v, antwort);
  const r = gueltig ? antwort : neueSpielAntwort(v);
  const kriterien: SpielKriterium[] = [];
  function kriterium(id: string, titel: string, richtig: boolean, erklaerung: string) {
    kriterien.push({ id, titel, richtig: gueltig && richtig, erklaerung });
  }
  switch (v.art) {
    case "praxis":
      for(const f of v.felder){const n=dezimal(r.werte[f.id]);kriterium(f.id,f.label,n!==null && n>=f.zielVon-1e-8 && n<=f.zielBis+1e-8 && (["maske","schalter"].includes(f.steuerung)?Number.isInteger(n):true),f.erklaerung);}
      break;
    case "werkbank":
      for (const p of v.plaetze) kriterium(`platz-${p.id}`, p.label, r.platzierung[p.id] === v.loesung[p.id], `${p.funktion} Hier gehört „${v.teile.find(t => t.id === v.loesung[p.id])!.label}“ hin.`);
      break;
    case "baustelle":
      for (const o of v.objekte) {
        const ziel = r.platzierung[o.id];
        const frei = !!ziel && v.objekte.every(anderes => anderes.id === o.id || r.platzierung[anderes.id] !== ziel);
        kriterium(`platz-${o.id}`, `${o.label}: geeignete freie Fläche`, frei && o.gueltigeZiele.includes(ziel),
          `${o.label} braucht eine der für diese Einrichtung freigegebenen Flächen (${o.gueltigeZiele.map(id => v.ziele.find(z => z.id === id)!.label).join(", ")}) ohne zweite Einrichtung. Verkehrswege bleiben frei.`);
      }
      break;
    case "sicherheit": {
      const gefahren = v.bereiche.filter(b => b.gefaehrlich);
      kriterium("gefahrenauswahl", "Alle Gefahren, keine ordnungsgemäßen Bereiche", r.auswahl.length === gefahren.length && gefahren.every(b => r.auswahl.includes(b.id)),
        "Markiere die beschriebenen Gefahren vollständig. Die ausdrücklich ordnungsgemäße Einrichtung ist kein weiterer Gefahrenfund.");
      for (const b of gefahren) kriterium(`massnahme-${b.id}`, `Wirksame Maßnahme: ${b.label}`, r.auswahl.includes(b.id) && b.massnahmen.some(m => m.id === r.platzierung[b.id] && m.geeignet), b.erklaerung);
      break;
    }
    case "plan": {
      const gesucht = v.gesucht === "real" ? v.zeichnungCm * v.massstab / 100 : v.realLaengeM * 100 / v.massstab;
      kriterium("rechnung", "Maßstabsrechnung", nahe(r.werte.wert, gesucht, v.toleranz), "Für die Wirklichkeit multiplizierst du das Planmaß mit der Maßstabszahl; für das Planmaß teilst du. Rechne vorher m und cm um.");
      kriterium("einheit", "Gefragte Einheit", r.werte.einheit?.trim() === (v.gesucht === "real" ? "m" : "cm"), `Gesucht ist die ${v.gesucht === "real" ? "wirkliche Länge in m" : "Zeichnungslänge in cm"}.`);
      kriterium("baukoerper", "Reale Baukörperlänge", nahe(r.werte.laenge, v.realLaengeM, v.toleranz), "Der Baukörper zeigt die reale Länge in m, auch wenn die Zeichnungslänge in cm gefragt ist.");
      break;
    }
    case "winkel":
      kriterium("punkt", "Punkt C und rechter Winkel bei A", nahe(r.werte.x, 0, v.toleranzM) && nahe(r.werte.y, v.seite * v.hoeheM, v.toleranzM), "C liegt senkrecht zu AB über oder unter A und auf der ausdrücklich vorgegebenen Seite. Eine passende Diagonale an einem anderen Punkt genügt nicht.");
      kriterium("kontrolle", "Kontrolllänge BC", nahe(r.werte.kontrolle, Math.hypot(v.basisM, v.hoeheM), v.toleranzM), "BC ist die Hypotenuse: √(AB² + AC²). Der rechte Winkel liegt zwischen AB und AC.");
      kriterium("einheit", "Gemeinsame Längeneinheit", r.werte.einheit?.trim() === "m", "Die Messfläche und die verlangte Kontrolllänge werden in m angegeben.");
      break;
    case "kran":
      kriterium("ausladung", "Geforderte Ausladung eingestellt", nahe(r.werte.radius, v.zielRadiusM, 0.001), "Die Last muss an der geforderten Ausladung geprüft werden. Ein näherer Radius ist keine Lösung für den vorgegebenen Zielpunkt.");
      kriterium("entscheidung", "Entscheidung aus vollständigen Schuldaten", r.werte.entscheidung === kranEntscheidung(v), v.erklaerung);
      break;
  }
  const erreicht = kriterien.filter(k => k.richtig).length;
  const richtig = erreicht === kriterien.length && spielAntwortVollstaendig(v, antwort);
  return { bewertung: richtig ? "richtig" : erreicht > 0 ? "teilweise" : "falsch", richtig, erreicht, moeglich: kriterien.length, kriterien };
}

export function spielMusterAntwort(v: SpielVariante): SpielAntwort {
  const r = neueSpielAntwort(v);
  switch (v.art) {
    case "praxis": r.werte = Object.fromEntries(v.felder.map(f=>[f.id,String(f.zielVon)])); break;
    case "werkbank": r.platzierung = { ...v.loesung }; break;
    case "baustelle": {
      const layout = v;
      // Backtracking statt greedy: Alternative Flächen können für das nächste
      // Objekt die einzige gültige Wahl sein. Jede Lösung bleibt kollisionsfrei.
      function belege(i: number): boolean {
        if (i === layout.objekte.length) return true;
        const o = layout.objekte[i];
        for (const ziel of o.gueltigeZiele) {
          if (Object.values(r.platzierung).includes(ziel)) continue;
          r.platzierung[o.id] = ziel;
          if (belege(i + 1)) return true;
          delete r.platzierung[o.id];
        }
        return false;
      }
      belege(0); break;
    }
    case "sicherheit":
      r.auswahl = v.bereiche.filter(b => b.gefaehrlich).map(b => b.id);
      for (const b of v.bereiche.filter(b => b.gefaehrlich)) r.platzierung[b.id] = b.massnahmen.find(m => m.geeignet)!.id;
      break;
    case "plan": r.werte = { wert: String(v.gesucht === "real" ? v.zeichnungCm * v.massstab / 100 : v.realLaengeM * 100 / v.massstab), einheit: v.gesucht === "real" ? "m" : "cm", laenge: String(v.realLaengeM) }; break;
    case "winkel": r.werte = { x: "0", y: String(v.seite * v.hoeheM), kontrolle: String(Math.hypot(v.basisM, v.hoeheM)), einheit: "m" }; break;
    case "kran": r.werte = { radius: String(v.zielRadiusM), entscheidung: kranEntscheidung(v) }; break;
  }
  return r;
}

function validMassnahmen(value: unknown): boolean {
  if (!liste(value) || value.length < 2 || !value.every(m => isRecord(m) && nurFelder(m, ["id", "text", "geeignet"]) && sichereId(m.id) && text(m.text) && typeof m.geeignet === "boolean")) return false;
  const massnahmen = value as { id: string; geeignet: boolean }[];
  return eindeutig(massnahmen.map(m => m.id)) && massnahmen.some(m => m.geeignet) && massnahmen.some(m => !m.geeignet);
}

function validVariante(value: unknown, art: unknown): value is SpielVariante {
  if (!isRecord(value) || value.art !== art || !sichereId(value.id) || !["titel", "auftrag", "hinweis", "erklaerung", "modellgrenze"].every(k => text(value[k])) || !texte(value.gegeben)) return false;
  const v = value;
  switch (v.art) {
    case "praxis": {
      if(!nurFelder(v,[...basisFelder,"modell","station","dauer","felder","schritte","verstehen"]) || !(PRAXIS_MODELLE as readonly unknown[]).includes(v.modell) || ![0,1,2,3,4,5,6,7].includes(v.station as number) || !positiv(v.dauer) || v.dauer>30 ||
        !liste(v.felder)||v.felder.length<1||v.felder.length>6||!v.felder.every(f=>isRecord(f)&&nurFelder(f,["id","label","einheit","min","max","schritt","start","zielVon","zielBis","erklaerung","steuerung","spalten","optionen"])&&sichereId(f.id)&&text(f.label)&&typeof f.einheit==="string"&&text(f.erklaerung)&&[f.min,f.max,f.start,f.zielVon,f.zielBis].every(endlich)&&positiv(f.schritt)&&Number(f.min)<Number(f.max)&&Number(f.start)>=Number(f.min)&&Number(f.start)<=Number(f.max)&&Number(f.zielVon)>=Number(f.min)&&Number(f.zielBis)<=Number(f.max)&&Number(f.zielVon)<=Number(f.zielBis)&&["regler","maske","schalter","hub","auswahl","folge"].includes(f.steuerung as string)&&Number.isInteger(f.spalten)&&Number(f.spalten)>=1&&Number(f.spalten)<=4)||
        !liste(v.schritte)||v.schritte.length!==4||!v.schritte.every(s=>isRecord(s)&&nurFelder(s,["titel","erklaerung"])&&text(s.titel)&&typeof s.erklaerung==="string"))return false;
      const p=v as unknown as Extract<SpielVariante,{art:"praxis"}>;
      if(p.verstehen!==undefined&&!text(p.verstehen))return false;
      if(!p.felder.every(f=>!["auswahl","folge"].includes(f.steuerung)||(texte(f.optionen)&&f.optionen.length>=2&&f.optionen.length<=6&&f.min===0&&f.start===0&&f.zielVon===f.zielBis&&Number.isInteger(f.zielVon)&& (f.steuerung==="auswahl"?f.max===f.optionen.length&&f.zielVon>=1&&f.zielVon<=f.max:String(f.zielVon).split("").sort().join("")===f.optionen.map((_,i)=>String(i+1)).join("")))))return false;
      return eindeutig(p.felder.map(f=>f.id))&&p.felder.some(f=>f.start<f.zielVon||f.start>f.zielBis)&&p.felder.every(f=>f.steuerung!=="maske"||(Number.isInteger(f.max)&&f.max<=4095&&Number.isInteger(Math.log2(f.max+1))&&[f.start,f.zielVon,f.zielBis].every(Number.isInteger)&&f.schritt===1));
    }
    case "werkbank": {
      const formen = ["platte", "holz", "ziegel", "schiefer", "rinne", "rohr", "metall", "reet", "solar", "vlies"];
      if (!nurFelder(v, [...basisFelder, "szene", "modus", "plaetze", "teile", "loesung", "startBelegung"]) || !formen.includes(v.szene as string) || !["bauen", "anschluss", "reparieren"].includes(v.modus as string) ||
        !liste(v.plaetze) || v.plaetze.length < 2 || v.plaetze.length > 6 || !v.plaetze.every(p => isRecord(p) && nurFelder(p,["id","label","funktion"]) && sichereId(p.id) && text(p.label) && text(p.funktion)) ||
        !liste(v.teile) || v.teile.length < 3 || v.teile.length > 8 || !v.teile.every(t => isRecord(t) && nurFelder(t,["id","label","form","farbe"]) && sichereId(t.id) && text(t.label) && formen.includes(t.form as string) && typeof t.farbe === "string" && /^#[0-9a-f]{6}$/i.test(t.farbe)) ||
        !isRecord(v.loesung) || !isRecord(v.startBelegung)) return false;
      const w = v as unknown as Extract<SpielVariante,{art:"werkbank"}>;
      const zuordnung = (r: Record<string,string>) => Object.entries(r).every(([slot,teil]) => w.plaetze.some(p=>p.id===slot) && w.teile.some(t=>t.id===teil));
      return eindeutig(w.plaetze.map(p=>p.id)) && eindeutig(w.teile.map(t=>t.id)) && Object.keys(w.loesung).length === w.plaetze.length && zuordnung(w.loesung) && zuordnung(w.startBelegung) && Object.entries(w.loesung).some(([k,v])=>w.startBelegung[k]!==v);
    }
    case "baustelle": {
      if (!nurFelder(v, [...basisFelder, "ziele", "objekte"]) || !liste(v.ziele) || v.ziele.length < 3 || !v.ziele.every(z => isRecord(z) && nurFelder(z, ["id", "label", "position", "beschreibung"]) && sichereId(z.id) && ["label", "beschreibung"].every(k => text(z[k])) && position(z.position)) ||
        !liste(v.objekte) || v.objekte.length < 2 || !v.objekte.every(o => isRecord(o) && nurFelder(o, ["id", "label", "modell", "start", "gueltigeZiele"]) && sichereId(o.id) && text(o.label) && ["palette", "wagen", "bauwagen"].includes(o.modell as string) && position(o.start) && texte(o.gueltigeZiele) && o.gueltigeZiele.every(sichereId) && eindeutig(o.gueltigeZiele))) return false;
      const typisiert = v as unknown as Extract<SpielVariante, { art: "baustelle" }>;
      if (!eindeutig(typisiert.ziele.map(z => z.id)) || !eindeutig(typisiert.objekte.map(o => o.id)) ||
        typisiert.ziele.some((z, i, alle) => alle.slice(i + 1).some(anderes => Math.hypot(z.position[0] - anderes.position[0], z.position[2] - anderes.position[2]) < 2))) return false;
      const sicher = (id: string) => {
        const p = typisiert.ziele.find(z => z.id === id)?.position;
        return !!p && p[1] === 0 && Math.abs(p[0] + 8) > 1 && Math.abs(p[2] - 6.5) > 0.75 && !(p[0] >= 1 && p[0] <= 7 && p[2] >= -4.5 && p[2] <= 0.5);
      };
      if (!typisiert.objekte.every(o => o.gueltigeZiele.every(sicher))) return false;
      const loesung = spielMusterAntwort(typisiert);
      return typisiert.objekte.every(o => !!loesung.platzierung[o.id]);
    }
    case "sicherheit": {
      if (!nurFelder(v, [...basisFelder, "bereiche"]) || !liste(v.bereiche) || v.bereiche.length < 2 || !v.bereiche.every(b => isRecord(b) && nurFelder(b, ["id", "label", "position", "modell", "gefaehrlich", "erklaerung", "massnahmen"]) && sichereId(b.id) && text(b.label) && text(b.erklaerung) && position(b.position) && typeof b.gefaehrlich === "boolean" && ["kabel", "palette", "rand", "lager"].includes(b.modell as string) && validMassnahmen(b.massnahmen))) return false;
      const bereiche = v.bereiche as Extract<SpielVariante, { art: "sicherheit" }>["bereiche"];
      return eindeutig(bereiche.map(b => b.id)) && bereiche.some(b => b.gefaehrlich) && bereiche.some(b => !b.gefaehrlich);
    }
    case "plan": return nurFelder(v, [...basisFelder, "massstab", "zeichnungCm", "realLaengeM", "gesucht", "toleranz"]) && positiv(v.massstab) && positiv(v.zeichnungCm) && positiv(v.realLaengeM) && positiv(v.toleranz) && v.toleranz < 0.1 && ["real", "zeichnung"].includes(v.gesucht as string) && Math.abs(v.zeichnungCm * v.massstab / 100 - v.realLaengeM) < 1e-8;
    case "winkel": return nurFelder(v, [...basisFelder, "basisM", "hoeheM", "seite", "toleranzM", "startPunkt"]) && positiv(v.basisM) && v.basisM <= 10 && positiv(v.hoeheM) && v.hoeheM <= 8 && [1, -1].includes(v.seite as number) && positiv(v.toleranzM) && v.toleranzM < 0.2 && liste(v.startPunkt) && v.startPunkt.length === 2 && v.startPunkt.every(endlich) && Math.abs(v.startPunkt[0]) <= 10 && Math.abs(v.startPunkt[1]) <= 8 && !(Math.abs(v.startPunkt[0]) <= v.toleranzM && Math.abs(v.startPunkt[1] - (v.seite as number) * v.hoeheM) <= v.toleranzM);
    case "kran": return nurFelder(v, [...basisFelder, "lastKg", "zielRadiusM", "tabelle"]) && (v.lastKg === null || positiv(v.lastKg)) && positiv(v.zielRadiusM) && liste(v.tabelle) && v.tabelle.length >= 2 && v.tabelle.every((z, i, alle) => isRecord(z) && nurFelder(z, ["radiusM", "maxKg"]) && positiv(z.radiusM) && positiv(z.maxKg) && (i === 0 || (isRecord(alle[i - 1]) && z.radiusM > (alle[i - 1] as { radiusM: number }).radiusM)));
    default: return false;
  }
}

/** Validiert auch eingebettete Definitionen aus gespeicherten Spielständen. */
export function validSpielDefinition(value: unknown): value is LernspielDefinition {
  const kurs = isRecord(value) && value.id === "lf07-regen" && value.lfId === "lf07" && value.art === "praxis";
  if (!isRecord(value) || !nurFelder(value, ["id", "version", "lfId", "art", "titel", "kurz", "lernziel", "minuten", "einheitIds", "auftraege"]) || !sichereId(value.id) || !sichereId(value.lfId) || !["titel", "kurz", "lernziel"].every(k => text(value[k])) || !Number.isInteger(value.version) || (value.version as number) < 1 || !positiv(value.minuten) || !arten.includes(value.art as string) || !texte(value.einheitIds) || !eindeutig(value.einheitIds) || !value.einheitIds.every(id => sichereId(id) && id.startsWith(`${value.lfId}-`)) || !liste(value.auftraege) || value.auftraege.length !== (kurs ? 8 : 3)) return false;
  if (!value.auftraege.every(a => isRecord(a) && nurFelder(a, ["id", "titel", "lernziel", "einheitId", "varianten"]) && sichereId(a.id) && ["titel", "lernziel"].every(k => text(a[k])) && liste(a.varianten) && a.varianten.length === (kurs ? 3 : 2) && a.varianten.every(v => validVariante(v, value.art)))) return false;
  const spiel = value as unknown as LernspielDefinition;
  if (spiel.auftraege.some(a => a.einheitId !== undefined &&
    (spiel.art !== "praxis" || !spiel.einheitIds.includes(a.einheitId)))) return false;
  if(spiel.art==="praxis"&&!spiel.auftraege.every((a,i)=>a.varianten.every(v=>v.art==="praxis"&&v.modell===spiel.lfId&&v.station===i)))return false;
  return eindeutig(spiel.auftraege.map(a => a.id)) && eindeutig(spiel.auftraege.flatMap(a => a.varianten.map(v => v.id)));
}
