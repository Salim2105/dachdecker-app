"use strict";
const $ = (id) => document.getElementById(id);
const mal = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const begrenze = (x) => Math.max(0, Math.min(x, 1));
const weich = (x) => begrenze(x) ** 2 * (3 - 2 * begrenze(x));
const zahl = (n) => Number(n.toFixed(2)).toLocaleString("de-DE");
const punkt = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const pfad = (d, stroke, w, more = "") =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const flaeche = (d, f) => `<path d="${d}" fill="${f}"/>`;
const block = (x, y, w, h, f, r = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const text = (x, y, l) => `<text x="${x}" y="${y}">${l}</text>`;
const gruppe = (x, y, s, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
const schild = (x, y, t, w = 140) => block(x - w / 2, y - 22, w, 36, "#fcf9eb", 10) + text(x, y + 3, t);
const baum = (x, y, k = 1) =>
  gruppe(
    x,
    y,
    `<ellipse cx="9" cy="4" rx="33" ry="12" fill="#153d4f" opacity=".17"/>` +
      block(-5, -33, 10, 37, "#996343", 4) +
      punkt(5, -41, 29, "#197067") +
      punkt(-6, -48, 26, "#269586") +
      punkt(-14, -57, 16, "#69bd87") +
      punkt(7, -66, 12, "#8ecd83"),
    k,
  );
const defs = `<defs>
<linearGradient id="himmel" x2="0" y2="1"><stop stop-color="#6fb9df"/><stop offset="1" stop-color="#f8eaca"/></linearGradient>
<linearGradient id="ton" x2="0" y2="1"><stop stop-color="#bd492e"/><stop offset=".73" stop-color="#ec7950"/><stop offset="1" stop-color="#ffad6e"/></linearGradient>
<linearGradient id="zink" x2="0" y2="1"><stop stop-color="#f3fbff"/><stop offset=".24" stop-color="#a1c0c9"/><stop offset="1" stop-color="#46647a"/></linearGradient>
<pattern id="gitter" width="38" height="38" patternUnits="userSpaceOnUse"><path d="M0 38V0H38" stroke="#7193ae" fill="none" opacity=".22" stroke-width="2"/></pattern>
<pattern id="ziegel" width="40" height="24" patternUnits="userSpaceOnUse"><rect width="40" height="24" fill="url(#ton)"/><path d="M1 0V22H40M10 0V22" stroke="#923d2c" fill="none" stroke-width="3"/><path d="M6 0V21" stroke="#ffb16b" fill="none" stroke-width="6"/></pattern>
<pattern id="fehler" patternUnits="userSpaceOnUse" width="14" height="14"><rect width="14" height="14" fill="#762c35"/><path d="M-1 1L1 -1M0 14L14 0M13 15L15 13" stroke="#ffe78f" stroke-width="5"/></pattern><clipPath id="begrenzung"><rect x="-2" y="-25" width="557" height="349"/></clipPath></defs>`;
const lager = (x, y) =>
  gruppe(
    x,
    y,
    block(-29, -14, 62, 33, "#9d5736", 4) +
      block(-30, -25, 62, 29, "#ffaa53", 4) +
      mal(5, (i) => block(-25 + i * 11, -24, 5, 27, "#dd7042", 1)) +
      block(-32, 13, 66, 8, "#fcce93", 2) +
      pfad("M-15 -25V11M14 -25V11", "#534d50", 5),
  );
const lkw =
  block(-37, -14, 83, 44, "#18384655", 10) +
  block(-40, -20, 80, 40, "#263d55", 8) +
  block(-43, -21, 56, 36, "#ffd587", 3) +
  block(-41, -19, 52, 32, "#b86438", 3) +
  mal(4, (i) => block(-39 + i * 13, -18, 9, 30, "#ec8952", 3)) +
  block(12, -22, 30, 39, "#ffbe46", 7) +
  block(25, -19, 13, 33, "#204965", 4) +
  block(39, -17, 5, 9, "#fff4c9", 2) +
  block(39, 5, 5, 9, "#fff4c9", 2) +
  block(15, -26, 5, 6, "#132f46") +
  block(15, 15, 5, 6, "#132f46");
const koordinaten = {
  S: [55, 360],
  A: [188, 360],
  B: [188, 183],
  C: [375, 360],
  D: [375, 183],
  E: [598, 360],
  F: [598, 183],
  Z: [598, 62],
};
const strassen = ["SA", "AB", "AC", "BD", "CD", "CE", "DF", "EF", "FZ"];
const kante = (a, b) => "M" + koordinaten[a] + "L" + koordinaten[b];
const weg = (s) => (s.variante ? ["AC", "DF"] : ["BD", "CE"]);
function sperre(s, a, b) {
  return weg(s).findIndex((k) => k === a + b || k === b + a);
}
function strecke(s) {
  const etappen = [];
  let sum = 0;
  for (let i = 1; i < s.route.length; i++) {
    const a = s.route[i - 1],
      b = s.route[i],
      [x, y] = koordinaten[a],
      [u, v] = koordinaten[b];
    const fehler = sperre(s, a, b),
      dist = Math.hypot(u - x, v - y) * (fehler < 0 ? 1 : 0.15);
    etappen.push({ a, b, x, y, dx: u - x, dy: v - y, fehler, von: sum, dist });
    sum += dist;
    if (fehler >= 0) break;
  }
  return { etappen, sum };
}
function hof(s) {
  const strasse = strassen.map(([a, b]) => pfad(kante(a, b), "#516778", 84)).join("");
  const streifen = strassen
    .map(([a, b]) => pfad(kante(a, b), "#ccd5d6", 3, 'stroke-dasharray="14 14"'))
    .join("");
  const [bau, fuss] = weg(s).map(([a, b]) => (koordinaten[a][0] + koordinaten[b][0]) / 2);
  const bauY = s.variante ? 360 : 183,
    fussY = s.variante ? 183 : 360;
  const route = mal(s.route.length - 1, (i) =>
    pfad(kante(s.route[i], s.route[i + 1]), "#65eed5", 10, 'stroke-dasharray="12 10"'),
  );
  return (
    block(0, 0, 760, 466, "#97c397") +
    block(0, 0, 760, 466, "url(#gitter)") +
    block(26, 35, 373, 66, "#587e7380", 8) +
    block(14, 15, 373, 73, "url(#ziegel)", 6) +
    pfad("M17 51H384", "#8b4937", 6) +
    block(491, 19, 214, 89, "#d1ba98", 8) +
    lager(660, 69) +
    baum(440, 91, 0.9) +
    baum(731, 135, 1.05) +
    baum(79, 222, 1.25) +
    baum(30, 257, 0.8) +
    baum(117, 282, 0.63) +
    baum(705, 366, 1.22) +
    baum(666, 424, 0.76) +
    baum(85, 460, 0.8) +
    block(251, 249, 61, 44, "#ba8851", 6) +
    mal(6, (i) => block(248 + i * 11, 237, 8, 50, "#ffe1a3", 3)) +
    strasse +
    streifen +
    gruppe(
      fuss,
      fussY,
      mal(6, (i) => block(-27, -39 + 14 * i, 54, 9, "#e7ebd8", 2)) +
        block(-16, -65, 32, 132, "#ffee8b88") +
        '<g id="person">' +
        punkt(0, 2, 12, "#14374c") +
        block(-12, -7, 24, 17, "#ffc034", 7) +
        punkt(0, -4, 9, "#fffbdd") +
        "</g>",
    ) +
    lager(bau, bauY) +
    pfad(`M${bau - 30} ${bauY + 23}h60`, "#fcfaf2", 10) +
    pfad(`M${bau - 30} ${bauY + 23}h60`, "#c0311d", 10, 'stroke-dasharray="9 12"') +
    schild(bau, bauY - 62, "Lager", 108) +
    schild(fuss, fussY + 77, "Fußweg", 114) +
    schild(516, 63, "Ziel", 74) +
    route +
    Object.entries(koordinaten)
      .slice(1)
      .map(
        ([id, [x, y]]) =>
          `<g class="punkt" data-ort="${id}"><circle cx="${x}" cy="${y}" r="25" stroke="#204356" stroke-width="4" fill="${s.route.includes(id) ? "#78e2c9" : "#fff7e6"}"/>${text(x, y + 8, id)}<circle cx="${x}" cy="${y}" r="42" fill="transparent"/></g>`,
      )
      .join("") +
    '<g id="auto" transform="translate(55 360)">' +
    lkw +
    '</g><g id="signal"/>'
  );
}
const anlieferung = {
  titel: "Bring die Ziegel ans Ziel",
  bereich: "Baustelle einrichten",
  label: "Probefahrt starten",
  zeit: 7500,
  neu: () => ({ route: "S" }),
  bild: hof,
  daten: (s) =>
    `Wähle die Wegpunkte vom Lkw bis Z. Halte den markierten Fußweg frei und umfahre den Lagerplatz. ${s.variante ? "Die Belegung hat sich geändert." : ""}`,
  legende: (s) =>
    `Zufahrt links unten. ${weg(s)[0].split("").join("–")} ist Lagerfläche, ${weg(s)[1].split("").join("–")} ist nur für Fußgänger. Z liegt hinter F.`,
  tipp: "Verfolge vom Ziel aus die freien Straßen rückwärts. Du darfst nur direkt benachbarte Punkte verbinden.",
  werkzeug: (s) =>
    `<b>Dein Weg</b><p>${s.route.split("").join(" → ")}</p><div class="wahl">${"ABCDEFZ"
      .split("")
      .map((k) => `<button data-ort="${k}" ${nachbar(s, k) ? "" : "disabled"}>${k}</button>`)
      .join(
        "",
      )}</div><div class="wahl"><button data-ort="-" ${s.route.length === 1 ? "disabled" : ""}>Letzten Punkt entfernen</button></div>`,
  bereit: (s) => s.route.endsWith("Z"),
  wert: (s) => {
    const { etappen, sum } = strecke(s),
      ende = etappen.at(-1),
      ok = ende.fehler < 0;
    return {
      ok,
      detail: ok
        ? "Die Lieferung erreicht Z. Der Weg der Beschäftigten bleibt frei, die Lagerfläche ist von der Fahrbahn getrennt."
        : `Stopp vor ${ende.a}–${ende.b}. ${ende.fehler === 0 ? "Dort steht Material im Fahrweg." : "Dieser Weg ist für Personen reserviert."} Führe die Route über eine freie Verbindung.`,
      zeichne(t) {
        const dist = weich(t / 0.92) * sum;
        const e = etappen.find((e) => e.von + e.dist >= dist) || ende;
        const len = Math.hypot(e.dx, e.dy),
          r = (dist - e.von) / len;
        const prev = etappen[Math.max(0, etappen.indexOf(e) - 1)];
        const winkel = (a) => (Math.atan2(a.dy, a.dx) * 180) / Math.PI;
        const w =
          winkel(prev) + (((winkel(e) - winkel(prev) + 540) % 360) - 180) * weich((dist - e.von) / 27);
        $("auto").setAttribute("transform", `translate(${e.x + e.dx * r} ${e.y + e.dy * r}) rotate(${w})`);
        $("person").setAttribute("transform", `translate(0 ${52 * Math.sin(7 * t)})`);
        if (t > 0.92)
          $("signal").innerHTML = schild(
            ok ? 516 : e.x,
            ok ? 63 : e.y - 57,
            ok ? "Am Ziel" : "Stopp",
            ok ? 110 : 96,
          );
        return t > 0.92
          ? ok
            ? "Lieferung angekommen"
            : "Lkw hält vor dem Konflikt"
          : `Fahrt von ${e.a} nach ${e.b}`;
      },
    };
  },
};
function nachbar(s, k) {
  const a = s.route.at(-1);
  return !s.route.includes(k) && (strassen.includes(a + k) || strassen.includes(k + a));
}
function panorama() {
  return (
    block(0, 0, 760, 466, "url(#himmel)") +
    punkt(638, 77, 42, "#ffeab1") +
    flaeche("M0 271Q126 153 312 226T760 176V444H0Z", "#72ada1") +
    flaeche("M0 262Q183 334 318 276T760 243V466H0Z", "#84b887") +
    baum(686, 355, 1.65) +
    baum(724, 381, 0.8) +
    baum(43, 336, 1.12) +
    flaeche("M0 404L585 383L760 415V466H0Z", "#e1cfb1")
  );
}
const wahl = (k, v, l, s) =>
  `<button data-wahl="${k}" value="${v}" aria-pressed="${s[k] === v}">${l}</button>`;
function regenBild(s) {
  const x = s.seite === "links" ? 153 : 523;
  const dach = "M65 216L169 49H630L580 216Z";
  return (
    panorama() +
    flaeche("M96 197H557V390H96Z", "#fff1d2") +
    flaeche("M557 197L636 161V361L557 390Z", "#c69674") +
    flaeche("M93 223H557V280L94 256Z", "#ddbf97") +
    block(225, 284, 162, 94, "#d1a878", 3) +
    block(232, 291, 148, 80, "#29506b", 2) +
    mal(
      3,
      (i) =>
        block(237 + i * 48, 296, 40, 69, "#80b3c8", 2) + pfad(`M${240 + i * 48} 330l31 -25`, "#afdbe4", 5),
    ) +
    block(219, 371, 174, 10, "#f8f2d8") +
    flaeche("M580 216L630 47L649 175L635 181V169Z", "#893d2b") +
    flaeche(dach, "#883823") +
    `<g transform="matrix(1 0 -.48 1 173 49)"><rect width="458" height="166" fill="url(#ziegel)"/></g>` +
    pfad("M169 49H630", "#b0452a", 19) +
    pfad("M168 44H629", "#ffb371", 6) +
    pfad("M169 49L79 214H578L629 49", "#b54d32", 11) +
    '<g id="regen"></g>' +
    pfad(`M${x} 235V258L${x + 24} 281V401`, "#385569", 32) +
    pfad(`M${x - 1} 235V258L${x + 23} 281V401`, "#9dbbc4", 26) +
    mal(2, (i) => block(x + 4, 305 + 60 * i, 39, 9, "#496878", 3)) +
    `<ellipse cx="${x + 24}" cy="406" rx="38" ry="15" fill="#435561"/><ellipse cx="${x + 24}" cy="403" rx="29" ry="9" fill="#1e303c"/>` +
    flaeche(`M${x - 30} 227h60l-18 29h-24Z`, "url(#zink)") +
    block(57, 208, 547, 36, "url(#zink)", 13) +
    block(62, 207, 535, 17, "#295268", 8) +
    mal(7, (i) => block(80 + i * 83, 226, 8, 19, "#48616b", 2)) +
    '<g id="wasser"></g>' +
    schild(345, 24, "Dachhälfte · 20 m × " + (s.variante ? 8 : 10) + " m", 331) +
    schild(386, 435, s.typ ? s.typ + " l/s × 0,5" : "Stutzen wählen", 215)
  );
}
const regen = {
  titel: "Hält der Stutzen mit?",
  bereich: "Entwässerung",
  label: "Regen starten",
  zeit: 6900,
  neu: () => ({ seite: "rechts", typ: 0, menge: "" }),
  bild: regenBild,
  daten: (s) =>
    `Die gezeigte Dachhälfte entwässert in eine Rinne. Berechne den Zufluss und wähle den kleinsten ausreichenden Stutzen.<p class="daten">Grundriss dieser Hälfte 20 × ${s.variante ? 8 : 10} m · Regenspende 300 l/(s·ha) · C = 1. Im Modell ist nur die Hälfte der Tabellenleistung nutzbar.</p>`,
  tipp: "Ein Hektar hat 10.000 m². Teile die Grundfläche in m² durch 10.000 und multipliziere mit Regenspende und C. Vergleiche mit der halben Leistung jedes Stutzens.",
  legende: () =>
    "Die blaue Spur zeigt den Wasserweg im Schnitt. Der Stutzen lässt sich an beide Enden versetzen. Die Rinne fällt im Modell zum gewählten Ende.",
  werkzeug: (
    s,
  ) => `<label for="menge">Wie viel fließt zu? (l/s)</label><input id="menge" maxlength="9" inputmode="decimal" placeholder="Deine Berechnung" value="${s.menge}">
  <b>Tabellenleistung</b><div class="wahl">${[8, 10, 14].map((v) => wahl("typ", v, v + " l/s", s)).join("")}</div>
  <b>Stutzen einsetzen</b><div class="wahl">${wahl("seite", "links", "Links", s) + wahl("seite", "rechts", "Rechts", s)}</div>`,
  bereit: (s) => s.typ > 0 && /^\d+([.,]\d+)?$/.test(s.menge),
  wert: (s) => {
    const q = s.variante ? 4.8 : 6,
      kap = s.typ * 0.5,
      zuViel = Math.max(0, q - kap);
    const rechnung = Number(s.menge.replace(",", ".")) === q,
      pass = kap >= q && (s.typ === 8 || (s.typ === 10 ? 4 : 5) < q);
    const x = s.seite === "links" ? 153 : 523;
    return {
      ok: rechnung && pass,
      detail: `Der Dachhälfte fließen ${zahl(q)} l/s zu. ${s.typ} × 0,5 ergibt ${zahl(kap)} l/s. ${zuViel ? "Pro Sekunde fehlen " + zahl(zuViel) + " Liter Abflussleistung." : !pass ? "Ein kleineres Modell reicht auch." : "Die kleinste passende Variante ist eingebaut."} ${rechnung ? "" : "Prüfe die Umrechnung von m² in Hektar."}`,
      zeichne(t) {
        const fluss = begrenze((t - 0.18) * 3.1),
          druck = begrenze((t - 0.44) * 3.9);
        $("regen").innerHTML =
          mal(38, (i) => {
            const p = (i * 0.382 + t * 4) % 1,
              u = 113 + ((i * 59) % 456);
            return pfad(`M${u + 20 - 34 * p} ${p * 199}l-4 12`, "#d9faff", 3);
          }) +
          mal(12, (i) => {
            const p = (i * 0.19 + t * 2.35) % 1;
            return pfad(`M${191 + i * 38 - 69 * p} ${69 + p * 122}l-8 17`, "#72e9ff", 4);
          });
        const level = 5 + 7 * druck * (zuViel ? 1 : 0);
        const u = x + 24;
        $("wasser").innerHTML =
          block(71, 222 - level, 515, level, "#19ade8", 4) +
          mal(16, (i) =>
            punkt(x + (83 + i * 32 - x) * (1 - ((t * 1.72 + i * 0.39) % 1)), 218, "3", "#bdffff"),
          ) +
          pfad(
            `M${x} 220V258L${u} 281V402`,
            "#0e99dd",
            s.typ + 2,
            `pathLength="100" stroke-dasharray="${fluss * 100} 110"`,
          ) +
          pfad(
            `M${x} 220V258L${u} 281V402`,
            "#a0f6ff",
            3,
            `opacity="${druck}" stroke-dasharray="14 18" stroke-dashoffset="${-t * 435}"`,
          ) +
          (zuViel && druck > 0
            ? mal(9, (i) => {
                const p = (i * 0.16 + t * 3) % 1;
                return pfad(
                  `M${x - 23 + i * 6 + Math.sin(i) * p * 30} ${221 + p * 180 * druck}l0 13`,
                  "#1bb8eb",
                  5,
                );
              }) + `<ellipse cx="${x}" cy="422" rx="${druck * 54}" ry="${druck * 11}" fill="#33b4e6"/>`
            : "");
        return t < 0.18
          ? "Regen trifft die Dachhälfte"
          : t < 0.53
            ? "Wasser strömt zum Stutzen"
            : zuViel
              ? "Rückstau am Stutzen · Überlauf"
              : "Der Abfluss hält mit";
      },
    };
  },
};

function dachBild(s) {
  const reihen = s.reihen,
    spalten = s.spalten;
  return (
    panorama() +
    flaeche("M38 365H558V437H38Z", "#ffe2b9") +
    flaeche("M558 366L676 73V401L558 437Z", "#ca9469") +
    flaeche("M558 382L675 68L739 382L725 392L671 118L576 386Z", "#943f32") +
    pfad("M40 383H557L679 69", "#623e34", 21) +
    `<g transform="matrix(1 0 -.4 1 153 73)">` +
    block(0, -12, 519, 322, "#2c5668", 3) +
    mal(7, (i) => block(7 + i * 83, -12, 13, 323, "#b57b4e") + block(7 + i * 83, -12, 8, 323, "#ffc989")) +
    mal(
      reihen + 1,
      (i) =>
        block(0, (300 * i) / reihen, 519, 9, "#aa6a43") + block(0, (300 * i) / reihen, 519, 5, "#f8d49a"),
    ) +
    mal(spalten + 1, (i) => pfad(`M${(i * 519) / spalten} 0v300`, "#ffe188", 2, 'stroke-dasharray="7 7"')) +
    '<g id="deckung" clip-path="url(#begrenzung)"></g></g>' +
    pfad("M152 63H674", "#923e2e", 18) +
    pfad("M151 58H674", "#ff9861", 6) +
    schild(412, 28, "Breite " + (s.variante ? "214,5" : "195") + " cm", 242) +
    schild(642, 416, (s.variante ? "297" : "330") + " cm", 139) +
    schild(247, 423, reihen + " Abstände  ·  " + spalten + " Spalten", 351)
  );
}
const stepper = (key, label, value) =>
  `<div class="zeile"><span>${label}</span><div class="schritte"><button data-step="${key}" value="-1" aria-label="${label} weniger" ${value <= 7 ? "disabled" : ""}>−</button><output>${value}</output><button data-step="${key}" value="1" aria-label="${label} mehr" ${value >= 13 ? "disabled" : ""}>+</button></div></div>`;
const deckung = {
  titel: "Passt die letzte Reihe?",
  bereich: "Dacheinteilung",
  label: "Fläche eindecken",
  zeit: 6800,
  neu: () => ({ reihen: 8, spalten: 9 }),
  bild: dachBild,
  daten: (s) =>
    `Teile das vorbereitete Feld ein. Die Randmaße sind schon abgezogen. Beide Deckmaße müssen passen.<p class="daten">Einteilungslänge ${s.variante ? 297 : 330} cm · Breite ${s.variante ? "214,5" : 195} cm<br>Decklänge 32–34 cm · Deckbreite 19–20 cm</p>`,
  legende: () =>
    "Gelbe Linien zeigen die Schnurschläge. Beim Probelauf begrenzt das Modell jedes Deckmaß auf den zulässigen Bereich. Schraffuren zeigen Lücken oder Überstände.",
  tipp: "Teile Länge und Breite durch einen Wert im jeweiligen Deckbereich. Prüfe danach mit ganzen Abschnittszahlen nach. Zwischen zwei Latten liegt ein Abstand.",
  werkzeug: (s) =>
    stepper("reihen", "Lattenabstände", s.reihen) + stepper("spalten", "Ziegel je Reihe", s.spalten),
  bereit: () => true,
  wert: (s) => {
    const l = (s.variante ? 297 : 330) / s.reihen,
      b = (s.variante ? 214.5 : 195) / s.spalten,
      hoch = ((300 / s.reihen) * Math.max(32, Math.min(l, 34))) / l,
      breit = ((519 / s.spalten) * Math.max(19, Math.min(b, 20))) / b;
    const hOk = l >= 32 && l <= 34,
      bOk = b >= 19 && b <= 20;
    const tip = (x, min, max) => (x > max ? "zu groß" : x < min ? "zu klein" : "passt");
    let last = 0;
    return {
      ok: hOk && bOk,
      detail: `Decklänge ${zahl(l)} cm · ${tip(l, 32, 34)}. Deckbreite ${zahl(b)} cm · ${tip(b, 19, 20)}. ${hOk && bOk ? "Das Feld schließt an beiden Kanten." : "Prüfe die markierte Restfläche. Mehr Abschnitte machen das einzelne Maß kleiner."}`,
      zeichne(t) {
        const n = s.reihen * s.spalten,
          next = Math.min(n, Math.floor((t * n) / 0.89));
        if (next > last) {
          const neu =
            mal(next - last, (index) => {
              const i = index + last;
              const x = (i % s.spalten) * breit,
                y = 300 - (1 + Math.floor(i / s.spalten)) * hoch;
              return gruppe(
                x,
                y,
                block(0, -4, breit, hoch + 6, "#87372a", 3) +
                  block(1, -5, breit - 2, hoch + 4, "url(#ton)", 3) +
                  block(3, -4, 7, hoch + 3, "#ffaf72", 3) +
                  pfad(`M12 -3v${hoch}`, "#c65832", 3),
              );
            }) +
            (next === n
              ? block(0, 0, 519, 300, "transparent") +
                (!hOk
                  ? block(
                      0,
                      Math.min(0, 300 - s.reihen * hoch),
                      519,
                      Math.abs(300 - s.reihen * hoch),
                      "url(#fehler)",
                    )
                  : "") +
                (!bOk
                  ? block(
                      Math.min(519, s.spalten * breit),
                      0,
                      Math.abs(519 - s.spalten * breit),
                      300,
                      "url(#fehler)",
                    )
                  : "") +
                pfad("M0 0H519V300H0Z", hOk && bOk ? "#87ffe2" : "#fff7dd", 4)
              : "");
          $("deckung").insertAdjacentHTML("beforeend", neu);
          last = next;
        }
        return next < n
          ? `Reihe ${1 + Math.floor(next / s.spalten)} von ${s.reihen} · ${next} Ziegel`
          : hOk && bOk
            ? "Beide Deckmaße passen"
            : "Prüfe die Randanschlüsse";
      },
    };
  },
};
const spiele = { ...stationen, 1: anlieferung, 7: regen, 8: deckung };
const keys = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 131, 132, 14, 15, 16, 17];
const nameFeld = (n) => (n === 131 ? "13a" : n === 132 ? "13b" : String(n));
const eingebettet = window.parent !== window && keys.includes(Number(location.hash.slice(1)));
const fix = eingebettet ? Number(location.hash.slice(1)) : null;
const gespeichert = "spielproben-23-v1";
if (eingebettet) {
  document.body.classList.add("eingebettet");
  const mitteilen = () =>
    window.parent.postMessage({ typ: "modellhoehe", wert: document.body.offsetHeight }, location.origin);
  new ResizeObserver(mitteilen).observe(document.body);
} else {
  $("felder").innerHTML = keys
    .map((n) => '<option value="' + n + '">LF ' + nameFeld(n) + " · " + spiele[n].bereich + "</option>")
    .join("");
  $("felder").onchange = () => {
    const n = Number($("felder").value);
    history.replaceState(null, "", "#" + n);
    waehle(n);
  };
}
const reduziert = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const dauer = () => ($("langsam").getAttribute("aria-pressed") === "true" ? 2 : 1);
const einzel = () => $("bewegung").getAttribute("aria-pressed") === "true";
let feld = 1,
  spiel,
  s,
  akt,
  request;
const staende = {};
function beginn(n, variante = false) {
  return { ...spiele[n].neu(), variante, versuche: 0, hilfe: false, geloest: false, bericht: "" };
}
function sichern() {
  try {
    const json = JSON.stringify({ feld, staende, tempo: dauer(), einzel: einzel() });
    if (eingebettet) window.parent.postMessage({ typ: "modellstand", json }, location.origin);
    else localStorage.setItem(gespeichert, json);
  } catch {
    $("kicker").textContent = "Speicher nicht verfügbar · Übe hier weiter";
  }
}
function laden(stand) {
  let alt;
  try {
    alt = JSON.parse(eingebettet ? stand : localStorage.getItem(gespeichert));
  } catch {
    alt = null;
  }
  for (const key of fix ? [fix] : keys) {
    const a = alt?.staende?.[key];
    const b = beginn(key, !!a?.variante);
    if (a) {
      if (key === 1 && /^S[ABCDEFZ]{0,7}$/.test(a.route)) {
        for (const k of a.route.slice(1)) if (nachbar(b, k)) b.route += k;
      }
      if (key === 7) {
        if ([8, 10, 14].includes(a.typ)) b.typ = a.typ;
        if (a.seite === "links") b.seite = "links";
        if (typeof a.menge === "string" && /^[0-9.,]{0,9}$/.test(a.menge)) b.menge = a.menge;
      }
      if (key === 8)
        for (const k of ["reihen", "spalten"])
          if (Number.isInteger(a[k]) && a[k] >= 7 && a[k] <= 13) b[k] = a[k];
      for (const k of Object.keys(spiele[key].neu())) if (spiele[key].validiere?.(k, a[k])) b[k] = a[k];
      b.versuche = Number.isSafeInteger(a.versuche) ? a.versuche : 0;
      b.hilfe = !!a.hilfe;
      b.bericht = a.bericht === "fertig" ? "fertig" : "";
      b.geloest = !!a.geloest;
    }
    staende[key] = b;
  }
  $("langsam").setAttribute("aria-pressed", String(alt?.tempo === 2));
  $("bewegung").setAttribute("aria-pressed", String(reduziert || !!alt?.einzel));
  const hash = Number(location.hash.slice(1));
  waehle(fix || (keys.includes(hash) ? hash : keys.includes(alt?.feld) ? alt.feld : 1));
}
function stop() {
  cancelAnimationFrame(request);
  akt = null;
  $("pause").hidden = true;
  $("pause").textContent = "Pause";
  $("werkzeug").disabled = false;
  $("zurueck").disabled = false;
  $("bewegung").disabled = false;
}
function waehle(n) {
  stop();
  if (!keys.includes(n) || (fix && fix !== n)) return;
  feld = n;
  if (!fix) $("felder").value = String(n);
  spiel = spiele[n];
  s = staende[n];
  document
    .querySelectorAll("[data-lf]")
    .forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.lf === n)));
  $("titel").textContent = spiel.titel;
  $("tipp").open = false;
  $("tipp").querySelector("p").textContent = spiel.tipp;
  darstellen();
  if (s.bericht === "fertig" && spiel.bereit(s)) {
    const wert = spiel.wert(s);
    $("phase").textContent = wert.zeichne(1);
    $("fortschritt").value = 1;
    ergebnis(wert);
  }
  sichern();
}
function status() {
  $("kicker").textContent =
    "LF " +
    nameFeld(feld) +
    " · " +
    spiel.bereich +
    " · " +
    (s.variante ? "Transfer" : "Einstieg") +
    (s.versuche ? " · " + s.versuche + "× geprüft" : "") +
    (s.hilfe ? " · mit Tipp" : "");
  $("start").disabled = (!!akt && !einzel()) || !spiel.bereit(s);
}
function darstellen() {
  $("bild").innerHTML =
    `<title id="beschreibung">${spiel.titel}. ${spiel.legende(s)}</title>` + defs + spiel.bild(s);
  $("legende").textContent = spiel.legende(s);
  $("phase").textContent =
    feld === 1
      ? "Zum Planen die Punkte antippen"
      : feld === 7
        ? "Wasserprobe vorbereiten"
        : feld === 8
          ? "Einteilung am Modell prüfen"
          : spiel.bereit(s)
            ? "Modell bereit · Test starten"
            : "Stelle das Modell ein";
  $("auftrag").innerHTML = spiel.daten(s);
  $("werkzeug").innerHTML = spiel.werkzeug(s);
  $("bericht").replaceChildren();
  $("fortschritt").value = 0;
  $("start").textContent = spiel.label;
  status();
}
function ergebnis(wert) {
  const box = $("bericht");
  box.className = wert.ok ? "richtig" : "";
  const titel = document.createElement("b");
  titel.textContent = wert.ok
    ? "Auftrag gelöst" + (s.hilfe ? " · mit Tipp" : "")
    : "Hier kannst du nachbessern";
  box.replaceChildren(titel, document.createTextNode(wert.detail));
  if (wert.ok) {
    const neu = document.createElement("button");
    neu.textContent = s.variante ? "Zurück zum Einstieg" : "Anderer Auftrag · selbst probieren";
    neu.onclick = () => {
      staende[feld] = beginn(feld, !s.variante);
      waehle(feld);
      $("titel").scrollIntoView({ block: "start" });
    };
    box.append(neu);
  }
  $("start").textContent = "Ablauf wiederholen";
}
function aendern(knopf) {
  if (akt) return;
  const { ort, step, wahl } = knopf.dataset;
  if (ort && feld === 1) {
    if (ort === "-" && s.route.length > 1) s.route = s.route.slice(0, -1);
    else if (nachbar(s, ort)) s.route += ort;
    else {
      $("phase").textContent = "Wähle einen freien Nachbarpunkt.";
      return;
    }
  } else if (step && feld === 8) s[step] = Math.max(7, Math.min(13, s[step] + Number(knopf.value)));
  else if (wahl && feld === 7) s[wahl] = wahl === "typ" ? Number(knopf.value) : knopf.value;
  else if (wahl && spiel.validiere?.(wahl, Number(knopf.value))) s[wahl] = Number(knopf.value);
  else return;
  const fokus = knopf === document.activeElement;
  s.bericht = "";
  s.geloest = false;
  darstellen();
  sichern();
  if (fokus) {
    const neu = [...$("werkzeug").querySelectorAll("button")].find(
      (b) =>
        b.value === knopf.value &&
        b.dataset.step === step &&
        b.dataset.wahl === wahl &&
        b.dataset.ort === ort,
    );
    (neu && !neu.disabled
      ? neu
      : spiel.bereit(s)
        ? $("start")
        : $("werkzeug").querySelector("button:enabled")
    )?.focus({ preventScroll: true });
  }
}
function tick(jetzt) {
  if (!akt || akt.pause) return;
  if (!einzel())
    akt.t = Math.min(1, akt.t + Math.max(0, Math.min(80, jetzt - akt.zeit)) / (spiel.zeit * dauer()));
  akt.zeit = jetzt;
  const phase = akt.wert.zeichne(akt.t);
  if ($("phase").textContent !== phase) $("phase").textContent = phase;
  $("fortschritt").value = akt.t;
  if (akt.t === 1) {
    const wert = akt.wert;
    stop();
    if (s.bericht !== "fertig") s.versuche++;
    s.bericht = "fertig";
    s.geloest = wert.ok;
    status();
    ergebnis(wert);
    sichern();
    if ($("bericht").getBoundingClientRect().bottom > innerHeight) {
      $("phase").textContent += " · Ergebnis unten ↓";
    }
  } else if (!einzel()) request = requestAnimationFrame(tick);
}
function pausieren() {
  if (!akt || einzel()) return;
  akt.pause = !akt.pause;
  $("pause").textContent = akt.pause ? "Weiter" : "Pause";
  if (!akt.pause) {
    akt.zeit = performance.now();
    request = requestAnimationFrame(tick);
  } else cancelAnimationFrame(request);
}
$("start").onclick = () => {
  if (akt && einzel()) {
    akt.t = Math.min(1, akt.t + 0.2);
    tick(performance.now());
    return;
  }
  if (akt || !spiel.bereit(s)) return;
  darstellen();
  akt = { t: einzel() ? 0.2 : 0, zeit: performance.now(), wert: spiel.wert(s), pause: false };
  $("werkzeug").disabled = true;
  $("bewegung").disabled = true;
  $("zurueck").disabled = true;
  $("start").disabled = !einzel();
  $("start").textContent = einzel() ? "Nächster Schritt" : "Test läuft …";
  $("pause").hidden = false;
  $("pause").textContent = einzel() ? "Nächster Schritt" : "Pause";
  $("pause").focus({ preventScroll: true });
  if(eingebettet)window.parent.postMessage({typ:"modellstartbild"},location.origin);
  const r = $("bild").getBoundingClientRect();
  if (r.top < 0 || r.bottom > innerHeight) $("bild").scrollIntoView({ block: "start" });
  tick(performance.now());
};
$("pause").onclick = () => (einzel() ? $("start").click() : pausieren());
document.addEventListener("visibilitychange", () => {
  if (document.hidden && akt && !akt.pause) pausieren();
});
$("zurueck").onclick = () => {
  if (akt) return;
  Object.assign(s, spiel.neu(), { bericht: "", geloest: false });
  darstellen();
  sichern();
};
$("tipp").ontoggle = () => {
  if ($("tipp").open && !s.geloest) {
    s.hilfe = true;
    status();
    sichern();
  }
};
for (const id of ["bewegung", "langsam"])
  $(id).onclick = () => {
    $(id).setAttribute("aria-pressed", String($(id).getAttribute("aria-pressed") !== "true"));
    sichern();
  };
$("werkzeug").oninput = (e) => {
  if (e.target.id !== "menge") return;
  if (!/^[0-9.,]{0,9}$/.test(e.target.value)) {
    e.target.value = "";
    e.target.placeholder = "Nur Zahlen mit Dezimalkomma";
  }
  s.menge = e.target.value;
  s.bericht = "";
  s.geloest = false;
  $("bericht").replaceChildren();
  $("start").textContent = spiel.label;
  $("bild").innerHTML = defs + spiel.bild(s);
  $("fortschritt").value = 0;
  $("phase").textContent = "Wasserprobe vorbereiten";
  status();
  sichern();
};
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-lf],[data-ort],[data-wahl],[data-step]");
  if (!b) return;
  if (b.dataset.lf && !fix) {
    const n = Number(b.dataset.lf);
    history.replaceState(null, "", "#" + n);
    waehle(n);
  } else aendern(b);
});
if (eingebettet) {
  let bereit = false;
  window.addEventListener("message", (e) => {
    if (e.source !== window.parent || e.origin !== location.origin || bereit || e.data?.typ !== "modellstart")
      return;
    bereit = true;
    if (Number.isFinite(e.data.font))
      document.documentElement.style.fontSize = Math.max(16, Math.min(e.data.font, 28)) + "px";
    laden(e.data.json);
  });
  window.parent.postMessage({ typ: "modellbereit" }, location.origin);
} else laden();
