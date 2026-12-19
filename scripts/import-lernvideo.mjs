import { spawnSync } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import { mkdir, readFile, readdir, realpath, rename, rm, stat, statfs, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";
import { lernvideoBereich } from "../electron/lernvideo-bereich.cjs";

const [quelleArg, lernfeldId = "lf01", zielArg] = process.argv.slice(2);
const quelle = quelleArg ?? path.join(homedir(), "Documents/Dachdecker-Videos/academy-production/exports", lernfeldId);
const ziel = path.resolve(zielArg ?? path.join(homedir(), "Library/Application Support/Dachdecker Neu/Lernvideos"));
const mib = (bytes) => (bytes / (1024 ** 2)).toLocaleString("de-DE", { maximumFractionDigits: 1 });
const sortierung = new Intl.Collator("de", { numeric: true });
const videoEndung = /\.(mp4|m4v|mov|webm)$/i;

class KeineVideoDateien extends Error {}

async function findeVideoDateien(ordner, unterordner = "") {
  const dateien = [];
  for (const eintrag of await readdir(path.join(ordner, unterordner), { withFileTypes: true })) {
    if (eintrag.name.startsWith(".")) continue;
    const relativ = path.posix.join(unterordner, eintrag.name);
    if (eintrag.isDirectory()) dateien.push(...await findeVideoDateien(ordner, relativ));
    if (eintrag.isFile() && videoEndung.test(eintrag.name)) dateien.push(relativ);
  }
  return dateien;
}

function ausfuehren(befehl, args) {
  const lauf = spawnSync(befehl, args, { encoding: "utf8", maxBuffer: 8 * 1024 ** 2 });
  if (lauf.error?.code === "ENOENT") throw new Error(`${befehl} fehlt. Installiere FFmpeg einmal mit „brew install ffmpeg“ und starte den Import erneut.`);
  if (lauf.error || lauf.status !== 0) throw new Error(`${befehl} konnte die Datei nicht lesen oder schreiben. ${lauf.stderr?.trim() || lauf.error?.message || ""}`);
  return lauf.stdout;
}

async function optionaleDatei(ordner, name) {
  if (!name || name.includes("\\") || name.split("/").some(teil => !teil || teil === "." || teil === "..")) {
    throw new Error("Die Videokonfiguration darf nur Dateipfade innerhalb des Exportordners enthalten.");
  }
  const datei = path.join(ordner, name);
  try {
    if (await realpath(datei) !== datei || !(await stat(datei)).isFile()) throw new Error(`Keine reguläre Datei: ${name}`);
    return datei;
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

async function konfigurationLesen(ordner) {
  const config = await optionaleDatei(ordner, "lernvideo-kapitel.json");
  if (!config) return [];
  const { videos } = JSON.parse(await readFile(config, "utf8"));
  if (!Array.isArray(videos) || new Set(videos.map(v => v?.datei)).size !== videos.length ||
      videos.some(v => typeof v?.datei !== "string" ||
        (v.lernfeldId !== undefined && v.lernfeldId !== lernfeldId) ||
        ["titel", "beschreibung", "kapitelId", "einheitId", "untertitel"].some(key => v[key] != null && typeof v[key] !== "string")))
    throw new Error("lernvideo-kapitel.json muss eine Videos-Liste mit eindeutigen Dateinamen enthalten.");
  return videos;
}

function tags(raw) {
  return Object.fromEntries(Object.entries(raw ?? {}).map(([key, value]) => [key.toLowerCase(), value]));
}

async function importieren() {
  if (!lernvideoBereich.test(lernfeldId)) throw new Error("Unbekannter Videobereich. Verwende z. B. lf01, lf13a, mathe oder englisch.");
  const quellOrdner = await realpath(quelle).catch(error => {
    if (error.code === "ENOENT") throw new KeineVideoDateien(`Der Exportordner fehlt: ${quelle}`);
    throw error;
  });
  const konfig = await konfigurationLesen(quellOrdner);
  const namen = konfig.length ? konfig.map(v => v.datei) : (await findeVideoDateien(quellOrdner)).sort(sortierung.compare);
  if (!namen.length) {
    throw new KeineVideoDateien(`Keine MP4-, MOV-, M4V- oder WebM-Dateien gefunden, auch in den Unterordnern von ${quellOrdner}.`);
  }
  if (lernfeldId === "lf01" && namen.length !== 8) {
    console.error(`Gefundene Dateien:\n${namen.slice(0, 20).map(name => `  ${JSON.stringify(name)}`).join("\n")}`);
    throw new Error(`LF1 erwartet acht fertige Kapitelvideos. Gefunden: ${namen.length}. Wähle den Ordner mit den fertigen Exporten oder lege die Auswahl in lernvideo-kapitel.json fest.`);
  }

  const original = [];
  for (const [index, name] of namen.entries()) {
    const datei = await optionaleDatei(quellOrdner, name);
    const format = videoEndung.exec(name)?.[1].toLowerCase();
    if (!datei || !format) throw new Error(`Videodatei fehlt oder hat eine unbekannte Endung: ${name}`);
    const daten = await stat(datei);
    const info = JSON.parse(ausfuehren("ffprobe", ["-v", "error", "-show_format", "-show_streams", "-of", "json", datei]));
    const spur = info.streams?.find(s => s.codec_type === "video" && !s.disposition?.attached_pic);
    const dauer = Number(info.format?.duration);
    if (!spur || !Number.isFinite(dauer) || dauer <= 0 ||
        Math.min(spur.width, spur.height) < 1080 || Math.max(spur.width, spur.height) < 1920 || daten.size <= 0) {
      throw new Error(`${name} ist keine lesbare Full-HD-Videodatei (mindestens 1920 × 1080 bzw. 1080 × 1920).`);
    }
    const meta = tags(info.format?.tags);
    const herkunft = konfig[index] ?? {};
    const basis = path.parse(name).name;
    const id = createHash("sha256").update(JSON.stringify([name, daten.size, daten.mtimeMs])).digest("hex").slice(0, 24);
    original.push({ id, datei, name, basis, format, info, spur, dauer, daten, meta, herkunft });
  }

  const feldOrdner = path.join(ziel, lernfeldId);
  await mkdir(feldOrdner, { recursive: true, mode: 0o700 });
  const freierSpeicher = await statfs(feldOrdner, { bigint: true });
  const frei = freierSpeicher.bavail * freierSpeicher.bsize;
  const gesamt = original.reduce((summe, v) => summe + v.daten.size, 0);
  console.log(`Originale: ${mib(gesamt)} MiB · frei am Ziel: ${mib(Number(frei))} MiB. Die App spielt die Videos direkt aus dem Exportordner.`);
  if (frei < BigInt((namen.length * 3 + 16) * 1024 ** 2)) throw new Error("Zu wenig Speicherplatz für die lokale Videovorschau.");
  ausfuehren("ffmpeg", ["-version"]);
  const fassung = randomBytes(12).toString("hex");
  const medienOrdner = path.join(feldOrdner, fassung);
  const zwischenstand = path.join(feldOrdner, `.${fassung}.json`);
  await mkdir(medienOrdner, { mode: 0o700 });
  const videos = [];
  try {
    for (const v of original) {
      const praefix = `/__lernvideo/${lernfeldId}/${v.id}`;
      const untertitelDatei = path.join(medienOrdner, `${v.id}.vtt`);
      const kandidaten = v.herkunft.untertitel ? [v.herkunft.untertitel]
        : [".de.vtt", ".vtt", ".de.srt", ".srt"].map(endung =>
          path.posix.join(path.posix.dirname(v.name), v.basis + endung));
      let untertitel = null;
      for (const name of kandidaten) {
        untertitel = await optionaleDatei(quellOrdner, name);
        if (untertitel) break;
      }
      if (v.herkunft.untertitel && !untertitel) throw new Error(`Untertiteldatei fehlt: ${v.herkunft.untertitel}`);
      const untertitelSpuren = v.info.streams.filter(s => s.codec_type === "subtitle" && ["mov_text", "webvtt", "subrip"].includes(s.codec_name));
      const spur = untertitelSpuren.find(s => /^(deu|ger|de)$/i.test(tags(s.tags).language ?? ""))
        ?? untertitelSpuren.find(s => /^(und)?$/i.test(tags(s.tags).language ?? ""));
      if (untertitel || spur) {
        if (untertitel && !/\.(vtt|srt)$/i.test(untertitel)) throw new Error("Untertitel müssen als VTT oder SRT vorliegen.");
        ausfuehren("ffmpeg", ["-nostdin", "-v", "error", "-i", untertitel ?? v.datei, "-map", untertitel ? "0:s:0" : `0:${spur.index}`, "-f", "webvtt", untertitelDatei]);
      }

      // FFmpeg's built-in JPEG encoder works without the optional libwebp.
      const poster = path.join(medienOrdner, `${v.id}.jpg`);
      ausfuehren("ffmpeg", ["-nostdin", "-v", "error", "-ss", String(v.dauer * 0.18), "-i", v.datei,
        "-map", `0:${v.spur.index}`, "-vf", "scale=960:540:force_original_aspect_ratio=decrease,setsar=1",
        "-frames:v", "1", "-c:v", "mjpeg", "-q:v", "3", poster]);
      await stat(poster);
      const titel = v.herkunft.titel?.trim() || v.meta.title?.trim() || v.basis;
      videos.push({
        id: v.id, lernfeldId, kapitelId: v.herkunft.kapitelId ?? null, einheitId: v.herkunft.einheitId ?? null,
        titel, beschreibung: v.herkunft.beschreibung?.trim() || v.meta.description?.trim() || v.meta.comment?.trim() || "",
        dauer: v.dauer, bytes: v.daten.size, geaendertAm: v.daten.mtimeMs, codec: v.spur.codec_name,
        breite: v.spur.width, hoehe: v.spur.height, videopfad: `${praefix}.${v.format}`, vorschaubild: praefix + ".jpg",
        untertitelpfad: untertitel || spur ? praefix + ".vtt" : null, quellDatei: v.name,
      });
      console.log(`${videos.length}/${original.length}  ${titel}  ·  ${v.dauer.toFixed(2)} s  ·  ${mib(v.daten.size)} MiB  ·  ${v.spur.codec_name} · ${untertitel || spur ? "mit Untertiteln" : "keine Untertitel im Export"}`);
    }
    await writeFile(zwischenstand, JSON.stringify({ version: 1, lernfeldId, fassung, quellOrdner, videos }, null, 2), { mode: 0o600, flag: "wx" });
    await rename(zwischenstand, path.join(feldOrdner, "katalog.json"));
  } catch (error) {
    await rm(zwischenstand, { force: true });
    await rm(medienOrdner, { recursive: true, force: true });
    throw error;
  }
  console.log(`Lokale Videokonfiguration gespeichert: ${path.join(feldOrdner, "katalog.json")}`);
}

importieren().catch(error => {
  console.error(error.message);
  process.exitCode = error instanceof KeineVideoDateien ? 3 : 1;
});
