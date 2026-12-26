const { createHash } = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { serveStaticFile } = require("./static-server");

const { lernvideoBereich } = require("./lernvideo-bereich.cjs");

const privat = {
  "Cache-Control": "no-store",
  "Cross-Origin-Resource-Policy": "same-origin",
  "X-Content-Type-Options": "nosniff",
};

function dateiImOrdner(ordner, name) {
  if (typeof ordner !== "string" || !path.isAbsolute(ordner) || typeof name !== "string" ||
      !name || name.includes("\\") || name.split("/").some(teil => !teil || teil === "." || teil === "..")) return null;
  const file = path.join(ordner, name);
  try {
    if (fs.realpathSync(file) !== file) return null;
    const stat = fs.statSync(file);
    return stat.isFile() ? { file, stat } : null;
  } catch {
    return null;
  }
}

// Für einen einzelnen Start kann die neue Mac-App eine separat geprüfte
// Bibliothek verwenden. Die Standardablage und das Profil werden nicht verschoben.
function videoQuelle(standard, argumente) {
  const option = "--videobibliothek=";
  const angabe = argumente.find(a => a.startsWith(option));
  if (!angabe) return standard;
  const pfad = angabe.slice(option.length);
  const fehler = new Error("Die Videokopie ist unvollständig oder wurde verschoben. Prüfe den Importordner.");
  if (!path.isAbsolute(pfad)) throw fehler;
  const root = fs.realpathSync(pfad);
  const beleg = dateiImOrdner(root, "academy-import.json");
  if (!beleg || beleg.stat.size > 65536) throw fehler;
  const { version, kataloge } = JSON.parse(fs.readFileSync(beleg.file, "utf8"));
  if (version !== 1 || !kataloge || !Object.keys(kataloge).length) throw fehler;
  for (const lf of Object.keys(kataloge)) {
    if (!lernvideoBereich.test(lf) || !leseKatalog(root, lf, kataloge)) throw fehler;
  }
  return { root, kataloge };
}

function leseKatalog(root, lf, nachweis) {
  if (nachweis && !Object.hasOwn(nachweis, lf)) return null;
  const ordner = path.join(root, lf);
  const datei = dateiImOrdner(ordner, "katalog.json");
  if (!datei || datei.stat.size > 16 * 1024 * 1024) return null;
  const bytes = fs.readFileSync(datei.file);
  if (nachweis && createHash("sha256").update(bytes).digest("hex") !== nachweis[lf]) return null;
  const k = JSON.parse(bytes.toString("utf8"));
  if (k.version !== 1 || k.lernfeldId !== lf || !Array.isArray(k.videos) ||
      k.videos.some(v => !v || typeof v !== "object") || !/^[a-f0-9]{24}$/.test(k.fassung)) return null;
  if (nachweis && ![ordner, path.join(ordner, k.fassung)].includes(k.quellOrdner)) return null;
  return k;
}

function serveLernvideo(quelleVideo, host, req, res) {
  const { root, kataloge } = typeof quelleVideo === "string" ? { root: quelleVideo } : quelleVideo;
  const fehlt = () => res.writeHead(404, privat).end();
  if (req.headers.host !== host || req.headers["sec-fetch-site"] !== "same-origin" ||
      !["GET", "HEAD"].includes(req.method)) return fehlt();

  const route = /^\/__lernvideo\/([a-z0-9]+)\/(katalog\.json|([a-f0-9]{24})\.(mp4|m4v|mov|webm|jpg|webp|vtt))$/.exec(req.url);
  if (!route || !lernvideoBereich.test(route[1])) return fehlt();
  const [, lernfeldId, name, id, endung] = route;
  const paket = path.join(root, lernfeldId);
  let katalog;
  try {
    katalog = leseKatalog(root, lernfeldId, kataloge);
    if (!katalog) return fehlt();
  } catch {
    return fehlt();
  }

  if (name === "katalog.json") {
    const videos = katalog.videos.map(v => ({
      id: v.id, lernfeldId: v.lernfeldId, kapitelId: v.kapitelId, einheitId: v.einheitId,
      titel: v.titel, beschreibung: v.beschreibung, dauer: v.dauer,
      videopfad: v.videopfad, vorschaubild: v.vorschaubild, untertitelpfad: v.untertitelpfad,
    }));
    const json = JSON.stringify({ version: 1, lernfeldId, videos });
    res.writeHead(200, { ...privat, "Content-Type": "application/json; charset=utf-8" });
    return res.end(req.method === "HEAD" ? undefined : json);
  }

  const eintrag = katalog.videos.find(video => video.id === id);
  if (!eintrag) return fehlt();
  const istBild = endung === "jpg" || endung === "webp";
  const istVideo = !istBild && endung !== "vtt";
  const erwarteterPfad = istVideo ? eintrag.videopfad : istBild ? eintrag.vorschaubild : eintrag.untertitelpfad;
  if (erwarteterPfad !== req.url) return fehlt();
  const quelle = istVideo
    ? dateiImOrdner(katalog.quellOrdner, eintrag.quellDatei)
    : dateiImOrdner(path.join(paket, katalog.fassung), name);
  if (!quelle || (istVideo && (path.extname(quelle.file).toLowerCase() !== "." + endung ||
      quelle.stat.size !== eintrag.bytes || quelle.stat.mtimeMs !== eintrag.geaendertAm))) return fehlt();
  serveStaticFile(req, res, quelle, 200, privat);
}

module.exports = { serveLernvideo, videoQuelle };
