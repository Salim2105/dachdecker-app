// @vitest-environment node
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { getLernfelder } from "@/lib/lernfelder";
import { getAufgaben, getLektionen } from "@/lib/content";
import { filmLernweg } from "@/lib/filmLernweg";
import { getCurriculum } from "@/lib/curriculum";
import { getBegriff } from "@/lib/glossar";
import { EXAM_METADATA } from "@/lib/examMetadata";
import { auftragsziel } from "@/lib/lernspieleNachweise";
import { SPIELKATALOG } from "@/lib/lernspieleInhalte";
import { spielpfadZiel } from "@/lib/spielpfad";
import { themenAngeboteFuer, type ThemenAngebot } from "@/lib/themenVerknuepfungen";

const formate = {
  zuordnen: "Begriffe zuordnen und am Beispiel erläutern",
  reihenfolge: "Ablauf ordnen und den nächsten Schritt begründen",
  skizzenfehler: "Skizze untersuchen und Fehler erklären",
  baustellenfall: "Im Baustellenfall entscheiden und begründen",
};
function csv(wert: string | number) {
  const feld = String(wert).replace(/^([\s]*[=+@-])/, "'$1");
  return '"' + feld.replaceAll('"', '""') + '"';
}

it("prüft die Lernwege und erzeugt auf Wunsch die Abdeckungsmatrix", () => {
  const felder = getLernfelder();
  const aufgaben = new Map(felder.flatMap(f => getAufgaben(f.id)).map(a => [a.id, a]));
  const lektionen = new Set(felder.flatMap(f => getLektionen(f.id)).map(l => l.id));
  const einheiten = new Set<string>();
  const pruefung = Object.entries(EXAM_METADATA);
  const links: Record<string, string[]> = {};
  const zeilen = felder.flatMap(f => getCurriculum(f.id)!.kapitel.flatMap(k => k.einheiten.map(e => {
    expect(einheiten.has(e.id), e.id).toBe(false);
    einheiten.add(e.id);
    expect(e.lernziel.trim() && e.textschritte.some(t => t.trim()), e.id).toBe(true);
    expect(e.lektionIds.length && e.lektionIds.every(id => lektionen.has(id)), e.id).toBe(true);
    expect(e.aufgabenIds.length && e.aufgabenIds.every(id => aufgaben.has(id)), e.id).toBe(true);
    const begriffe = e.begriffe.map(id => {
      const b = getBegriff(id);
      expect(b, e.id + " / " + id).toBeDefined();
      return b!.begriff;
    });
    const angebote = themenAngeboteFuer(e);
    const liste = (art: ThemenAngebot["art"]) => angebote.filter(a => a.art === art)
      .map(a => a.titel + " (" + a.href + ")").join(" | ");
    const spiele = SPIELKATALOG.filter(s => s.einheitIds.includes(e.id));
    const ziel = spielpfadZiel(e.id, f.id);
    expect(Boolean(ziel), e.id).toBe(f.id.startsWith("lf"));
    expect(!!e.aktivitaet, e.id).toBe(true);
    const passend = pruefung.filter(([, m]) => m.lernzielIds.includes(e.id));
    expect(passend.length, e.id).toBeGreaterThan(0);
    const nah = passend.filter(([, m]) => m.level === "pruefungsnah").map(([id]) => id);
    const zeichnen = e.aufgabenIds.filter(id => aufgaben.get(id)?.typ === "draw");
    const film = liste("Film"), modell = liste("3D-Modell"), praxis = liste("Handwerk");
    const aktiv = e.aktivitaet!;
    const weg = filmLernweg(f.id,e)!;
    const rechnen = e.aufgabenIds.filter(id=>aufgaben.get(id)?.typ==="calc");
    expect(weg.aktivitaet.id, e.id).toBe(aktiv.id);
    expect(weg.beobachtung && weg.transfer.trim(), e.id).toBeTruthy();
    for (const id of [rechnen[0],zeichnen[0]].filter(Boolean)) {
      expect(weg.links.some(l=>l.href===`/lernen/${f.id}?schritt=kontrollfragen&aufgabe=${id}#${e.id}`),e.id).toBe(true);
    }
    for (const link of weg.links) {
      expect(angebote.some(a=>a.href===link.href) ||
        e.aufgabenIds.some(id=>link.href.endsWith("aufgabe="+id+"#"+e.id)),e.id).toBe(true);
    }
    links[e.id] = [...angebote.map(a => a.art + "/" + a.id), ...spiele.map(s => s.id), ...zeichnen].sort();
    return {
      Lernfeld: f.id, Kapitel: k.id, Einheit: e.id, Titel: e.titel, Lernziel: e.lernziel,
      Lektionen: e.lektionIds.join(", "), "Erklärung in Schritten": e.textschritte.length,
      Aufgaben: e.aufgabenIds.join(", "), Fachbegriffe: begriffe.join(" | "),
      Zeichenaufgaben: zeichnen.join(", "), Illustration: e.illustration?.beschriftung ?? "",
      Aktivitätsskizze: "svg" in aktiv && aktiv.svg ? "ja" : "",
      Praxisfilme: film, "3D-Dachdetails": modell, Handwerk: praxis,
      "Aufträge mit eigenem Lernnachweis": spiele.flatMap(spiel => spiel.auftraege
        .filter((_, i) => auftragsziel(spiel,i) === e.id)
        .map(a => a.titel)).join(" | "),
      Lernspiele: spiele.map(s => s.titel + " (/lernen/" + s.lfId + "/spiele#" + s.id + ")").join(" | "),
      Kurs: "/lernen/" + f.id + "#" + e.id, Spielpfad: ziel ?? "", Anwendung: aktiv.titel, Lernvorschlag: formate[aktiv.typ],
      Prüfungsnah: nah.join(", "), "Aufgaben nach Lernziel": passend.map(([id,m]) => id + " (" + m.level + ")").join(" | "),
      "Ohne direkten Verweis": [!film && "Praxisfilm", !modell && "Dachdetail", !begriffe.length && "Glossar",
        !nah.length && "prüfungsnahe Aufgabe", !spiele.length && "Lernspiel", !praxis && "Handwerksanleitung", !zeichnen.length && "Zeichenaufgabe"].filter(Boolean).join(", "),
      "Praktische Vertiefung": praxis || spiele.length ? "Eignung am Werkstück prüfen" :
        "Kein direkter Werkstatt- oder Spielauftrag neben der Kursaktivität. Praxisbezug prüfen.",
      "Private Filme": "Mac-Abgleich dev.19 bestätigt · ID " + e.id,
      "Beim Sehen": weg.beobachtung, Filmübung: aktiv.id, Übungsauftrag: aktiv.auftrag,
      Rechenaufgaben: rechnen.join(", "), "Aus dem Player": weg.links.map(l=>l.titel+" ("+l.href+")").join(" | "),
      Transfer: weg.transfer, "Fachliche Freigabe": "Offen · Originalszene mit Lernziel und Übung vergleichen",
    };
  })));
  expect(einheiten.size).toBe(402);
  for (const [id, m] of pruefung) {
    expect(aufgaben.has(id) && m.lernzielIds.every(ziel => einheiten.has(ziel)), id).toBe(true);
  }
  for (const s of SPIELKATALOG) for (const id of s.einheitIds) expect(einheiten.has(id), id).toBe(true);
  // Bei geänderten Medien oder Spielen erst die betroffenen Einheiten redaktionell nachprüfen.
  expect(Object.entries(links).filter(([, z]) => z.length).map(([id,z]) => [id, ...z].join(" "))).toMatchSnapshot();
  const ordner = process.env.ACADEMY_MATRIX;
  if (ordner) {
    mkdirSync(ordner);
    const ausgabe = [Object.keys(zeilen[0]), ...zeilen.map(z => Object.values(z))];
    writeFileSync(join(ordner, "Abdeckung.csv"), "\uFEFF" + ausgabe.map(r => r.map(csv).join(";")).join("\r\n") + "\r\n", {flag:"wx"});
    writeFileSync(join(ordner, "Abdeckung.json"), JSON.stringify(zeilen, null, 2) + "\n", {flag:"wx"});
  }
}, 30000);
