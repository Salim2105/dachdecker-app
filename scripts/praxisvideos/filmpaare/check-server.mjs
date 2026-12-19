import assert from "node:assert/strict";
import {createServer} from "node:http";
import {existsSync} from "node:fs";
import test from "node:test";
import {createHash} from "node:crypto";
import {bytebereich, vorschau} from "./lieferung.mjs";

test("Anfang, Rest, Dateiende und ungültige Bereiche", () => {
  for (const [range, expected] of [
    ["bytes=0-1",{start:0,end:1}],
    ["bytes=8-",{start:8,end:9}],
    ["bytes=-4",{start:6,end:9}],
    ["bytes=3-20",{start:3,end:9}],
    ["bytes=10-",null], ["bytes=5-3",null], ["bytes=-0",null],
    ["bytes=0-3,6-7",null], ["bytes=-",null]
  ]) assert.deepEqual(bytebereich(range,10), expected);
});

test("Vorschau bietet nur die sechs privaten Muster an", {
  skip: !existsSync(new URL("./out/katalog.json", import.meta.url)) && "Lokale Medien fehlen"
}, async (t) => {
  const server = createServer((req,res) => {
    if (!vorschau(req,res)) {res.writeHead(404);res.end();}
  });
  await new Promise(resolve => server.listen(0,"127.0.0.1",resolve));
  t.after(() => server.close());
  const get = (p, init) => fetch("http://127.0.0.1:" + server.address().port + p, init);
  const katalog = await (await get("/film/katalog.json")).json();
  assert.equal(katalog.videos.length,6);
  assert.equal(new Set(katalog.videos.map(v=>v.aufgabeId)).size,3);
  assert.equal(new Set(katalog.videos.map(v=>v.aufgabeId+"-"+v.rolle)).size,6);
  for(const film of katalog.videos){
    const res = await get(film.videopfad, {headers:{Range:"bytes=0-1"}});
    assert.equal(res.status,206);
    assert.equal(res.headers.get("content-range"),"bytes 0-1/"+film.bytes);
    assert.equal((await res.arrayBuffer()).byteLength,2);
    const wrong = await get(film.videopfad,{headers:{Range:"bytes="+film.bytes+"-"}});
    assert.equal(wrong.status,416);
    const file = await get(film.videopfad+"?download=1");
    assert.match(file.headers.get("content-disposition"),/attachment/);
    assert.match(file.headers.get("cache-control"),/private, no-store/);
    assert.equal(createHash("sha256").update(Buffer.from(await file.arrayBuffer())).digest("hex"),film.sha256);
    for(const url of [film.untertitelpfad,film.vorschaubild]){
      assert.equal((await get(url,{method:"HEAD"})).status,200);
    }
  }
  assert.equal((await get("/film/blick-b.mp4",{method:"POST"})).status,405);
  for(const url of ["/inhalte.py","/ton/blick-b.wav","/film/blick-c.mp4","/film/katalog.tmp","/out/blick-a.jpg"]) {
    assert.equal((await get(url)).status,404);
  }
});
