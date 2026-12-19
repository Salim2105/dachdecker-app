// Schulmodelle. Die Angaben sind auf den einzelnen Versuch beschränkt.
const stationen = {};
const fest = "#153b53",
  hell = "#fdf2d6",
  rot = "#c0543b",
  tuerkis = "#168c88",
  cyan = "#29c5ec",
  gelb = "#ffc563";
function leiste(x, y, w, h, f) {
  return (
    block(x + 3, y + 6, w, h, "#0c223d55", 3) +
    block(x, y, w, h, f, 3) +
    block(x + 1, y + 1, w - 2, 4, "#ffffff55", 2)
  );
}
function masstab(x, y, l, n) {
  return leiste(x, y, l, 32, gelb) + mal(n + 1, (i) => block(x + (i * l) / n, y, 2, i % 5 ? 10 : 21, fest));
}
function regenTropfen(x, y, t, z = 1) {
  return mal(34, (i) =>
    pfad(`M${x + ((i * 41) % 440)} ${y + ((i * 0.71 + t * 3) % 1) * 120 * z}l-5 14`, "#218ec9", 4),
  );
}
function stroemung(d, p, farbe = cyan) {
  return (
    pfad(d, "#0b345666", 14) +
    pfad(d, farbe, 9, `pathLength="100" stroke-dasharray="${100 * begrenze(p)} 101"`) +
    pfad(
      d,
      "#defaff",
      3,
      `opacity="${begrenze(p - 1)}" stroke-dasharray="6 21" stroke-dashoffset="${-p * 180}"`,
    )
  );
}
function tafel() {
  return block(0, 0, 760, 466, "#c4dfe8") + block(0, 0, 760, 466, "url(#gitter)");
}
function marke(x, y, ok) {
  return (
    punkt(x, y, 23, ok ? "#097459" : "#b53728") +
    pfad(ok ? `M${x - 11} ${y}l8 9 15 -18` : `M${x - 9} ${y - 9}l18 18m0 -18l-18 18`, "white", 5)
  );
}
function panel(key, titel, werte) {
  return { key, titel, werte };
}
function simulation(id, bereich, titel, label, aufgabe, legende, tipp, regler, auswerten, bild, phasen) {
  stationen[id] = {
    bereich,
    titel,
    label,
    zeit: 5800,
    daten: aufgabe,
    legende: () => legende,
    tipp,
    neu: () => Object.fromEntries(regler.map((r) => [r.key, -1])),
    bereit: (s) => regler.every((r) => Object.hasOwn(r.werte, s[r.key])),
    validiere: (k, n) =>
      regler.some((r) => r.key === k && Number.isInteger(n) && n >= 0 && n < r.werte.length),
    bild: (s) => tafel() + bild(s, 0) + '<g id="versuch"></g>',
    werkzeug: (s) =>
      regler
        .map(
          (r) =>
            `<b>${r.titel}</b><div class="wahl">${r.werte.map((v, i) => wahl(r.key, i, v, s)).join("")}</div>`,
        )
        .join(""),
    wert: (s) => {
      const [a, b, detail] = auswerten(s),
        ok = a && b;
      return {
        ok,
        detail,
        zeichne(t) {
          const gruppe = $("versuch");
          gruppe.innerHTML = tafel() + bild(s, t, a, b) + (t > 0.93 ? marke(715, 42, ok) : "");
          return t < 0.38 ? phasen[0] : t < 0.85 ? phasen[1] : ok ? phasen[2] : phasen[3];
        },
      };
    },
  };
}
const linksRechts = ["Links", "Rechts"];
simulation(
  2,
  "Regensicherheit",
  "Wasser unter der Deckung",
  "Beregnung starten",
  (s) =>
    `Wind drückt Wasser unter einen Ziegel. Schließe zwei Bahnen auf der ${s.variante ? "linken" : "rechten"} Dachhälfte so an, dass Wasser bis zur Traufe abläuft. Die rote Linie ist die Holzunterlage.`,
  "Der Schnitt zeigt die Bahn oberhalb der Holzunterlage. Der First ist der höchste Punkt. Die blaue Spur beginnt an der undichten Stelle.",
  "Denke an zwei übereinandergelegte Dachziegel. Auf welcher Seite muss das Wasser den Stoß überlaufen?",
  [
    panel("stoss", "Welche Bahn liegt am Stoß oben?", ["Firstseitige", "Traufseitige"]),
    panel("ende", "Bahn an der Traufe", ["Hinter das Holz", "Auf das Einlaufblech"]),
  ],
  (s) => [
    s.stoss === 0,
    s.ende === 1,
    s.stoss !== 0
      ? "Der entgegenstehende Bahnenrand fängt den Wasserfilm. Die firstseitige Bahn muss die traufseitige überdecken."
      : s.ende !== 1
        ? "Der Stoß leitet weiter. Am Ende würde aber das Holz nass. Führe die Bahn auf das Einlaufblech."
        : "Wasser passiert den überdeckten Stoß außen und gelangt über das Blech in die Rinne.",
  ],
  (s, t, a, b) => {
    const spiegel = s.variante ? "translate(760 0) scale(-1 1)" : "";
    return (
      panorama() +
      `<g transform="${spiegel}">` +
      flaeche("M94 118L640 338V425H95Z", "#fef2d4") +
      pfad("M90 128L607 335V413", "#984639", 28) +
      pfad("M83 101L623 317", "#dfae66", 19) +
      mal(6, (i) =>
        gruppe(
          78 + i * 91,
          50 + i * 36,
          `<g transform="rotate(22)">${leiste(0, 0, 100, 19, rot)}${leiste(3, 1, 93, 7, "#ff9861")}</g>`,
        ),
      ) +
      pfad("M90 90L403 " + (s.stoss === 0 ? 199 : 219), "#174057", 10) +
      pfad(
        "M330 " + (s.stoss === 1 ? 169 : 196) + "L578 277" + (s.ende === 1 ? "L676 313" : "L579 360"),
        tuerkis,
        11,
      ) +
      pfad("M606 333Q650 431 699 333", "url(#zink)", 18) +
      (t
        ? regenTropfen(96, -55, t) +
          stroemung(
            "M188 45L184 109L352 180" +
              (!a ? "L339 215L373 277" : !b ? "L570 264L572 378" : "L682 305L662 368"),
            t * 1.52,
          )
        : "") +
      "</g>" +
      schild(s.variante ? 606 : 154, 375, "Holzunterlage", 191) +
      schild(375, 113, "Bahnenstoß", 160)
    );
  },
  ["Regen dringt ein", "Die Bahn übernimmt", "Rinne erreicht", "Holz wird nass"],
);

simulation(
  3,
  "Mauerwerksverband",
  "Die versetzte Fuge",
  "Verband aufmauern",
  (s) =>
    `Baue zwei Schichten im Halbsteinverband auf die vorhandene Reihe. Unten beginnt die Mauer mit einem ${s.variante ? "halben" : "ganzen"} Stein. Wähle die beiden Anfangssteine.`,
  "Die Mauer wächst von unten nach oben. Der rote Strich zeigt nach dem Test zwei Fugen direkt übereinander.",
  "Lege die nächste Stoßfuge jeweils über die Mitte des Steins darunter.",
  [panel("mitte", "Mittlere Schicht", ["Ganz", "Halb"]), panel("oben", "Obere Schicht", ["Ganz", "Halb"])],
  (s) => [
    s.mitte !== +s.variante,
    s.oben !== s.mitte,
    s.mitte === +s.variante
      ? "Die mittleren Fugen laufen bis zur unteren Reihe durch. Wechsle den ersten Stein."
      : s.oben === s.mitte
        ? "Oben stehen die Fugen auf denen der Mitte. Wechsle dort das Startformat."
        : "Die Stoßfugen sind in beiden Übergängen um einen halben Stein versetzt.",
  ],
  (s, t, a, b) => {
    let mauer = leiste(32, 363, 696, 39, "#788c95");
    for (const [j, halb] of [+s.variante, s.mitte, s.oben].entries()) {
      const y = 299 - 70 * j;
      if (halb === -1) continue;
      const anzahl = 5 + halb;
      mauer += mal(anzahl, (i) => {
        const p = j && t ? weich((t - (j - 1) * 0.38 - i * 0.049) * 7.8) : 1;
        const x = 60 + 128 * i - (i ? 64 * halb : 0);
        return p <= 0
          ? ""
          : gruppe(
              x,
              y - 90 * (1 - p),
              leiste(1, 0, halb && (i === 0 || i === 5) ? 59 : 123, 62, j === 1 ? "#d67245" : "#bc5236") +
                block(8, 10, 26, 6, "#ffbf8866", 3),
            );
      });
    }
    return (
      panorama() +
      mauer +
      (t > 0.83 && (!a || !b) ? pfad(`M${186 + s.mitte * 64} ${a ? 154 : 225}v130`, "#8b102a", 8) : "") +
      schild(380, 68, "Halbsteinverband", 252)
    );
  },
  ["Erste Lage prüfen", "Steine einsetzen", "Fugen versetzt", "Durchgehende Fuge"],
);

simulation(
  4,
  "Stahlbeton",
  "Stahl im Querschnitt",
  "Beton einfüllen",
  (s) =>
    `Platziere den Stab auf Abstandhaltern. Gemessen wird von der Schalung bis zur äußeren Stahlkante. Das Modell verlangt unten ${s.variante ? 40 : 30} mm und links ${s.variante ? 30 : 20} mm Überdeckung.`,
  "Der Schnitt zeigt das Bauteil nach dem Füllen. Alle Maße sind ausschließlich Vorgaben dieses Übungsplans.",
  "Der Radius gehört zum Stahl. Miss den freien Raum zwischen dem Rand des Stabs und der Schalung.",
  [
    panel("boden", "Abstand unten", ["20 mm", "30 mm", "40 mm"]),
    panel("seite", "Abstand links", ["20 mm", "30 mm", "40 mm"]),
  ],
  (s) => [
    s.boden === 1 + Number(s.variante),
    s.seite === Number(s.variante),
    s.boden !== 1 + Number(s.variante)
      ? "Vergleiche den unteren Abstandhalter mit dem Planmaß bis zum Stahlrand."
      : s.seite !== Number(s.variante)
        ? "Unten stimmt die Lage. An der linken Schalung fehlt noch der passende Abstand."
        : "Der Stahl sitzt auf dem geplanten Abstand. So bleibt der vorgesehene Betonraum erhalten.",
  ],
  (s, t, a, b) => {
    const x = 155 + 40 * (s.seite + 2),
      y = 350 - 40 * (s.boden + 2);
    return (
      pfad("M125 86V380H638V86", "#925d3d", 28) +
      pfad("M125 86V380H638V86", "#d29655", 12) +
      block(140, 365 - 258 * weich(t * 1.14), 483, 258 * weich(t * 1.14), "#8c9fa7") +
      (s.boden < 0 || s.seite < 0
        ? masstab(175, 256, 397, 20)
        : leiste(x - 15, y + 15, 30, 350 - y, "#46647b") +
          pfad(`M${x} ${y}H560V132H${x}Z`, fest, 9) +
          [x, 560].map((u) => punkt(u, y, 15, "#263546") + punkt(u, y, 7, "#859caf")).join("") +
          pfad(`M140 ${y}H${x - 15}`, t > 0.8 && !b ? "#eb3523" : gelb, 8) +
          pfad(`M${x + 30} 365V${y + 15}`, t > 0.8 && !a ? "#eb3523" : gelb, 6)) +
      schild(373, 50, "Schalung im Schnitt", 278)
    );
  },
  ["Stahl positionieren", "Betonraum füllen", "Planmaße stimmen", "Randmaß prüfen"],
);

simulation(
  5,
  "Holzbedarf",
  "Zwei Stücke aus einem Brett",
  "Zuschnitt simulieren",
  (s) =>
    `Aus einem 300 cm langen Brett brauchst du zuerst ${s.variante ? 135 : 145} cm und dann 150 cm. Beide Sägeschnitte verbrauchen je 0,5 cm. Markiere den Beginn der ersten Schnittfuge und plane den Rest.`,
  "Der Maßstab beginnt links. Orange ist das erste Teil, grün das zweite. Rechts bleibt das Reststück.",
  "Trage vom linken Ende aus ab. Nach jedem Schnitt geht eine halbe Zentimeterbreite vom Brett ab.",
  [
    panel("anriss", "Erste Marke", ["135 cm", "145 cm", "150 cm"]),
    panel("rest", "Erwarteter Rest", ["4 cm", "5 cm", "14 cm", "15 cm"]),
  ],
  (s) => [
    s.anriss === (s.variante ? 0 : 1),
    s.rest === (s.variante ? 2 : 0),
    s.anriss !== (s.variante ? 0 : 1)
      ? "Die erste Schnittmarke weicht vom geforderten Nutzmaß ab."
      : s.rest !== (s.variante ? 2 : 0)
        ? "Ziehe beide Schnittfugen ab. Zusammen verbrauchen sie 1 cm."
        : `Die benötigten Stücke und zwei Schnittfugen passen, ${s.variante ? 14 : 4} cm bleiben übrig.`,
  ],
  (s, t) => {
    const x = [135, 145, 150][s.anriss] * 2,
      y = weich((t - 0.34) * 2.5);
    return (
      masstab(80, 100, 600, 30) +
      leiste(80, 187, 600, 85, "#e8b477") +
      mal(6, (i) => pfad(`M85 ${197 + i * 11}q200 -10 585 2`, "#b57e48", 2)) +
      (s.anriss < 0
        ? ""
        : leiste(80, 187 - 42 * y, x, 85, "#d99849") +
          leiste(81 + x, 187 + 84 * y, Math.min(300, 599 - x), 85, tuerkis) +
          pfad(`M${80 + x} 152v${32 + 100 * weich(t * 3)}`, fest, 4) +
          (t > 0.83
            ? schild(
                382,
                411,
                x === 300 ? "Zweites Teil zu kurz" : `Rest · ${zahl(299 - x / 2 - 150)} cm`,
                310,
              )
            : "")) +
      schild(380, 50, "300 cm", 124)
    );
  },
  ["Marke anfahren", "Schnittfugen abziehen", "Teile passen", "Zuschnitt prüfen"],
);

simulation(
  6,
  "Dämmung",
  "Wärme auf Abwegen",
  "Wärmefluss prüfen",
  (s) =>
    `Vergleiche zwei gleich dicke Dämmstoffe. Wähle die ${s.variante ? "höhere" : "niedrigere"} Wärmeleitfähigkeit und schließe die Fuge. Beobachte den Unterschied zur Vergleichsprobe.`,
  "Wärme wandert von der warmen zur kalten Seite. Die Geschwindigkeit der Punkte verdeutlicht den Unterschied qualitativ.",
  "Kleineres Lambda bedeutet bei gleicher Dicke größeren Wärmewiderstand. Eine offene Fuge unterbricht die Dämmschicht.",
  [
    panel("lambda", "Lambda in W/(m·K)", ["0,032", "0,040"]),
    panel("fuge", "Stoß herstellen", ["Fuge offen", "Lückenlos"]),
  ],
  (s) => [
    s.lambda === +s.variante,
    s.fuge === 1,
    s.lambda !== +s.variante
      ? "Vergleiche die Nachkommastellen der Wärmeleitfähigkeit."
      : s.fuge !== 1
        ? "Der Materialwert passt. Die Lücke unterbricht aber die dämmende Ebene."
        : "Die Schicht ist geschlossen. Bei gleicher Dicke leitet der größere Lambda-Wert mehr Wärme.",
  ],
  (s, t) =>
    block(47, 102, 665, 320, "#477b9a", 15) +
    block(47, 102, 110, 320, "#d77353", 15) +
    [0, 1]
      .map((j) => {
        let y = 135 + j * 150,
          typ = j ? 1 - s.lambda : s.lambda;
        return (
          leiste(170, y, 400, 123, "#ffdb84") +
          mal(10, (i) => pfad(`M${177 + 39 * i} ${y + 108}l18 -92 18 92`, "#d09a49", 3)) +
          (!j && s.fuge === 0 ? block(170, y + 45, 400, 21, "#a9ccdb") : "") +
          mal(16, (i) =>
            punkt(
              100 +
                ((i * 0.113 +
                  t * (s.lambda < 0 ? 1 : 1 + typ * 0.6 + (!j && s.fuge === 0 && i % 3 === 0 ? 1.4 : 0))) %
                  1) *
                  567,
              y + 19 + (i % 3) * 36,
              7,
              "#b63225",
            ),
          ) +
          schild(647, y + 69, s.lambda < 0 ? "?" : typ ? "0,040" : "0,032", 100)
        );
      })
      .join("") +
    schild(380, 55, "Oben deine Probe", 252),
  ["Temperaturunterschied", "Wärmestrom vergleichen", "Probe stimmt", "Schicht prüfen"],
);

simulation(
  9,
  "Schieferdeckung",
  "Dem Gebinde folgen",
  "Gebinde anlegen",
  (s) =>
    `Lies die Vorgabe im Musterfeld. Das Gebinde soll nach ${s.variante ? "links" : "rechts"} steigen. Übertrage die Steigung ohne Absatz auf das nächste Feld und versetze die Stoßfugen um einen halben Stein.`,
  "Die helle Linie ist der Schnurschlag. Der helle Rand eines Steins zeigt seine Fußkante. Das Feld ist ein vereinfachtes Verbandsmodell.",
  "Folge der Schnur von der niedrigen zur hohen Seite. Vergleiche dann die Fugen der benachbarten Reihen.",
  [
    panel("richtung", "Steigung", ["Nach links", "Waagerecht", "Nach rechts"]),
    panel("verband", "Reihe darüber", ["Gleich beginnen", "Halb versetzen"]),
  ],
  (s) => [
    s.richtung === (s.variante ? 0 : 2),
    s.verband === 1,
    s.richtung !== (s.variante ? 0 : 2)
      ? "Die Fußkanten laufen aus der Flucht des Schnurschlags."
      : s.verband !== 1
        ? "Die Fugen fluchten. Verschiebe die Reihe darüber um eine halbe Steinbreite."
        : "Gebindesteigung und Versatz folgen dem Übungsplan.",
  ],
  (s, t) => {
    const richtung = s.variante ? 1 : -1;
    return (
      block(50, 34, 660, 399, "#704a35", 12) +
      mal(8, (i) => leiste(56, 39 + i * 49, 646, 42, "#c28d5a")) +
      mal(3, (j) =>
        mal(6, (i) => {
          const x = 68 + i * 93 + (j % 2 && s.verband === 1 ? 46 : 0);
          const p = t ? weich(t * 6 - j * 1.6 - i * 0.24) : 0.96;
          return p
            ? gruppe(
                x,
                290 - 82 * j + (x - 335) * (s.richtung < 0 ? 0 : 1 - s.richtung) * 0.14 - (1 - p) * 180,
                `<g transform="skewY(${s.richtung < 0 ? 0 : 8 * (1 - s.richtung)})">` +
                  flaeche("M0 0H91V76Q76 101 0 101Z", i % 2 ? "#36526b" : "#29455d") +
                  pfad("M3 96Q70 97 86 75", "#83a3b8", 4) +
                  "</g>",
              )
            : "";
        }),
      ) +
      pfad(`M50 ${388 - 40 * richtung}l652 ${91 * richtung}`, "#fff692", 5)
    );
  },
  ["Schnur spannen", "Gebinde anlegen", "In der Flucht", "Kanten vergleichen"],
);

simulation(
  10,
  "Flachdach",
  "Finde die Senke",
  "Flutprobe starten",
  (s) =>
    `Ordne dem Tiefpunkt den Hauptablauf zu. Plane für den Ausfall des Hauptablaufs einen zweiten, unabhängigen Weg ins Freie. Der Hochpunkt liegt ${s.variante ? "links" : "rechts"}.`,
  "Der Schnitt überhöht das Gefälle. Im zweiten Teil des Versuchs fällt der Hauptablauf aus. Die Übung zeigt nur das Funktionsprinzip.",
  "Wo sammelt sich Wasser, wenn du der tieferen Dachkante folgst? Eine gemeinsame verstopfte Leitung kann beide Abläufe lahmlegen.",
  [
    panel("ort", "Hauptablauf", linksRechts),
    panel("not", "Weg des Notüberlaufs", ["Gleiche Sammelleitung", "Freier Auslauf"]),
  ],
  (s) => [
    s.ort === +s.variante,
    s.not === 1,
    s.ort !== +s.variante
      ? "Das Wasser steht tiefer als der gewählte Einlauf. Verlege den Hauptablauf in die Senke."
      : s.not !== 1
        ? "Der verschlossene Strang verhindert auch den Notabfluss. Der zweite Weg muss unabhängig bleiben."
        : "Der Tiefpunkt entwässert. Beim Ausfall führt ein unabhängiger Weg das Wasser frei ab.",
  ],
  (s, t, a, b) => {
    const tief = s.variante ? 606 : 154,
      x = s.ort ? 606 : 154,
      links = s.variante ? 162 : 236,
      rechts = 398 - links;
    const h = weich(t * 2.7) * ((a ? 8 : 60) + weich((t - 0.53) * 3) * (b ? 74 : 125));
    const w = Math.min(452, (h * 452) / 74);
    return (
      panorama() +
      block(99, 246, 562, 150, hell) +
      flaeche(`M99 264V${links}H154L606 ${rechts}H661V264Z`, "#e4ad55") +
      pfad(`M99 76V${links}H154L606 ${rechts}H661V76`, fest, 16) +
      (s.ort < 0 ? "" : pfad(`M${x} ${s.ort ? rechts : links}V394`, "#506b7e", 27)) +
      pfad(`M${tief} 155h${s.variante ? 111 : -111}v67`, fest, 18) +
      (t
        ? regenTropfen(163, 8, t) +
          flaeche(
            `M${tief} 230v-${h}h${s.variante ? -w : w}L${tief} ${230 - Math.max(0, h - 74)}Z`,
            "#3cb9e5ae",
          ) +
          (a && t < 0.53 ? stroemung(`M${x} 223V400`, t * 4) : "") +
          (t > 0.53 ? marke(x, 325, false) : "") +
          (t > 0.78 && b ? stroemung(`M${tief} 155h${s.variante ? 111 : -111}v230`, (t - 0.78) * 7) : "")
        : "")
    );
  },
  ["Regen setzt ein", "Hauptablauf fällt aus", "Zweiter Weg übernimmt", "Wasser bleibt stehen"],
);

simulation(
  11,
  "Fassadenbau",
  "Bring Luft hinter die Fassade",
  "Strömung prüfen",
  (s) =>
    `Hinter der Bekleidung ist der Luftweg ${s.variante ? "oben" : "unten"} zugesetzt. Wähle die nötige Öffnung und führe die Luft ohne Unterbrechung an der waagerechten Latte vorbei.`,
  "Schnitt von innen nach außen. Links liegt die Wand, rechts die Bekleidung. Die Punkte zeigen den freien Luftstrom.",
  "Die Hinterlüftung braucht unten Zuluft, oben Abluft und dazwischen einen durchgängigen Querschnitt.",
  [
    panel("offen", "Blockade entfernen", ["Unten", "Oben"]),
    panel("latte", "Luftspalt", ["Quer verschließen", "Durchgang lassen"]),
  ],
  (s) => [
    s.offen === +s.variante,
    s.latte === 1,
    s.offen !== +s.variante
      ? "Am zugesetzten Rand bleibt der Luftaustausch unterbrochen."
      : s.latte !== 1
        ? "Die Querlatte unterbricht den Luftweg. Sichere einen durchgehenden freien Querschnitt."
        : "Die Luft kann vom unteren Eintritt bis zum Austritt über die ganze Höhe strömen.",
  ],
  (s, t, a, b) => {
    const zu = s.offen !== +s.variante,
      stau = zu && !s.variante ? 156 : !b ? 341 : zu ? 515 : 710;
    return (
      panorama() +
      block(106, 24, 139, 407, "#96614a", 5) +
      mal(10, (i) => leiste(107, 25 + i * 40, 135, 33, "#cb8254")) +
      leiste(245, 24, 135, 407, "#ffcf68") +
      block(380, 24, 112, 407, "#204356") +
      mal(6, (i) => leiste(494, 66 + i * 59, 38, 53, "#395668")) +
      (zu ? block(484, s.variante ? 22 : 390, 54, 39, rot) : "") +
      leiste(s.latte === 1 ? 475 : 380, 208, s.latte === 1 ? 38 : 123, 30, "#ae7640") +
      (t
        ? pfad(
            "M637 410H430V44H637",
            "#9eeefe",
            10,
            `stroke-dasharray="14 14" stroke-dashoffset="${-t * 665}" pathLength="760" mask="url(#weg)"`,
          ) +
          `<defs><mask id="weg"><path d="M637 410H430V44H637" fill="none" stroke="white" stroke-width="20" pathLength="760" stroke-dasharray="${Math.min(stau, t * 900)} 850"/></mask></defs>`
        : "") +
      schild(304, 35, "Dämmung", 143)
    );
  },
  ["Zuluft testen", "Luftweg verfolgen", "Durchgang frei", "Strömung behindert"],
);

simulation(
  12,
  "Metalldeckung",
  "Bewegung zulassen",
  "Sonne einschalten",
  (s) =>
    `Eine Metallschar verlängert sich im Schulmodell um ${s.variante ? 8 : 5} mm. Der Festbereich ist links vorgegeben. Bestimme das bewegliche Ende und das kleinste ausreichende freie Maß für diesen Hub.`,
  "Die Bewegung ist stark vergrößert. Die Schar darf im Modell die Endbegrenzung erreichen, aber nicht überschreiten. Reale Anschlüsse brauchen zusätzliche Reserven.",
  "Am Festpunkt bleibt die Schar liegen. Gegenüber muss sie sich in Längsrichtung verschieben können.",
  [
    panel("haft", "Hafte rechts", ["Festhaft", "Schiebehaft"]),
    panel("platz", "Bewegungsraum", ["3 mm", "5 mm", "8 mm"]),
  ],
  (s) => [
    s.haft === 1,
    s.platz === (s.variante ? 2 : 1),
    s.haft !== 1
      ? "Beide Enden sind festgehalten. Bei Erwärmung entsteht Zwang."
      : s.platz !== (s.variante ? 2 : 1)
        ? "Vergleiche den Hub mit der kleinsten passenden Lücke im Modell."
        : "Der feste Bezug bleibt erhalten. Der Schiebehaft erlaubt die dargestellte Verlängerung.",
  ],
  (s, t) => {
    const p = weich(t * 1.22),
      hub = (s.variante ? 8 : 5) * 12 * p,
      spalt = ([3, 5, 8][s.platz] || 8) * 12,
      bewegung = s.haft === 1 ? Math.min(spalt, hub) : 0,
      knick = (hub - bewegung) * 1.25;
    return (
      tafel() +
      punkt(630, 80, 40, "#ffb740") +
      mal(8, (i) =>
        gruppe(630, 80, `<g transform="rotate(${45 * i})">${pfad("M0 49V63", "#e29521", 6)}</g>`),
      ) +
      leiste(55, 302, 659, 53, "#bb8453") +
      leiste(566 + spalt, 178, 28, 124, fest) +
      pfad(`M101 266H188Q358 ${266 - knick} 500 266H${554 + bewegung}`, fest, 22) +
      pfad(`M101 261H188Q358 ${261 - knick} 500 261H${554 + bewegung}`, "#92becd", 14) +
      leiste(114, 244, 36, 55, rot) +
      leiste(486 + bewegung, 246, 36, 53, s.haft === 1 ? tuerkis : rot) +
      schild(143, 400, "Festbereich", 169) +
      schild(569, 400, s.haft === 1 ? "Schiebehaft" : s.haft < 0 ? "Hafte" : "Festhaft", 158) +
      schild(245, 88, `Hub · ${zahl(hub / 12)} mm`, 212)
    );
  },
  ["Schar erwärmt sich", "Hafte beobachten", "Platz reicht", "Bewegung prüfen"],
);

simulation(
  131,
  "Kehlen",
  "Zwei Flächen, ein Wasserweg",
  "Wasser laufen lassen",
  (s) =>
    `Zwischen zwei Dachflächen liegt eine ${s.variante ? "nach außen gewölbte" : "nach innen gefaltete"} Schnittlinie. Bestimme die Linie und lege fest, wohin das Regenwasser läuft.`,
  "Draufsicht mit Querschnitt unten. Beobachte die zwei Wasserströme und den gemeinsamen Schnittpunkt.",
  "Eine Kehle sammelt Wasser, ein Grat trennt zwei Wasserwege. Achte auf die Form des Querschnitts.",
  [
    panel("linie", "Schnittlinie", ["Grat", "Kehle"]),
    panel("pfeil", "Pfeile legen", ["Zur Mitte", "Nach außen"]),
  ],
  (s) => [
    s.linie === 1 - Number(s.variante),
    s.pfeil === +s.variante,
    s.linie !== 1 - Number(s.variante)
      ? "Vergleiche die mittlere Höhe mit den Rändern."
      : s.pfeil !== +s.variante
        ? "Die Fließrichtung folgt dem Gefälle jeder Seite."
        : s.variante
          ? "Der Grat teilt den Wasserstrom auf beide Dachflächen."
          : "In der Kehle treffen sich die Wasserwege beider Flächen.",
  ],
  (s, t) => {
    const a = s.variante;
    return (
      tafel() +
      flaeche("M93 61H668L714 287H46Z", "url(#ziegel)") +
      pfad("M380 58V290", a ? rot : "#526c80", 38) +
      pfad("M380 58V290", a ? "#ffaf72" : "#9abaca", 16) +
      pfad(a ? "M143 423L380 330L617 423" : "M143 330L380 423L617 330", fest, 18) +
      [-1, 1]
        .map((d) => {
          const richtung = (s.pfeil === 0 ? -1 : 1) * d;
          return (
            (s.pfeil >= 0
              ? pfad(
                  `M${380 + d * 170} 120h${richtung * 57}l${-richtung * 16} -12m${richtung * 16} 12l${-richtung * 16} 12`,
                  hell,
                  6,
                )
              : "") +
            (t
              ? stroemung(
                  a ? `M${380 + d * 30} 82l${d * 259} 183` : `M${380 + d * 220} 88L380 196V295`,
                  t * 1.55,
                )
              : "")
          );
        })
        .join("")
    );
  },
  ["Schnitt betrachten", "Wasserprobe", "Wasserwege stimmen", "Pfeile und Schnitt prüfen"],
);

simulation(
  132,
  "Reetdeckung",
  "Die Traufkante richten",
  "Kante abziehen",
  (s) =>
    `Das Bundbild ist an einer Stelle ungleichmäßig. Bestimme das betroffene Bund und ${s.variante ? "gleiche den Rücksprung aus" : "richte den Überstand zurück"}. Die Schnur bleibt liegen.`,
  "Die untere Kante der Halme soll an der gespannten Schnur enden. Der Klopfer bewegt nur das gewählte Bund.",
  "Vergleiche die Halmenden in jedem Bund einzeln mit der Schnur. Vor und zurück beziehen sich auf die Traufe.",
  [
    panel("bund", "Bund", ["1", "2", "3", "4"]),
    panel("schub", "Korrektur", ["Zur Traufe", "Von der Traufe weg"]),
  ],
  (s) => [
    s.bund === (s.variante ? 2 : 1),
    s.schub === +s.variante,
    s.bund !== (s.variante ? 2 : 1)
      ? "Das bearbeitete Bund war vorher bündig. Suche die Abweichung an der Schnur."
      : s.schub !== +s.variante
        ? "Die Abweichung wird größer. Kehre die Richtung um."
        : "Die Halmenden liegen wieder auf einer gemeinsamen Linie.",
  ],
  (s, t) => {
    const move = (s.schub === 0 ? 1 : -1) * 46 * weich(t * 1.32);
    return (
      block(0, 0, 760, 466, "#345963") +
      mal(4, (i) => {
        const y = (i === (s.variante ? 2 : 1) ? (s.variante ? -46 : 46) : 0) + (s.bund === i ? move : 0);
        return (
          gruppe(
            91 + i * 147,
            y,
            mal(32, (j) =>
              pfad(
                `M${12 + j * 4} 0l${j * 0.45 - 8} ${333 + Math.sin(j) * 4}`,
                ["#bd843b", "#f4cd72", "#dca551", "#a16a38"][j % 4],
                5,
              ),
            ) + leiste(2, 150, 139, 10, "#794932"),
          ) + schild(162 + i * 147, 48, String(i + 1), 52)
        );
      }) +
      pfad("M42 333H716", "#a2ffeb", 5) +
      (s.bund >= 0 && t
        ? gruppe(
            92 + s.bund * 147,
            365 + move + Math.sin(24 * t) * 6,
            block(0, -17, 140, 38, "#824428", 9) + leiste(55, 18, 28, 73, "#c98e52"),
          )
        : "")
    );
  },
  ["Schnur kontrollieren", "Bund ausrichten", "Kante bündig", "Flucht weicht ab"],
);

simulation(
  14,
  "Anschlusshöhe",
  "Die richtige Bezugsebene",
  "Belag aufbauen",
  (s) =>
    `Die Abdichtung endet 24 cm über der Rohfläche. Der fertige Belag liegt ${s.variante ? 12 : 9} cm höher. Setze den Nullpunkt für die freie Anschlusshöhe und bestimme das Maß nach dem Aufbau.`,
  "Blau zeigt die aufgekantete Abdichtung. Das Übungsmaß ist keine Aussage zur Zulässigkeit eines Anschlusses.",
  "Was bleibt nach dem Verlegen oberhalb der fertigen Oberfläche sichtbar?",
  [
    panel("nullpunkt", "Nullpunkt", ["Rohfläche", "Oberkante Belag"]),
    panel("hoehe", "Freie Höhe", ["12 cm", "15 cm", "24 cm"]),
  ],
  (s) => [
    s.nullpunkt === 1,
    s.hoehe === (s.variante ? 0 : 1),
    s.nullpunkt !== 1
      ? "Ein Teil des Anschlusses liegt unter dem fertigen Belag. Setze das Maßband neu an."
      : s.hoehe !== (s.variante ? 0 : 1)
        ? "Ziehe die gesamte Aufbauhöhe von der Höhe über der Rohfläche ab."
        : "Das Maß beginnt auf dem fertigen Belag und reicht bis zur Oberkante der Abdichtung.",
  ],
  (s, t) => {
    const h = (s.variante ? 12 : 9) * 9,
      p = weich(t * 1.35);
    return (
      leiste(50, 329, 640, 87, "#869daa") +
      leiste(54, 34, 136, 295, "#b58c69") +
      pfad("M199 108V324H684", "#206d9f", 12) +
      block(210, 318 - h * p, 468, h * p, "#c49c64") +
      mal(4, (i) => leiste(213 + i * 116, 318 - h * p, 111, 18, "#e3cfb2")) +
      (s.nullpunkt < 0
        ? ""
        : pfad(`M309 108H248V${324 - (s.nullpunkt ? h * p : 0)}H309`, fest, 5) +
          (t > 0.84 ? schild(382, 139, s.nullpunkt ? (s.variante ? "12 cm" : "15 cm") : "24 cm", 110) : "")) +
      schild(456, 54, "Wandanschluss", 226)
    );
  },
  ["Höhe markieren", "Belag ergänzen", "Freie Höhe stimmt", "Bezug prüfen"],
);

simulation(
  15,
  "Fassadenaufmaß",
  "Wie viel Giebel bleibt?",
  "Flächen aufmessen",
  (s) =>
    `Die Giebelwand ist 8 m breit und bis zur Traufe 3 m hoch. Die Giebelspitze liegt weitere ${s.variante ? 3 : 2} m darüber. Ziehe für den reinen Materialbedarf eine Öffnung von 2 × 1 m ab.`,
  "Gelb markiert das gewählte obere Teilstück. Gesucht ist die geometrische Nettofläche ohne Verschnitt oder Abrechnungsregeln.",
  "Zerlege die Wand in Rechteck und Dreieck. Das Fenster wird nur einmal abgezogen.",
  [
    panel("form", "Spitze ergänzen", ["Dreieck", "Rechteck"]),
    panel("netto", "Nettofläche", ["30 m²", "32 m²", "34 m²", "36 m²"]),
  ],
  (s) => [
    s.form === 0,
    s.netto === (s.variante ? 2 : 0),
    s.form !== 0
      ? "Das obere Rechteck umfasst auch die beiden Flächen neben den Dachschrägen."
      : s.netto !== (s.variante ? 2 : 0)
        ? `Die Wand unter der Traufe hat 24 m². Addiere die halbe Grundseite mal ${s.variante ? 3 : 2} m und ziehe das Fenster ab.`
        : "Rechteck plus halbe Grundseite mal Höhe minus Fenster ergibt die Nettofläche.",
  ],
  (s, t) => {
    const h = s.variante ? 180 : 120,
      p = weich(t * 1.7);
    return (
      panorama() +
      leiste(140, 224, 480, 180, hell) +
      flaeche(`M140 224L380 ${224 - h}L620 224Z`, hell) +
      block(140, 404 - 180 * p, 480, 180 * p, "#67b6a4") +
      (s.form === 0
        ? flaeche(`M140 224L380 ${224 - h}L620 224Z`, gelb)
        : s.form === 1
          ? block(140, 224 - h, 480, h, gelb)
          : "") +
      pfad(`M122 228L380 ${217 - h}L638 228`, rot, 15) +
      leiste(320, 270, 120, 60, fest) +
      block(328, 277, 49, 46, "#91caed") +
      block(383, 277, 49, 46, "#91caed") +
      (t > 0.63 ? pfad("M320 270L440 330M320 330L440 270", "#eb5b3e", 6) : "") +
      schild(380, 437, "8 m", 110)
    );
  },
  ["Grundfläche erfassen", "Öffnung abziehen", "Nettofläche passt", "Teilflächen prüfen"],
);

simulation(
  16,
  "Solarenergie",
  "Wohin mit dem Sonnenlicht?",
  "Sonnenlauf testen",
  (s) =>
    `Für dieses Dach ist ${s.variante ? "Warmwasser über einen Wärmeträger" : "elektrischer Strom aus Sonnenlicht"} gefragt. Wähle den passenden Kollektor oder das Modul. Der Schornstein verschattet im gezeigten Zeitraum die ${s.variante ? "rechte" : "linke"} Fläche.`,
  "Die Simulation vergleicht zwei Modellflächen. Der Schattenbereich bleibt während des Tests auf derselben Dachseite.",
  "Photovoltaik wandelt Licht in Strom um. Solarthermie nutzt Wärme. Wo bleibt die volle Einstrahlung erhalten?",
  [panel("system", "System", ["Photovoltaik", "Solarthermie"]), panel("platz", "Dachfläche", linksRechts)],
  (s) => [
    s.system === +s.variante,
    s.platz === 1 - Number(s.variante),
    s.system !== +s.variante
      ? "Die gewünschte Energieform und das gewählte System passen hier nicht zusammen."
      : s.platz !== 1 - Number(s.variante)
        ? "Der Schornstein wirft Schatten auf das gewählte Feld. Vergleiche die gegenüberliegende Fläche."
        : "Energieform und unverschattete Fläche passen zum Auftrag.",
  ],
  (s, t) => {
    const x = s.platz ? 407 : 127,
      u = s.variante ? 499 : 228;
    return (
      panorama() +
      block(67, 148, 622, 255, "url(#ziegel)", 7) +
      (s.platz < 0 || s.system < 0
        ? ""
        : leiste(x, 195, 220, 165, fest) +
          mal(s.system ? 9 : 5, (i) =>
            s.system
              ? pfad(`M${x + 22 + 22 * i} 211v130`, "#a4ced9", 13)
              : mal(4, (j) => block(x + 7 + i * 42, 202 + 38 * j, 40, 36, "#236298", 2)),
          )) +
      flaeche(`M${u - 45} 135l-70 235h189l-42 -235Z`, "#122e47ad") +
      leiste(u - 45, 89, 80, 87, "#9c5035") +
      punkt(359 + 90 * t, 52, 32, gelb) +
      mal(5, (i) =>
        pfad(`M${348 + i * 8 + 90 * t} 98L${x + 27 + i * 40} ${145 + 47 * weich(t * 2)}`, gelb, 4),
      ) +
      schild(375, 434, s.system < 0 ? "System einsetzen" : s.system ? "Wärme" : "Strom", 250)
    );
  },
  ["Sonne steigt", "Schatten beobachten", "Ziel erreicht", "Fläche und System prüfen"],
);

simulation(
  17,
  "Inspektion",
  "Die Leckspur",
  "Wasserweg verfolgen",
  (s) =>
    `Der Fleck an der Decke liegt mittig. Das Feuchteprotokoll zeigt die erste nasse Stelle ${s.variante ? "rechts" : "links"} am Rand. Markiere den ersten Prüfbereich und wähle, wie du den Befund eingrenzt.`,
  "Der Schnitt macht den seitlichen Transport im Aufbau sichtbar. Die Animation zeigt nur den vorgegebenen Modellfall.",
  "Wasser kann auf einer Schicht wandern. Ein Innenfleck allein beweist weder Eintrittsstelle noch Schadensumfang.",
  [
    panel("spur", "Prüfbereich", ["A · links", "B · Mitte", "C · rechts"]),
    panel("plan", "Nächster Schritt", [
      "Nur innen überstreichen",
      "Randdetail und Feuchteverlauf prüfen",
      "Pauschal alles austauschen",
    ]),
  ],
  (s) => [
    s.spur === (s.variante ? 2 : 0),
    s.plan === 1,
    s.spur !== (s.variante ? 2 : 0)
      ? "Der Wasserweg verläuft seitlich zum Deckenfleck. Beachte den frühesten Messpunkt."
      : s.plan !== 1
        ? "Dokumentiere die Auffälligkeiten und grenze die Ursache ein, bevor du den Reparaturumfang festlegst."
        : "Der Prüfbereich passt zum Protokoll. Bestätige die Ursache vor der Entscheidung über eine Reparatur.",
  ],
  (s, t) => {
    const x = s.variante ? 611 : 149;
    return (
      block(40, 304, 680, 146, hell) +
      leiste(40, 163, 680, 103, "#e7b963") +
      leiste(40, 267, 680, 36, "#758798") +
      pfad("M43 149H717", fest, 15) +
      mal(3, (i) => schild(149 + 231 * i, 80, "ABC"[i], 75)) +
      (s.spur >= 0 ? pfad(`M${149 + s.spur * 231} 102v35`, rot, 10) : "") +
      `<ellipse cx="380" cy="320" rx="68" ry="17" fill="#9d815e"/>` +
      (t
        ? stroemung(`M${x} 114V227L380 261V321`, 1.3 * t) +
          punkt(380, 325 + Math.max(0, t - 0.76) * 433, t > 0.76 ? 9 : 0, "#168dbb")
        : "")
    );
  },
  ["Messung abgleichen", "Wasser wandert seitlich", "Spur erkannt", "Ursache eingrenzen"],
);
