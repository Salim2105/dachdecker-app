import fs from "node:fs";
import { homedir } from "node:os";
import { join, dirname } from "node:path";
import { createHash, randomUUID } from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const hier = fileURLToPath(new URL(".", import.meta.url));
const nachSpielen = process.argv[2] === "--nach-spielen";
const basis = nachSpielen ? join(homedir(), "Downloads/Academy308") : hier;
const src = join(homedir(), "Downloads/dachdecker-chatgpt");
const privat = join(homedir(), "Library/Application Support/Dachdecker Neu/Lernvideos/filmpaare");
const ziel = join(homedir(), "Applications/Dachdecker Neu.app");
const sha = (data) => createHash("sha256").update(data).digest("hex");
const hash = (file) => (fs.existsSync(file) ? sha(fs.readFileSync(file)) : null);
function pruefe(ok, text) {
  if (!ok) throw new Error(text);
}
function schreibe(file, daten) {
  const temp = file + "." + randomUUID();
  fs.writeFileSync(temp, daten, { flag: "wx" });
  fs.renameSync(temp, file);
}

function installieren() {
  // Bei nachträglichem Filmimport muss die neue Spielversion vollständig erhalten bleiben.
  if (nachSpielen) {
    const expected = fs.readFileSync(join(hier, "filme.sha256"), "utf8").trim();
    pruefe(hash(join(basis, "paket.json")) === expected, "Bitte Academy308.zip in Downloads entpacken.");
    for (const q of JSON.parse(fs.readFileSync(join(hier, "quellen.json"), "utf8"))) {
      pruefe(hash(join(src, q.pfad)) === q.nachher, "Bitte zuerst das Spiele-Update abschließen.");
    }
  }
  const { quellen, videos } = JSON.parse(fs.readFileSync(join(basis, "paket.json"), "utf8"));
  pruefe(
    videos.length === 308 && new Set(videos.map((v) => v.id)).size === 308,
    "Das Paket ist unvollständig.",
  );
  pruefe(
    fs.existsSync(join(src, "scripts/install-mac-neu.sh")),
    "In Downloads fehlt der Projektordner dachdecker-chatgpt.",
  );
  const aenderungen = [];
  for (const q of quellen) {
    pruefe(
      /^(?:(?:components|lib|electron)\/[\w./-]+|package(?:-lock)?\.json)$/.test(q.name) &&
        !q.name.includes(".."),
      "Unerwarteter Dateiname.",
    );
    const alt = join(src, q.name),
      neu = join(basis, "code", q.name);
    pruefe(hash(neu) === q.nachher, "Beschädigte Datei " + q.name);
    pruefe(
      fs.realpathSync(dirname(alt)) === join(fs.realpathSync(src), dirname(q.name)),
      "Bitte zuerst das 478er-Update installieren.",
    );
    if (nachSpielen || hash(alt) === q.nachher) continue;
    pruefe(
      hash(alt) === q.vorher,
      "Abweichender App-Stand bei " +
        q.name +
        ". Deine Dateien wurden nicht überschrieben. Bitte diese Meldung zeigen.",
    );
    aenderungen.push({ ...q, alt, neu });
  }
  console.log("Prüfe 308 Filme, Untertitel und Vorschaubilder …");
  const fassung = sha(JSON.stringify(videos)).slice(0, 24);
  const ordner = join(privat, fassung);
  const dateien = [];
  const katalog = videos.map((v) => {
    pruefe(/^[a-z0-9_-]+-[ab]$/.test(v.id), "Unbekannte Film-ID " + v.id);
    const id = sha("filmpaar-v1:" + v.id).slice(0, 24);
    const pfad = "/__lernvideo/filmpaare/" + id;
    for (const ext of ["mp4", "jpg", "vtt"]) {
      const file = join(basis, "medien", v.id + "." + ext);
      pruefe(hash(file) === v.hashes[ext], "Unvollständige Datei " + v.id + "." + ext);
      dateien.push({ file, name: id + "." + ext, hash: v.hashes[ext] });
    }
    return {
      id,
      lernfeldId: "filmpaare",
      kapitelId: v.id.slice(-1),
      einheitId: v.bereich + ":" + v.aufgabeId,
      titel: v.titel,
      beschreibung: v.gruppe + " · " + (v.rolle === "vormachen" ? "Vormachen" : "Fehleranalyse"),
      dauer: v.dauer,
      quellDatei: id + ".mp4",
      videopfad: pfad + ".mp4",
      vorschaubild: pfad + ".jpg",
      untertitelpfad: pfad + ".vtt",
    };
  });
  fs.mkdirSync(privat, { recursive: true });
  if (!fs.existsSync(ordner)) {
    const { bavail, bsize } = fs.statfsSync(privat);
    pruefe(
      bavail * bsize > videos.reduce((s, v) => s + v.bytes, 0) + 2_000_000_000,
      "Bitte vor der Installation mindestens 2,5 GB freigeben.",
    );
    const tmp = fs.mkdtempSync(join(privat, ".laden-"));
    try {
      for (const d of dateien) fs.copyFileSync(d.file, join(tmp, d.name));
      for (const d of dateien) pruefe(hash(join(tmp, d.name)) === d.hash, "Kopierfehler bei " + d.name);
      fs.renameSync(tmp, ordner);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  } else {
    for (const d of dateien)
      pruefe(
        hash(join(ordner, d.name)) === d.hash,
        "Lokale Datei verändert. Bitte zeige diese Meldung. " + d.name,
      );
  }
  for (const v of katalog) {
    const stat = fs.statSync(join(ordner, v.quellDatei));
    v.bytes = stat.size;
    v.geaendertAm = stat.mtimeMs;
  }
  const zielKatalog = join(privat, "katalog.json");
  const neuKatalog = JSON.stringify({
    version: 1,
    lernfeldId: "filmpaare",
    fassung,
    quellOrdner: fs.realpathSync(ordner),
    videos: katalog,
  });
  if (fs.existsSync(zielKatalog)) {
    pruefe(
      JSON.parse(fs.readFileSync(zielKatalog, "utf8")).fassung === fassung,
      "Vorhandene andere Ausgabe der Filmpaare bleibt erhalten. Bitte diese Meldung zeigen.",
    );
  }
  if (aenderungen.length || !fs.existsSync(ziel) || !fs.existsSync(zielKatalog)) {
    const backup = fs.mkdtempSync(join(privat, ".quellen-"));
    const kopiert = [];
    try {
      for (const q of aenderungen) {
        pruefe(hash(q.alt) === q.vorher, "Zwischenzeitliche Änderung bei " + q.name);
        if (q.vorher) {
          fs.mkdirSync(dirname(join(backup, q.name)), { recursive: true });
          fs.copyFileSync(q.alt, join(backup, q.name));
        }
        schreibe(q.alt, fs.readFileSync(q.neu));
        kopiert.push(q);
      }
      console.log("Dachdecker Neu wird aktualisiert. Bitte Terminal geöffnet lassen.");
      execFileSync("bash", ["scripts/install-mac-neu.sh"], { cwd: src, stdio: "inherit" });
      pruefe(fs.existsSync(ziel), "Die Mac-App fehlt nach dem Bau.");
      schreibe(zielKatalog, neuKatalog);
    } catch (e) {
      for (const q of kopiert.reverse()) {
        if (hash(q.alt) !== q.nachher) continue;
        if (q.vorher) schreibe(q.alt, fs.readFileSync(join(backup, q.name)));
        else fs.unlinkSync(q.alt);
      }
      console.error("Installation abgebrochen. Sicherung der geänderten Quelldateien unter " + backup);
      throw e;
    }
  } else if (hash(zielKatalog) !== sha(neuKatalog)) schreibe(zielKatalog, neuKatalog);
  console.log("Fertig. 308 Lernfilme für 154 Aufgaben sind lokal verfügbar.");
  execFileSync("open", [ziel], { stdio: "inherit" });
}
try {
  installieren();
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
