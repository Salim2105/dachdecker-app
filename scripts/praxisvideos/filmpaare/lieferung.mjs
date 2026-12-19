import {createReadStream, statSync} from "node:fs";
import {join, resolve} from "node:path";
import {fileURLToPath} from "node:url";
import {createServer} from "node:http";

const hier = fileURLToPath(new URL(".", import.meta.url));
const seiten = new Map([
  ["/", ["muster.html", "text/html; charset=utf-8"]],
  ["/filme.css", ["filme.css", "text/css; charset=utf-8"]],
  ["/filme.js", ["filme.js", "text/javascript; charset=utf-8"]],
  ["/film/katalog.json", ["out/katalog.json", "application/json"]],
  ["/film/befund.jpg", ["out/befund.jpg", "image/jpeg"]],
]);
const medien = {mp4: "video/mp4", jpg: "image/jpeg", "de.vtt": "text/vtt; charset=utf-8"};

export function bytebereich(range, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  if (!match || (!match[1] && !match[2])) return null;
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  return start > end ? null : {start, end};
}

// Einzig diese Dateien ausliefern. Rohmaterial, Texte und private Dateien bleiben gesperrt.
export function vorschau(req, res) {
  const [route, query] = req.url.split("?", 2);
  const params = new URLSearchParams(query);
  const match = /^\/film\/((?:blick|zirkel|regen)-[ab])\.(mp4|jpg|de\.vtt)$/.exec(route);
  const quelle = match ? ["out/" + match[1] + "." + match[2], medien[match[2]]] : seiten.get(route);
  if (!quelle) return false;
  function fehler(code) {
    res.writeHead(code);
    res.end();
    return true;
  }
  if (!["GET", "HEAD"].includes(req.method)) return fehler(405);
  if (req.headers["sec-fetch-site"] === "cross-site" && route !== "/" && req.headers["sec-fetch-mode"] !== "navigate") return fehler(403);
  const [name, typ] = quelle;
  const datei = join(hier, name);
  const stat = statSync(datei, {throwIfNoEntry:false});
  if (!stat?.isFile()) return fehler(404);
  const size = stat.size;
  res.setHeader("Content-Type", typ);
  res.setHeader("Cache-Control", "private, no-store, no-transform");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Content-Security-Policy", "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; media-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'");
  res.setHeader("Accept-Ranges", "bytes");
  if (match && params.get("download") === "1") {
    res.setHeader("Content-Disposition", 'attachment; filename="Academy-' + match[1] + "." + match[2] + '"');
  }
  const range = req.headers.range;
  const teil = range ? bytebereich(range, size) : {start:0, end:size-1};
  if (!teil) {
    res.setHeader("Content-Range", "bytes */" + size);
    return fehler(416);
  }
  if (range) res.setHeader("Content-Range", "bytes " + teil.start + "-" + teil.end + "/" + size);
  res.writeHead(range ? 206 : 200, {"Content-Length": teil.end - teil.start + 1});
  if (req.method === "HEAD") res.end();
  else {
    const stream = createReadStream(datei, teil);
    stream.on("error", () => res.destroy());
    res.on("close", () => stream.destroy());
    stream.pipe(res);
  }
  return true;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  createServer((req, res) => {
    if (!vorschau(req, res)) {
      res.writeHead(404);
      res.end();
    }
  }).listen(Number(process.env.PORT || 3044), "127.0.0.1");
}
