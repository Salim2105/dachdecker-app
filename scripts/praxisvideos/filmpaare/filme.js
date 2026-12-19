"use strict";

const $ = id => document.getElementById(id);
const key = "dachdecker-academy:filmpaare:v1";
const zeit = sec => Math.floor(Math.round(sec) / 60) + ":" + String(Math.round(sec) % 60).padStart(2, "0");
const zahl = wert => /^\d+(?:[,.]\d+)?$/.test(wert.trim()) ? Number(wert.trim().replace(",", ".")) : NaN;
const themen = [
  {
    id: "blick", name: "Bildtraining", thema: "Flachdachablauf",
    icon: '<rect x="3" y="5" width="26" height="22" rx="4"/><circle cx="11" cy="12" r="3"/><path d="m5 24 6-5 4 3 6-8 8 8"/>',
    frage: "Was prüfst du am Flachdach?",
    motiv: '<img src="/film/befund.jpg" alt="Am Laubfangkorb steht Wasser. Blätter liegen über den Öffnungen."><p>Wähle alle passenden Aussagen.</p>',
    auswahl: ["Den Einlauf auf eine Verstopfung prüfen.", "Aus der Pfütze die neue Rohrgröße festlegen.", "Notwasserweg und Folgen des Aufstaus prüfen.", "Die Dampfbremse als sichere Ursache nennen."],
    pruefen(a) {
      if (!a.some(Boolean)) return [null, "Wähle mindestens eine Aussage aus."];
      if (a[1] || a[3]) return [false, "Was siehst du wirklich? Für Rohrgröße und verdeckte Schichten fehlen Angaben."];
      if (!a[0]) return [false, "Schau auf die Öffnungen des Laubfangkorbs. Was behindert den Zufluss?"];
      if (!a[2]) return [false, "Der Einlauf ist wichtig. Wohin kann das Wasser ausweichen, wenn es weiter regnet?"];
      return [true, "Genau. Die Blätter sind sichtbar. Prüfe den Einlauf und den zweiten Wasserweg. Das Foto allein liefert keine Rohrgröße."];
    }
  },
  {
    id: "zirkel", name: "Zeichnen", thema: "Mittelsenkrechte",
    icon: '<circle cx="16" cy="8" r="3"/><path d="M16 5V2m-1 9L5 29m12-18 10 18M6 17c3 7 17 7 20 0"/>',
    frage: "Wie weit öffnest du den Zirkel?",
    motiv: '<svg viewBox="0 0 320 158" role="img" aria-label="Strecke AB mit zwölf Zentimetern Länge"><g id="bogen"></g></svg><p>Zeichne die Mittelsenkrechte auf Papier. Gib für beide Bögen einen Radius ein, damit sie sich zweimal schneiden und die Achse mittig liegt.</p>',
    eingaben: ["Radius um A (cm)", "Radius um B (cm)"],
    pruefen(a) {
      const [x,y] = a.map(zahl);
      if (![x,y].every(n => Number.isFinite(n) && n > 0)) return [null, "Trage zwei positive Längen in Zentimetern ein."];
      if (x !== y) return [false, "Die Öffnungen weichen voneinander ab. So kann die Verbindung der Schnittpunkte die Strecke nicht genau halbieren."];
      if (x < 6) return [false, "Die Radien zusammen reichen nicht über die zwölf Zentimeter. Zwischen den Bögen bleibt eine Lücke."];
      if (x === 6) return [false, "Hier berühren sich die Bögen nur in der Mitte. Du brauchst zwei getrennte Schnittpunkte."];
      return [true,"Richtig. Beide Radien sind gleich und größer als 6 cm. Kontrolliere auf dem Blatt, ob deine Achse AB rechtwinklig in zwei Hälften teilt."];
    }
  },
  {
    id: "regen", name: "Rechner", thema: "Regenwasserabfluss",
    icon: '<rect x="6" y="2" width="20" height="28" rx="4"/><path d="M11 8h10M11 14h1m4 0h1m4 0h.1M11 19h1m4 0h1m4 0v5M11 24h1m4 0h1"/>',
    frage: "Wie viele Abläufe brauchst du?",
    motiv: "<p>Ein Dach hat 80 m² wirksame Fläche. Die Regenspende beträgt 300 l/(s · ha), der Abflussbeiwert C ist 1.</p><p>Ein Ablauf schafft hier 2 l/s. Berechne den Abfluss und die kleinste Anzahl für diesen vereinfachten Vergleich.</p>",
    eingaben: ["Abfluss (l/s)", "Anzahl Abläufe"],
    pruefen(a) {
      const [q,n] = a.map(zahl);
      if (!(Number.isFinite(q) && q > 0 && Number.isSafeInteger(n) && n > 0)) return [null,"Gib den Abfluss als positive Zahl und die Anzahl als ganze Zahl ein."];
      if (q !== 2.4) return [false,q > 1000 ? "Die Regenspende ist je Hektar angegeben. Hast du die Quadratmeter umgerechnet?" : q < 0.1 ? "Prüfe, ob du die Fläche zweimal durch 10 000 geteilt hast." : "Prüfe Fläche, Regenspende und Abflussbeiwert. Ein Hektar sind 10 000 Quadratmeter."];
      if (n !== 2) return [false,n === 1 ? "Der Abfluss stimmt. Bei einem Ablauf fehlen noch 0,4 l/s." : "Der Abfluss stimmt. Vergleiche ihn mit der Leistung von einem Ablauf weniger."];
      return [true,"Richtig. 300 × 80 × 1 ÷ 10 000 ergibt 2,4 l/s. Rechnerisch reichen zwei Abläufe mit je 2 l/s. Die hydraulische Planung bleibt offen."];
    }
  }
];

let stand = {thema:0, daten:{}, tempo:1, ut:false};
let katalog, film, player, thema, versuch;
try {
  const alt = JSON.parse(localStorage.getItem(key));
  if (alt && typeof alt.daten === "object" && alt.daten && themen[alt.thema]) stand = alt;
} catch { /* Auch ohne lokalen Speicher bleibt die Vorschau bedienbar. */ }
function speichern() {
  try { localStorage.setItem(key, JSON.stringify(stand)); }
  catch { $("meldung").textContent = "Dein Browser erlaubt nur das Üben bis zum Schließen der Seite."; }
}
function sichereZeit() {
  if (!player || player.readyState < 1 || player !== $("buehne").firstChild) return;
  versuch.zeiten[film.id] = player.ended ? 0 : player.currentTime;
  speichern();
}
window.addEventListener("pagehide", sichereZeit);
document.addEventListener("visibilitychange", () => { if (document.hidden) sichereZeit(); });

function status() {
  const n = themen.filter(t => stand.daten[t.id]?.versucht).length;
  $("fortschritt").textContent = n + " von 3 Aufgaben ausprobiert";
  $("analyse").textContent = versuch.versucht || versuch.hilfe ? "Film B · Fehleranalyse ansehen" : "Film B als Hilfe öffnen";
  $("analyse").hidden = versuch.b;
  $("hinweis").textContent = versuch.hilfe ? "Film B wurde vor der ersten Antwort als Hilfe geöffnet." : "";
  $("wechsel").textContent = versuch.b ? "← Zurück zu Film A" : "Jetzt selbst ausprobieren →";
}
function auswerten() {
  const [ok, text] = thema.pruefen(versuch.werte);
  $("feedback").textContent = text;
  $("feedback").classList.toggle("gut", !!ok);
  if (ok === null) return;
  versuch.geprueft = versuch.versucht = true;
  if (thema.id === "zirkel") zeichnen(...versuch.werte.map(zahl));
  status();
  speichern();
}
// 12 cm im Modell. Die Skala folgt den Radien, beide Mittelpunkte bleiben fest zueinander.
function zeichnen(a = 0, b = 0) {
  const scale = Math.min(16, 51 / Math.sqrt(Math.max(0, Math.max(a, b) ** 2 - 36)));
  const x = 160 - 6 * scale, y = 320 - x;
  const kreis = (cx,r,color) => '<circle stroke="' + color + '" fill="none" stroke-width="2.5" cx="' + cx + '" cy="65" r="' + (scale * r) + '"/>';
  $("bogen").innerHTML =
    '<defs><clipPath id="papier"><rect width="320" height="123"/></clipPath></defs>' +
    '<g clip-path="url(#papier)">' + kreis(x,a,"#76e3ca") + kreis(y,b,"#ffb483") + '</g>' +
    '<path d="M' + x + ' 65H' + y + '" stroke="#d4e4ea" stroke-width="2"/>' +
    '<g fill="#eafffb"><circle cx="' + x + '" cy="65" r="4"/><circle cx="' + y + '" cy="65" r="4"/>' +
    '<text x="' + (x-23) + '" y="71">A</text><text x="' + (y+11) + '" y="71">B</text>' +
    '<text x="160" y="146" text-anchor="middle">12 cm</text></g>';
}
function formular() {
  $("frage").textContent = thema.frage;
  $("motiv").innerHTML = thema.motiv;
  if ($("bogen")) zeichnen();
  $("feedback").textContent = "";
  $("felder").replaceChildren();
  const wahl = !!thema.auswahl;
  for (const [i,text] of (thema.auswahl || thema.eingaben).entries()) {
    const label = document.createElement("label");
    const el = document.createElement("input");
    if (wahl) {
      el.type = "checkbox";
      el.checked = !!versuch.werte[i];
      label.append(el, text);
    } else {
      el.type = "text";
      el.inputMode = thema.id === "regen" && i === 1 ? "numeric" : "decimal";
      el.maxLength = 10;
      el.value = versuch.werte[i] || "";
      label.append(text, el);
    }
    el.oninput = () => {
      versuch.werte[i] = wahl ? el.checked : el.value;
      versuch.geprueft = false;
      $("feedback").textContent = "";
      if ($("bogen")) zeichnen();
      speichern();
    };
    $("felder").append(label);
  }
  if (versuch.geprueft) auswerten();
  status();
}
function untertitel() {
  const track = player.querySelector("track");
  const gross = document.fullscreenElement === player || player.webkitDisplayingFullscreen;
  for (const t of player.textTracks) {
    t.mode = t === track.track && stand.ut ? (gross ? "showing" : "hidden") : "disabled";
  }
  $("textspur").hidden = !stand.ut || gross;
  aktualisiereText();
  $("ut").setAttribute("aria-pressed", String(stand.ut));
}

function aktualisiereText() {
  const cues = player.querySelector("track").track.activeCues;
  $("textspur").textContent = Array.from(cues || [], cue => cue.text).join(" ");
}
document.addEventListener("fullscreenchange", () => { if (player) untertitel(); });

function videoOeffnen() {
  const b = versuch.b;
  film = katalog.find(v => v.id === thema.id + (b ? "-b" : "-a"));
  $("phase").textContent = b ? "Film B · Fehleranalyse" : "Film A · Vormachen";
  $("phase").classList.toggle("b", b);
  $("titel").textContent = film.titel;
  $("dauer").textContent = zeit(film.dauer) + " min";
  $("meldung").textContent = "";
  $("download").href = film.videopfad + "?download=1";
  $("download").textContent = "MP4 speichern · " + (film.bytes / 1e6).toFixed(1).replace(".", ",") + " MB ↓";
  $("tempo").value = String(stand.tempo);
  const el = document.createElement("video");
  player = el;
  el.setAttribute("aria-labelledby","titel");
  el.controls = el.playsInline = true;
  el.preload = "metadata";
  el.poster = film.vorschaubild;
  const track = document.createElement("track");
  track.kind = "captions";
  track.label = "Deutsch";
  track.srclang = "de";
  track.src = film.untertitelpfad;
  el.append(track);
  track.track.oncuechange = () => { if (el === player) aktualisiereText(); };
  for (const event of ["webkitbeginfullscreen","webkitendfullscreen"]) {
    el.addEventListener(event, () => { if (el === player) untertitel(); });
  }
  $("buehne").replaceChildren(el);
  $("kapitel").replaceChildren(...film.kapitel.map(({titel,sekunde}) => new Option(zeit(Math.floor(sekunde)) + "  " + titel, String(sekunde))));
  const sek = versuch.zeiten[film.id] || 0;
  let bereit = false;
  el.onloadedmetadata = () => {
    if (el !== player) return;
    if (sek > 0 && sek < el.duration - .2) el.currentTime = sek;
    el.playbackRate = stand.tempo;
    untertitel();
    bereit = true;
  };
  el.onpause = el.onseeked = el.onended = () => { if (el === player && bereit) sichereZeit(); };
  el.ontimeupdate = () => {
    if (el !== player || !bereit) return;
    const i = film.kapitel.findLastIndex(z => el.currentTime + .001 >= z.sekunde);
    if (document.activeElement !== $("kapitel")) $("kapitel").selectedIndex = Math.max(0,i);
    if (Math.abs(el.currentTime - (versuch.zeiten[film.id] || 0)) >= 1) sichereZeit();
  };
  el.onerror = () => {
    if (el === player) $("meldung").textContent = "Das Video konnte nicht geöffnet werden. Du kannst es als MP4 speichern oder die Seite neu laden.";
  };
  track.onerror = () => { if (el === player) $("meldung").textContent = "Die deutschen Untertitel konnten nicht geladen werden."; };
  el.src = film.videopfad;
  untertitel();
  status();
  speichern();
}
function stoppen() {
  if (!player) return;
  sichereZeit();
  player.pause();
}
function waehlen(n) {
  stoppen();
  stand.thema = n;
  thema = themen[n];
  versuch = stand.daten[thema.id] ??= {b:false, werte:[], zeiten:{}};
  for (const [i,el] of [...$("themen").children].entries()) el.setAttribute("aria-pressed", String(i === n));
  formular();
  videoOeffnen();
}
function wechseln(b) {
  stoppen();
  if (b && !versuch.versucht) versuch.hilfe = true;
  versuch.b = b;
  videoOeffnen();
  $("titel").focus();
  $("titel").scrollIntoView({block:"start"});
}
$("aufgabe").onsubmit = e => { e.preventDefault(); auswerten(); };
$("analyse").onclick = () => wechseln(true);
$("wechsel").onclick = () => {
  if (versuch.b) return wechseln(false);
  stoppen();
  $("felder").querySelector("input").focus({preventScroll:true});
  $("frage").scrollIntoView({block:"start"});
};
$("reset").onclick = () => {
  versuch.geprueft = false;
  versuch.werte = [];
  formular();
  $("felder").querySelector("input").focus();
  speichern();
};
$("ut").onclick = () => { stand.ut = !stand.ut; untertitel(); speichern(); };
$("tempo").onchange = () => { player.playbackRate = stand.tempo = Number($("tempo").value); speichern(); };
$("kapitel").onchange = () => { const t = Number($("kapitel").value); player.currentTime = t ? t + .045 : 0; };
$("zurueck").onclick = () => { player.currentTime = 0; player.focus(); };
async function start() {
  const res = await fetch("/film/katalog.json");
  if (!res.ok) throw new Error("Katalog nicht erreichbar");
  katalog = (await res.json()).videos;
  for (const [i,t] of themen.entries()) {
    const btn = document.createElement("button");
    btn.innerHTML = '<svg aria-hidden="true" viewBox="0 0 32 32">' + t.icon + '</svg><span>' + t.name + '<small>' + t.thema + '</small></span>';
    btn.onclick = () => { if (stand.thema !== i) waehlen(i); };
    $("themen").append(btn);
  }
  waehlen(stand.thema);
  $("status").hidden = true;
  $("arbeit").hidden = false;
  fetch("/update", {method:"HEAD"}).then(r => { $("alt").hidden = !r.ok; }).catch(() => {});
}
start().catch(() => { $("status").textContent = "Die Filme sind gerade nicht erreichbar. Bitte lade die Seite erneut."; });
