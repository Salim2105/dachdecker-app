import { dezimal } from "./lernspieleLogik";
import type { PraxisVariante, SpielAntwort } from "./lernspieleTypen";

export const reihe = (anzahl: number) => Array.from({ length: anzahl }, (_, i) => i);
export const gesetzt = (maske: number, i: number) => !!(maske & (1 << i));
export const nummern = (maske: number) =>
  reihe(9)
    .filter((i) => gesetzt(maske, i))
    .map((i) => i + 1)
    .join(", ");
export const grad = (winkel: number) => (winkel * Math.PI) / 180;

export function werkteil(v: PraxisVariante, antwort: SpielAntwort) {
  const ist: Record<string, number> = {},
    soll: Record<string, number> = {};
  let hinweis = "";
  for (const f of v.felder) {
    const id = f.id.replace(/^vor[12]-/, "");
    const zahl = dezimal(antwort.werte[f.id]);
    // Ein Zwischenstand wie „-“ bleibt im Eingabefeld erhalten. Die Geometrie
    // bekommt erst beim nächsten zulässigen Wert wieder ein Arbeitsmaß.
    if (f.steuerung === "regler" && (zahl === null || zahl < f.min || zahl > f.max)) {
      hinweis ||= f.label + " · Gib einen Wert von " + f.min + " bis " + f.max + " " + f.einheit + " ein.";
    }
    ist[id] = Math.min(f.max, Math.max(f.min, zahl ?? f.start));
    soll[id] = f.zielVon;
  }
  return { ist, soll, hinweis, station: v.station, modell: v.modell };
}
export type Werkteil = ReturnType<typeof werkteil>;

// Vom First zur Traufe zählt pro Seite die erste Unterbrechung.
// Der Messstreifen ist eine Vorgabe des Plans, keine allgemeine Mindestdeckung.
export function kaminprobe({ ist: w, soll }: Werkteil) {
  const seite = (offset: number) => [4, 2, 0].map((i) => i + offset).find((i) => !gesetzt(w.nocken, i));
  return {
    links: seite(0),
    rechts: seite(1),
    stau: w.ruecken === 0,
    zuKurz: w.schuerze < soll.schuerze,
    ende: 0.88 + w.schuerze * 0.022,
  };
}

export function reetprobe({ ist: w, soll }: Werkteil) {
  return {
    ungeeignet: w.bunde & ~soll.bunde,
    aussortiert: soll.bunde & ~w.bunde,
    fehlt: 63 & ~w.reet,
    lose: [0, 1, 2].filter((i) => !gesetzt(w.bindung, i) && w.reet & (9 << i)),
    dicke: (w.reetdicke ?? 15) * 0.024,
  };
}

// Geometrische Stauprobe mit vorgegebenem Pegelverlauf. Der Auslauf begrenzt
// den Wasserstand im Versuch. Leckverluste werden separat angezeigt.
export function stauprobe({ ist: w, soll }: Werkteil, t = 1) {
  const anstau = 22 * Math.max(0, Math.min(1, t));
  const auslauf = w.notfrei === 1 && anstau + 1e-8 >= w.nothoehe;
  const pegel = auslauf ? w.nothoehe : anstau;
  return {
    auslauf,
    pegel,
    ueberstaut: pegel * 10 + 1e-8 >= w.aufkantung,
    versatz: w.ablauf - soll.ablauf,
    offen: 360 - w.manschette,
  };
}

export function fensterprobe({ ist: w }: Werkteil) {
  return {
    richtung: w.bankwinkel > 0 ? "außen" : w.bankwinkel === 0 ? "stehend" : "Wand",
    abstand: w.tropf ?? 0,
    offen: 3 & ~w.endstuecke,
  };
}

export function modulprobe({ ist: w, soll }: Werkteil) {
  const differenz = Math.abs(w.modul - soll.modul);
  return {
    fehlt: soll.haken & ~w.haken,
    falsch: w.haken & ~soll.haken,
    differenz,
    einfall: Math.cos(grad(differenz)),
    kontakt: w.schiene === 0,
  };
}

export function wartungsprobe({ ist: w, soll }: Werkteil) {
  const defekt = soll.schaden & ~w.ersetzt;
  const bahn = (i: number) => [i, i + 3, i + 6].find((n) => gesetzt(defekt, n));
  const sperre = (i: number) => [0, 1, 2].find((n) => n >= i && gesetzt(w.wartung, n));
  return { defekt, unnoetig: w.ersetzt & ~soll.schaden, bahn, sperre };
}

export function prueftext(teil: Werkteil, test: boolean) {
  if (teil.hinweis) return teil.hinweis;
  const { modell, station: s, ist: w } = teil;
  switch (modell) {
    case "lf13a": {
      const k = kaminprobe(teil);
      const weg = (i?: number) =>
        i !== undefined
          ? "Nocke " + (i + 1) + " fehlt"
          : k.zuKurz
            ? "Schürze zu kurz"
            : "bis auf die Deckung frei";
      if (s === 0) return "Überdeckung " + w.schuerze + " % · Die gelbe Linie zeigt die Schablone.";
      if (s === 1)
        return w.nocken === 63 ? "Alle sechs Nocken eingesetzt." : "Nocken fehlen · " + nummern(63 & ~w.nocken);
      if (!test) return "Schürze " + w.schuerze + " % · Gefälle " + w.ruecken + " % · Regenprobe starten.";
      return k.stau
        ? "Rückstau hinter dem Schornstein. Prüfe das Gefälle."
        : "Links · " + weg(k.links) + " · Rechts · " + weg(k.rechts);
    }
    case "lf13b": {
      const r = reetprobe(teil);
      if (s === 0) return "Für die Deckung ausgewählt · " + (nummern(w.bunde) || "noch kein Bund");
      if (s === 1)
        return (
          "Deckdicke " +
          w.reetdicke +
          " cm · " +
          (r.fehlt ? "Offene Felder " + nummern(r.fehlt) : "Fläche geschlossen")
        );
      return [
        r.ungeeignet || r.aussortiert ? "Sortierung in Auftrag 1 prüfen" : "Sortierung passt",
        r.fehlt ? "Offene Felder " + nummern(r.fehlt) : "Decklage geschlossen",
        r.lose.length
          ? "Lose Bahnen " + r.lose.map((i) => i + 1).join(", ")
          : w.reet
            ? "Keine lose Bahn"
            : "Noch keine Bahn eingelegt",
        "Abweichung " + Math.abs(w.halme) + "°",
      ].join(" · ");
    }
    case "lf14": {
      const d = stauprobe(teil);
      if (s === 0)
        return !test
          ? "Einlauf bei x = " + w.ablauf + " m"
          : d.versatz
            ? "Wasser bleibt am Tiefpunkt stehen."
            : "Der Tiefpunkt ist getroffen.";
      const ring = d.offen ? d.offen + "° offen" : "Manschette geschlossen";
      if (s === 1) return ring + " · Aufkantung " + w.aufkantung + " mm";
      return [
        d.versatz ? "Einlauf neben dem Tiefpunkt" : "Einlauf am Tiefpunkt",
        ring,
        !test
          ? "Hauptablauf für die Probe gesperrt"
          : (d.auslauf ? "Notüberlauf führt Wasser ab" : "Notüberlauf blockiert") +
            " · Endpegel " +
            d.pegel +
            " cm" +
            (d.ueberstaut ? " · Aufkantung erreicht" : " · Unter der Aufkantung"),
      ].join(" · ");
    }
    case "lf15": {
      const f = fensterprobe(teil);
      return [
        w.bankwinkel === 0 ? "Wasser steht" : w.bankwinkel < 0 ? "Rücklauf zur Wand" : "Gefälle nach außen",
        s > 0
          ? f.offen === 3
            ? "Beide Enden offen"
            : f.offen
              ? "Offen " + (f.offen === 1 ? "links" : "rechts")
              : "Beide Endstücke eingesetzt"
          : "",
        s === 2 ? (f.abstand ? "Überstand " + f.abstand + " mm" : "Tropfkante an der Wand") : "",
      ]
        .filter(Boolean)
        .join(" · ");
    }
    case "lf16": {
      const m = modulprobe(teil);
      if (s === 0) return "Haken gesetzt · " + (nummern(w.haken) || "noch keiner");
      return [
        m.fehlt ? "Auflager fehlen " + nummern(m.fehlt) : "Alle Auflager vorhanden",
        m.falsch ? "Außerhalb des Tragplans " + nummern(m.falsch) : "",
        m.kontakt ? "Kontakt mit der Deckung" : w.schiene + " mm frei",
        s === 2
          ? "Winkelabweichung " +
            m.differenz +
            "° · Geometrischer Faktor " +
            m.einfall.toFixed(2).replace(".", ",")
          : "",
      ]
        .filter(Boolean)
        .join(" · ");
    }
    case "lf17": {
      if (s === 0) return "Befund · " + (nummern(w.schaden) || "noch kein Feld markiert");
      if (s === 1)
        return (
          "Markiert · " + (nummern(w.schaden) || "nichts") + " · Ersetzt · " + (nummern(w.ersetzt) || "nichts")
        );
      const d = wartungsprobe(teil);
      return [
        d.defekt ? "Schadstellen offen " + nummern(d.defekt) : "Deckung geschlossen",
        d.unnoetig ? "Unnötig ersetzt " + nummern(d.unnoetig) : "",
        w.wartung ? "Laub in Abschnitt " + nummern(w.wartung) : "Rinne frei",
      ]
        .filter(Boolean)
        .join(" · ");
    }
  }
}

export function probeName(v: PraxisVariante) {
  if (v.modell === "lf14") return v.station === 2 ? "Stauprobe starten" : "Wasserprobe starten";
  if (v.modell === "lf16") return v.station === 2 ? "Lichteinfall prüfen" : "Auflager prüfen";
  if (v.modell === "lf13b") return v.station === 2 ? "Bindung prüfen" : "Lage prüfen";
  if (v.modell === "lf17" && v.station < 2) return "Deckung prüfen";
  return "Regenprobe starten";
}

const legenden = {
  lf13a: [
    "Die Striche neben dem Blech bilden den Maßstab. Die beiden gelben Marken gehören zur Schablone.",
    "Die ungeraden Nummern liegen links. Die untersten Nocken schließen an die Schürze an.",
    "Blau zeigt den Wasserweg. Ein roter Ring markiert die erste Unterbrechung auf dieser Seite.",
  ],
  lf13b: [
    "Gewählte Bunde heben sich vom Tisch. Drehe die Ansicht, um auch ihre oberen Enden zu sehen.",
    "Die obere Kante an der gelben Messlatte folgt der Dicke aller eingesetzten Abschnitte.",
    "Die gelbe Linie zeigt die Fallrichtung. Dunkle Bänder halten die gebundenen Bahnen.",
  ],
  lf14: [
    "Die Mitte der Skala ist der Nullpunkt. Negative Werte liegen links, positive rechts.",
    "Grün zeigt den geschlossenen Umfang. Die gelbe Oberkante bewegt sich mit der Aufkantung.",
    "Die rote Sperre verschließt den Notüberlauf. Die gelbe Schwelle gibt die Höhe seines Einlaufs an.",
  ],
  lf15: [
    "Die Hinterkante liegt am Fenster. Am vorderen Griff veränderst du die Neigung.",
    "Die seitlichen Aufkantungen sind grün. Beobachte die äußeren Tropfen an beiden Seiten.",
    "Von der Seite siehst du den Abstand zwischen der Tropfkante und dem Putz.",
  ],
  lf16: [
    "An den Öffnungen der Deckung kannst du den Verlauf der Traghölzer erkennen.",
    "Die beiden Schienen liegen quer zu den Traghölzern. Rot zeigt Kontakt mit der Deckung.",
    "Die blaue Linie steht senkrecht auf dem Modul. Die gelbe Kugel zeigt die Richtung zur Sonne.",
  ],
  lf17: [
    "An der dunklen Bruchlinie erkennst du einen Riss. Bei einem fehlenden Ziegel liegt der Untergrund frei.",
    "Gelb markiert deinen Befund. Ein heller Streifen unten am Ziegel zeigt den Austausch.",
    "Grüne Nummern stehen für Abschnitte mit Laub. Der Abfluss liegt ganz rechts.",
  ],
};

export function legende(v: PraxisVariante) {
  return legenden[v.modell as keyof typeof legenden]?.[v.station];
}
