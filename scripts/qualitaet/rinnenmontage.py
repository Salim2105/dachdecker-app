"""Echte Browserbedienung mit synthetischem Profil im lokalen Export."""
import argparse
from pathlib import Path
import re
import shutil
import subprocess

from playwright.sync_api import sync_playwright
from hauptbereiche import ROOT, SERVER


def pruefen(browser, url, breite, bilder):
    hell = breite in (760, 1490)
    gross = breite != 1490
    thema = "light" if hell else "dark"
    seite = browser.new_page(viewport=dict(width=breite, height=1200), has_touch=True,
                             color_scheme=thema, service_workers="block",
                             reduced_motion="reduce" if gross else "no-preference")
    fehler = []
    seite.on("pageerror", lambda e: fehler.append(str(e)))
    seite.set_default_timeout(60000)
    seite.add_init_script(f"""localStorage.setItem('theme','{thema}');
        localStorage.setItem('schriftgroesse','{130 if gross else 100}');""")
    seite.goto(url)
    seite.locator("canvas").first.wait_for()

    def knopf(name):
        return seite.get_by_role("button", name=name, exact=True)

    def stand():
        seite.wait_for_timeout(250)
        return seite.evaluate("""async () => new Promise((resolve,reject) => {
          const db = indexedDB.open('dachdecker-lernwerkstatt');
          db.onerror = () => reject(db.error);
          db.onsuccess = () => {
            const q = db.result.transaction('strings').objectStore('strings').get('lernspiel-stand-lf07-regen-v1');
            q.onerror = () => reject(q.error);
            q.onsuccess = () => { db.result.close(); resolve(JSON.parse(q.result ?? 'null')); };
          };
        })""")

    def bild(phase):
        seite.locator("figure").first.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        seite.wait_for_timeout(650)
        seite.screenshot(path=bilder / f"szene-{breite}-{phase}.png")

    seite.locator('nav[aria-label="Aufträge im Lernspiel"] button').nth(4).click()
    knopf("Referenz · Hilfe").click()
    griff = knopf("Rinne greifen und zur Traufe ziehen")
    griff.wait_for()
    seite.wait_for_timeout(1100)
    griff.press("ArrowLeft")
    griff.press("ArrowLeft")
    seite.wait_for_timeout(600)
    bild("vor")
    if breite == 1490:
        g = griff.bounding_box()
        x, y = g["x"] + g["width"]/2, g["y"] + g["height"]/2
        seite.mouse.move(x, y)
        seite.mouse.down()
        seite.mouse.move(x+55, y-200, steps=12)
        seite.mouse.up()
    else:
        griff.tap()
    zurueck = knopf("Rinne vom Halter zurück auf den Bock legen")
    zurueck.wait_for()
    seite.wait_for_timeout(1200)
    auftrag = "lf07-regen-5"
    assert stand()["antworten"][auftrag]["werte"]["einlegen"] == "1"
    knopf("Verschluss sichern").click()
    bild("nach")
    # In dieser Perspektive liegt die Rinne mittig über den beiden Böcken.
    g = zurueck.bounding_box()
    rahmen = seite.locator("canvas").first.bounding_box()
    assert abs(g["x"] + g["width"]/2 - rahmen["x"] - rahmen["width"]/2) < 25
    knopf("Seite").press("Enter")
    # Bei Softwarerendering kann die Kamerafahrt über mehrere Sekunden laufen.
    for _ in range(60):
        if stand()["arbeitsplatz"]["kameras"].get(auftrag):
            break
    else:
        raise AssertionError("Kameraposition fehlt")
    seite.reload()
    zurueck.wait_for()
    assert knopf("Referenz · Hilfe").get_attribute("aria-pressed") == "true"
    assert stand()["antworten"][auftrag]["werte"]["einlegen"] == "12"
    knopf("Mein Aufbau").click()
    assert "referenzaufbau" in stand()["hilfen"][auftrag]
    seite.get_by_role("button", name=re.compile("Rückgängig")).click()
    assert stand()["antworten"][auftrag]["werte"]["einlegen"] == "1"
    assert seite.evaluate("document.documentElement.scrollWidth <= innerWidth") and not fehler, fehler
    print(breite, "OK", flush=True)
    seite.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--bilder", type=Path, required=True)
    parser.add_argument("--chromium", default=shutil.which("chromium"))
    args = parser.parse_args()
    args.bilder.mkdir(parents=True, exist_ok=False)
    server = subprocess.Popen(["node", "-e", SERVER, str(ROOT / "out"), "0"], cwd=ROOT,
                              stdout=subprocess.PIPE, text=True)
    try:
        port = server.stdout.readline().strip()
        assert port.isdecimal()
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=args.chromium,
                                         args=["--enable-unsafe-swiftshader", "--use-angle=swiftshader"])
            for breite in [1490, 390, 760, 1280]:
                pruefen(browser, f"http://127.0.0.1:{port}/lernen/lf07/spiele#lf07-regen", breite, args.bilder)
            browser.close()
    finally:
        server.terminate()
        server.wait()
