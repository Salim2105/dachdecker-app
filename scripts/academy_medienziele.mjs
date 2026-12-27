// Nur den installierten Projektcode laden. Keine Dateien aus Medienpaketen ausführen.
import { readFileSync } from "node:fs";
import { createRequire, registerHooks } from "node:module";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
const laden = createRequire(import.meta.url);
registerHooks({
  resolve(name, context, next) {
    if (name.startsWith("@/")) {
      const pfad = join(root, name.slice(2));
      name = pfad.endsWith(".json") ? pfad : pfad + ".ts";
    }
    return next(name, context);
  },
  load(url, context, next) {
    if (!url.endsWith(".ts")) return next(url, context);
    const quelle = readFileSync(fileURLToPath(url), "utf8");
    const { outputText } = ts.transpileModule(quelle, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
    });
    return { source: outputText, format: "commonjs", shortCircuit: true };
  },
});
const lib = name => laden("@/lib/" + name);
const { getCurriculum } = lib("curriculum");
const { sprachEinheiten } = lib("sprachWerkstatt");
const ids = liste => liste.map(e => e.id);
const kurse = {};
for (const { id } of lib("lernfelder").getLernfelder()) {
  const kurs = getCurriculum(id);
  kurse[id] = Object.fromEntries(kurs.kapitel.flatMap(k => k.einheiten.map(e => [e.id, {
    lernziel: e.lernziel, uebung: e.aktivitaet?.titel, uebungsversion: e.aktivitaet?.version,
    transfer: e.abrufFrage, kapitel: k.id, titel: e.titel, aufgaben: e.aufgabenIds, aktivitaet: Boolean(e.aktivitaet),
  }])));
}
const zeichnen = ids(lib("zeichnen").alleZeichenaufgaben());
const faecher = {
  mathe: [...ids(lib("matheGrundlagen").MATHE_EINHEITEN), ...ids(lib("matheAufbau").AUFBAU_EINHEITEN),
    ...ids(lib("pruefungsFaelle").FALL_THEMEN).map(id => "transfer:" + id)],
  englisch: ids(sprachEinheiten("englisch")), deutsch: ids(sprachEinheiten("deutsch")),
  pruefung: ["feldtraining", "muster-a"], zeichnen: ["massstab", ...zeichnen],
};
const rechner = readFileSync(join(root, "components/rechner/Rechner.tsx"), "utf8");
const paare = {
  zeichnen, dach: ids(lib("dach3dInhalte").DACH_DETAILS),
  werkstatt: ids(lib("werkstattInhalte").WERKSTATT_PFADE.flatMap(p => p.einheiten)),
  bildtraining: ids(lib("bildtraining").BILD_AUFGABEN),
  praxis: ids(lib("praxis").PRAXISFAELLE),
  projekte: ids(lib("bauprojekte").BAUPROJEKTE).flatMap(id =>
    ["auftrag", "befund", "rechnen", "massnahme", "ablauf", "erklaeren"].map(s => id + "-" + s)),
  rechner: ["uwert", ...Array.from(rechner.matchAll(/block\("([^"]+)"/g), m => m[1])],
};
process.stdout.write(JSON.stringify({ kurse, faecher, paare }));
