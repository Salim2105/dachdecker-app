import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url);
const __dirname = fileURLToPath(new URL(".", import.meta.url));
const root = require("node:path").resolve(__dirname, "../../..");
const ts = require(root + "/node_modules/typescript"),
  fs = require("node:fs"),
  Module = require("node:module");
const orig = Module._resolveFilename;
Module._resolveFilename = function (s, ...args) {
  return orig.call(this, s.replace(/^@\//, root + "/"), ...args);
};
require.extensions[".ts"] = function (m, f) {
  m._compile(
    ts.transpileModule(fs.readFileSync(f, "utf8"), {
      compilerOptions: { module: 1, target: 9, esModuleInterop: true },
    }).outputText,
    f,
  );
};
const lib = (id) => require(root + "/lib/" + id + ".ts");
const data = {
  bild: lib("bildtraining").BILD_AUFGABEN,
  zeichnen: lib("zeichnen").alleZeichenaufgaben(),
  werk: lib("werkstattInhalte").WERKSTATT_PFADE.flatMap((p) => p.einheiten),
  projekt: lib("bauprojekte").BAUPROJEKTE,
  praxis: lib("praxis").PRAXISFAELLE,
  dach: lib("dach3dInhalte").DACH_DETAILS,
};
fs.mkdirSync("ton", { recursive: true });
fs.writeFileSync("ton/quellen.json", JSON.stringify(data));
for (const [k, v] of Object.entries(data)) console.log(k, v.length, Object.keys(v[0]).join(" "));
const { werkstattSchemaSvg } = lib("werkstattWiederholung");
const sharp = require(root + "/node_modules/sharp");
fs.mkdirSync("ton/skizzen", { recursive: true });
async function skizze(id, svg) {
  if (!svg) return;
  const [, box] = svg.match(/viewBox=["']([.\d \-]+)["']/);
  const src = svg
    .replace(
      /<svg [^>]+>/,
      '<svg xmlns="http://www.w3.org/2000/svg" width="1472" height="740" viewBox="' +
        box +
        '" font-family="Open Sans" color="#153245">',
    )
    .replace(/currentColor/g, "#16344a")
    .replace(/var\([^)]+\)/g, "#f1f8fa");
  await sharp(Buffer.from(src))
    .flatten({ background: "#eef6f7" })
    .png()
    .toFile("ton/skizzen/" + id + ".png");
}
(async () => {
  for (const [i, v] of data.werk.entries()) await skizze("werk" + i, werkstattSchemaSvg(v.pfadId, v.slug));
  for (const [i, v] of data.zeichnen.entries()) {
    await skizze("zeichnen" + i, v.loesungSvg);
    await skizze("plan" + i, v.vorgabeSvg);
  }
  for (const [i, v] of data.bild.entries()) await skizze("bild" + i, v.svg);
  for (const [i, v] of data.projekt.entries()) await skizze("projekt" + i, v.zeichnung.loesungSvg);
})();
