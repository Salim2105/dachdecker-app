import { JSDOM } from "jsdom";
import test from "node:test";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const datei = (name) => readFileSync(new URL("../../public/spielwerkstatt/" + name, import.meta.url), "utf8");

function probe(standbilder = true) {
  const { window: w } = new JSDOM(datei("modell.html"), {
    url: "https://preview.invalid/spiele",
    runScripts: "outside-only",
  });
  w.matchMedia = () => ({ matches: standbilder });
  w.HTMLElement.prototype.scrollIntoView = () => {};
  let frame;
  w.requestAnimationFrame = (cb) => {
    frame = cb;
    return 1;
  };
  w.cancelAnimationFrame = () => {
    frame = null;
  };
  w.eval(datei("werkbank.js") + "\n" + datei("spiel.js"));
  const find = (s) => w.document.querySelector(s);
  function click(...list) {
    for (const s of list) find(s).click();
  }
  function zahl(n) {
    find("#menge").value = n;
    find("#menge").dispatchEvent(new w.Event("input", { bubbles: true }));
  }
  function route(ziele) {
    for (const z of ziele) click('button[data-ort="' + z + '"]');
  }
  function check(erwartet) {
    click("#start");
    for (let i = 0; i < 4; i++) click("#pause");
    assert.ok(find("#bericht").textContent);
    assert.equal(find("#bericht").classList.contains("richtig"), erwartet);
  }
  return { w, find, click, zahl, route, check, tick: (t) => frame?.(w.performance.now() + t) };
}
test("Lkw bremst vor dem Lager, akzeptiert Umplanung und prüft die neue Belegung", () => {
  const { route, click, check, find } = probe();
  route("ABDFZ");
  check(false);
  assert.match(find("#bericht").textContent, /B–D/);
  click("#zurueck");
  route("ACDFZ");
  check(true);
  click("#bericht button");
  route("ABDCEFZ");
  check(true);
});
test("Regenprobe unterscheidet Berechnung, Leistung, Seite und Dezimalkomma", () => {
  const { click, zahl, check, find } = probe();
  click('[data-lf="7"]', 'button[value="links"]', 'button[value="10"]');
  zahl("6x");
  assert.ok(find("#start").disabled);
  zahl("6");
  check(false);
  const links = find("#wasser ellipse").getAttribute("cx");
  click('button[value="rechts"]');
  check(false);
  assert.notEqual(find("#wasser ellipse").getAttribute("cx"), links);
  click('button[value="14"]');
  check(true);
  click("#bericht button", 'button[value="10"]');
  zahl("4,8");
  check(true);
});
test("Nur passende Längen und Breiten schließen das Feld", () => {
  const { click, check, find } = probe();
  click('[data-lf="8"]');
  check(false);
  click('[data-step="reihen"][value="1"]', '[data-step="reihen"][value="1"]');
  check(false);
  click('[data-step="spalten"][value="1"]');
  check(true);
  assert.equal(find("#deckung").querySelectorAll(":scope > g").length, 100);
});
test("Pause hält die Zeit an. Wiederholen startet vorn und erzeugt keinen weiteren Versuch", () => {
  const { click, find, tick } = probe(false);
  click('[data-lf="8"]', "#start");
  tick(80);
  tick(160);
  const zeit = find("progress").value;
  assert.ok(zeit > 0 && zeit < 1);
  click("#pause");
  tick(250);
  assert.equal(find("progress").value, zeit);
  click("#pause");
  for (let i = 0; i < 120; i++) tick(320 + i * 80);
  assert.equal(find("progress").value, 1);
  click("#start");
  assert.ok(find("progress").value < 0.1);
  for (let i = 0; i < 120; i++) tick(320 + i * 80);
  assert.match(find("#kicker").textContent, /1× geprüft/);
});
test("Jedes ergänzte Modell hat zwei lösbare Versuche und reagiert auf beide Einstellungen", () => {
  const { w, find, click, check } = probe();
  const select = find("#felder");
  assert.equal(select.options.length, 18);
  const plan = {
    2: [
      [0, 1],
      [0, 1],
    ],
    3: [
      [1, 0],
      [0, 1],
    ],
    4: [
      [1, 0],
      [2, 1],
    ],
    5: [
      [1, 0],
      [0, 2],
    ],
    6: [
      [0, 1],
      [1, 1],
    ],
    9: [
      [2, 1],
      [0, 1],
    ],
    10: [
      [0, 1],
      [1, 1],
    ],
    11: [
      [0, 1],
      [1, 1],
    ],
    12: [
      [1, 1],
      [1, 2],
    ],
    131: [
      [1, 0],
      [0, 1],
    ],
    132: [
      [1, 0],
      [2, 1],
    ],
    14: [
      [1, 1],
      [1, 0],
    ],
    15: [
      [0, 0],
      [0, 2],
    ],
    16: [
      [0, 1],
      [1, 0],
    ],
    17: [
      [0, 1],
      [2, 1],
    ],
  };
  for (const [nr, auftraege] of Object.entries(plan)) {
    select.value = nr;
    select.dispatchEvent(new w.Event("change"));
    const controls = () => [...w.document.querySelectorAll(".wahl")];
    const setzen = (i, j) => controls()[i].querySelectorAll("button")[j].click();
    for (const [i, [a, b]] of auftraege.entries()) {
      if (i) click("#bericht button");
      assert.ok(find("#start").disabled, nr);
      setzen(0, a ? 0 : 1);
      setzen(1, b);
      check(false);
      setzen(0, a);
      setzen(1, b ? 0 : 1);
      check(false);
      setzen(1, b);
      check(true);
      assert.doesNotMatch(find("#bild").innerHTML, /NaN|undefined|Infinity/);
    }
  }
});
