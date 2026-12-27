import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import ts from "typescript";

// Compile the local content modules with the existing TypeScript compiler
// so the build checker does not depend on Node's native .ts module loader.
async function lernmodul(datei) {
  const source = await readFile(new URL("../lib/" + datei, import.meta.url), "utf8");
  let { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } });
  for (const name of ["lf05Holz","lf07Anriss","lf07Montage","lf09Schiefer","lf07Missionen","lernspieleWerkstattInhalte","lernspielePraxisInhalte","lernspieleTypen"]) {
    if(!outputText.includes("@/lib/"+name))continue;
    const input=await readFile(new URL("../lib/"+name+".ts",import.meta.url),"utf8");
    const code=ts.transpileModule(input,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
    outputText=outputText.replaceAll("@/lib/"+name,"data:text/javascript;base64,"+Buffer.from(code).toString("base64"));
  }
  return import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));
}
const [{ SPIELKATALOG: LERNSPIELE }, { bewerteSpielAntwort, spielAntwortVollstaendig, spielMusterAntwort, validSpielDefinition }] = await Promise.all([
  lernmodul("lernspieleInhalte.ts"), lernmodul("lernspieleLogik.ts"),
]);

const wurzel = new URL("../", import.meta.url);
const manifest = JSON.parse(await readFile(new URL("public/lernspiele/v1/covers-manifest.json", wurzel), "utf8"));
assert.equal(LERNSPIELE.length, 23);
assert.equal(new Set(LERNSPIELE.map(s => s.id)).size, 23);
let varianten = 0, bytes = 0;
for (const spiel of LERNSPIELE) {
  assert(validSpielDefinition(spiel), "Ungültiges Lernspiel: " + spiel.id);
  assert.equal(spiel.auftraege.length, spiel.id === "lf07-regen" ? 8 : 3);
  for (const auftrag of spiel.auftraege) {
    assert.equal(auftrag.varianten.length, spiel.id === "lf07-regen" ? 3 : 2);
    for (const variante of auftrag.varianten) {
      const antwort = spielMusterAntwort(variante);
      assert(spielAntwortVollstaendig(variante, antwort), "Unvollständige Musterantwort: " + variante.id);
      assert(bewerteSpielAntwort(variante, antwort).richtig, "Falsche Musterantwort: " + variante.id);
      varianten++;
    }
  }
  if (spiel.art === "werkbank" || spiel.art === "praxis") {
    const cover = await readFile(new URL(spiel.art==="praxis"?"public/lernspiele/v4/"+spiel.lfId+".webp":"public/lernspiele/v2/"+spiel.lfId+".svg",wurzel));
    assert(cover.length < 250*1024);
    if(spiel.art==="praxis")assert(cover.toString("ascii",0,4)==="RIFF"&&cover.toString("ascii",8,12)==="WEBP");
    else assert(cover.toString().includes("<svg"));
    bytes+=cover.length;
    continue;
  }
  const cover = manifest.covers.find(c => c.id === spiel.art);
  assert(cover && cover.src === "/lernspiele/v1/" + spiel.art + ".webp");
  assert(cover.width === 960 && cover.height === 640);
  const datei = await readFile(new URL("public" + cover.src, wurzel));
  assert(datei.length === cover.bytes && datei.length <= 250 * 1024, "Cover-Größenlimit: " + spiel.art);
  assert.equal(createHash("sha256").update(datei).digest("hex"), cover.sha256, "Cover-Prüfsumme: " + spiel.art);
  assert.equal(datei.toString("ascii", 0, 4), "RIFF");
  assert.equal(datei.toString("ascii", 8, 12), "WEBP");
  bytes += datei.length;
}
const figur = await readFile(new URL("public/lernspiele/v1/azubi.png", wurzel));
assert(figur.length < 2 * 1024 * 1024, "Die Begleitfigur überschreitet das Grundpaket-Budget.");
assert.equal(figur.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
console.log("Lernspiele geprüft: 23 Spiele in 18 Lernfeldern, 74 Aufträge, " + varianten + " lösbare Varianten; eigene Modellansichten, fünf LF1-Cover und Begleitfigur (" + ((bytes + figur.length) / 1024 / 1024).toFixed(2) + " MiB).");
