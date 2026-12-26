// Testet eine vom Python-Test erzeugte Kopie mit dem echten Desktop-Server.
import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { serveLernvideo, videoQuelle } from "../../electron/lernvideo-server.cjs";

async function pruefen() {
  const ordner = process.argv[2];
  const argument = "--videobibliothek=" + ordner;
  assert.equal(videoQuelle("Standard", []), "Standard");
  assert.throws(() => videoQuelle("Standard", ["--videobibliothek=relativ"]));
  const quelle = videoQuelle("Standard", [argument]);
  const server = http.createServer((req, res) =>
    serveLernvideo(quelle, "127.0.0.1:" + server.address().port, req, res));
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  try {
    const get = (name, headers = {}) => fetch(
      "http://127.0.0.1:" + server.address().port + "/__lernvideo/lf07/" + name,
      { headers: { "sec-fetch-site": "same-origin", ...headers } });
    const daten = await (await get("katalog.json")).json();
    assert.equal(daten.quellOrdner, undefined);
    const [film] = daten.videos;
    assert.equal(film.quellDatei, undefined);
    assert.equal(film.id, "7".repeat(24));
    for (const ext of ["vtt", "jpg"]) assert.equal((await get(film.id + "." + ext)).status, 200);
    const res = await get(film.id + ".mp4", { Range: "bytes=4-7" });
    assert.equal(res.status, 206);
    assert.equal(await res.text(), "ftyp");
    assert.equal(res.headers.get("cache-control"), "no-store");
    assert.equal((await get("katalog.json", { "sec-fetch-site": "cross-site" })).status, 404);
    assert.equal((await get("kopie.mp4")).status, 404);
    // Ein veränderter Nachweis im Speicher darf keine Auslieferung erlauben.
    quelle.kataloge.lf07 = "0".repeat(64);
    assert.equal((await get("katalog.json")).status, 404);
    assert.equal((await get(film.id + ".mp4")).status, 404);
    assert.ok(fs.existsSync(path.join(ordner, "academy-import.json")));
  } finally {
    server.close();
    server.closeAllConnections();
  }
}
pruefen().catch(error => { console.error(error); process.exitCode = 1; });
