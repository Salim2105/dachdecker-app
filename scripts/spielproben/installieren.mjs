import fs from "node:fs";
import { homedir } from "node:os";
import { join, dirname, relative, isAbsolute } from "node:path";
import { createHash, randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const root = fileURLToPath(new URL(".", import.meta.url));
const app = join(homedir(), "Downloads/dachdecker-chatgpt");
const ziel = join(homedir(), "Applications/Dachdecker Neu.app");
const hash = (f) => (fs.existsSync(f) ? createHash("sha256").update(fs.readFileSync(f)).digest("hex") : null);
function kopiere(quelle, datei) {
  const temp = datei + ".tmp-" + randomUUID();
  fs.copyFileSync(quelle, temp, fs.constants.COPYFILE_EXCL);
  fs.renameSync(temp, datei);
}
function installieren() {
  if (!fs.existsSync(join(app, "scripts/install-mac-neu.sh")))
    throw Error("In Downloads fehlt der Ordner dachdecker-chatgpt mit dem Mac-Installer.");
  const art = JSON.parse(fs.readFileSync(join(root, "quellen.json"), "utf8"));
  const plan = [];
  const real = fs.realpathSync(app);
  for (const { pfad, vorher, nachher } of art) {
    if (
      isAbsolute(pfad) ||
      pfad.includes("..") ||
      !pfad.match(/^(components|lib|scripts|public|electron)\/|^package(-lock)?\.json$/)
    )
      throw Error("Ungültiger Paketpfad");
    const dest = join(real, pfad),
      quelle = join(root, "code", pfad);
    if (hash(quelle) !== nachher) throw Error("Datei unvollständig " + pfad);
    let vorhanden = dest;
    while (!fs.existsSync(vorhanden)) vorhanden = dirname(vorhanden);
    if (fs.realpathSync(vorhanden) !== vorhanden || relative(real, dest) !== pfad)
      throw Error("Abweichende Ordnerstruktur " + pfad);
    const alt = hash(dest);
    if (alt === nachher) continue;
    if (!vorher.includes(alt))
      throw Error("Deine Datei weicht ab. Nichts überschrieben. Bitte diese Meldung zeigen. " + pfad);
    plan.push({ pfad, alt, dest, quelle, nachher });
  }
  const backup = join(homedir(), "Library/Application Support/Dachdecker Neu/Updates");
  fs.mkdirSync(backup, { recursive: true });
  const sicherung = fs.mkdtempSync(join(backup, "vor-spielen-"));
  const fertig = [];
  try {
    for (const item of plan) {
      const { pfad, alt, dest, quelle } = item;
      if (alt) {
        fs.mkdirSync(dirname(join(sicherung, pfad)), { recursive: true });
        fs.copyFileSync(dest, join(sicherung, pfad));
      }
      fs.mkdirSync(dirname(dest), { recursive: true });
      if (hash(dest) !== alt) throw Error("Datei wurde während des Updates verändert. " + pfad);
      kopiere(quelle, dest);
      fertig.push(item);
    }
    console.log("Die Spiele werden in Dachdecker Neu eingebaut. Bitte warte auf die Fertigmeldung.");
    execFileSync("bash", ["scripts/install-mac-neu.sh"], { stdio: "inherit", cwd: app });
    if (!fs.existsSync(ziel)) throw Error("Die erstellte Mac-App fehlt.");
  } catch (e) {
    for (const { dest, alt, pfad, nachher } of fertig.reverse()) {
      if (hash(dest) !== nachher) continue;
      if (alt) kopiere(join(sicherung, pfad), dest);
      else fs.unlinkSync(dest);
    }
    console.log("Update abgebrochen. Die Quellensicherung liegt in " + sicherung);
    throw e;
  }
  console.log("Fertig. Öffne ein Lernfeld und wähle Lernspiele.");
  execFileSync("open", [ziel], { stdio: "inherit" });
}
try {
  installieren();
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
