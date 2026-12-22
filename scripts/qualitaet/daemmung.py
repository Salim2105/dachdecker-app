"""LF8 vom Einsetzen der Matte bis zum Schnitt mit zwei unabhängigen Fehlstellen prüfen."""
import argparse
from pathlib import Path
import shutil
import subprocess

from playwright.sync_api import expect, sync_playwright
from hauptbereiche import ROOT, SERVER
from regenplaene import foto, knopf


def pruefen(browser, url, breite, bilder):
    touch = breite <= 760
    seite = browser.new_page(viewport={"width": breite, "height": 940}, has_touch=True,
                              reduced_motion="reduce" if touch else "no-preference",
                              service_workers="block")
    seite.set_default_timeout(60000)
    fehler = []
    seite.on("pageerror", lambda e: fehler.append(str(e)))
    if touch:
        seite.add_init_script("localStorage.setItem('theme','dark');localStorage.setItem('schriftgroesse','130')")
    seite.goto(url)
    canvas = seite.locator("figure canvas").first
    canvas.wait_for()

    def bild(phase):
        seite.wait_for_timeout(900)
        foto(seite, bilder, f"{breite}-{phase}")

    def wechsel(i):
        seite.locator('nav[aria-label="Aufträge im Lernspiel"] button').nth(i-1).click()
        canvas.wait_for()


    def mitte(objekt):
        box = objekt.bounding_box()
        return (box["x"] + box["width"]/2, box["y"] + box["height"]/2)

    def ziehen(griff, *ziele):
        canvas.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        seite.wait_for_timeout(400)
        punkte = [mitte(griff), *(mitte(ziel) for ziel in ziele)]
        if touch:
            cdp = seite.context.new_cdp_session(seite)
            for i, (x, y) in enumerate(punkte):
                cdp.send("Input.dispatchTouchEvent", {"type":"touchMove" if i else "touchStart",
                         "touchPoints":[{"x":x, "y":y}]})
            cdp.send("Input.dispatchTouchEvent", {"type":"touchEnd", "touchPoints":[]})
            cdp.detach()
        else:
            seite.mouse.move(*punkte[0])
            seite.mouse.down()
            for punkt in punkte[1:]:
                seite.mouse.move(*punkt, steps=6)
            seite.mouse.up()
        seite.wait_for_timeout(350)

    def matte(i):
        return knopf(seite, f"Gefache dämmen · Feld {i}")

    def band(i):
        return knopf(seite, f"Fugen abkleben · Feld {i}")

    def fuge(i):
        return seite.locator(f'[data-fuge="{i}"]')

    def status(text):
        expect(seite.locator('figure').get_by_text(text, exact=False).first).to_be_visible(timeout=15000)

    griff = knopf(seite, "Dämmmatte einsetzen")
    griff.wait_for()
    bild("matte")
    ziehen(griff, seite.locator('[data-gefach="5"]'))
    expect(matte(5)).to_have_attribute("aria-pressed", "true")
    griff.press("Space")
    expect(matte(1)).to_have_attribute("aria-pressed", "true")
    for i in [2,3,4]:
        matte(i).click()
    status("Dämmstoff fehlt in Feld 6.")
    bild("gefach")
    wechsel(2)
    rolle = knopf(seite, "Klebeband ansetzen")
    rolle.wait_for()
    bild("rolle")
    ziehen(rolle, fuge(2), fuge(6), fuge(10))
    for i in range(1,13):
        expect(band(i)).to_have_attribute("aria-pressed", "true" if i in (2,6,10) else "false")
    bild("streifen")
    for i in [3,4,5,7,8,9,11,12]:
        band(i).click()
    status("Offene Fugenabschnitte · 1")
    bild("leck")
    seite.get_by_role("radio", name="Weil Anschlüsse der Luftdichtheitsschicht zusätzlich geschlossen sein müssen").check()
    knopf(seite, "Lösung prüfen").click()
    ergebnis=seite.get_by_role("status",name="Rückmeldung zu deinem Auftrag")
    expect(ergebnis).to_contain_text("Hier kannst du nachbessern.", timeout=30000)
    wechsel(3)
    schieber = seite.get_by_role("slider",name="Dämmstoffdicke am Modell")
    schieber.wait_for()
    for _ in range(10):
        schieber.press("ArrowRight")
    expect(schieber).to_have_attribute("aria-valuenow","18")
    status("0,188 W/")
    status("Dämmstoff fehlt in Feld 6.")
    status("Offene Fugenabschnitte · 1")
    bild("wege")
    seite.wait_for_timeout(600)
    seite.reload()
    schieber.wait_for()
    expect(schieber).to_have_attribute("aria-valuenow","18")
    status("0,188 W/")
    status("Dämmstoff fehlt in Feld 6.")
    status("Offene Fugenabschnitte · 1")
    wechsel(2)
    band(1).click()
    knopf(seite, "Lösung prüfen").click()
    expect(ergebnis).to_contain_text("Das passt zusammen.", timeout=30000)
    wechsel(3)
    status("Alle vier Fugen")
    status("Dämmstoff fehlt in Feld 6.")
    bild("nurmatte")
    wechsel(1)
    matte(6).click()
    wechsel(3)
    status("Alle vier Fugen")
    status("Alle Dämmfelder")
    status("0,188 W/")
    bild("gedaemmt")
    seite.get_by_role("radio", name="Der U-Wert sinkt").check()
    knopf(seite, "Lösung prüfen").click()
    expect(ergebnis).to_contain_text("Das passt zusammen.", timeout=30000)
    assert seite.evaluate("document.documentElement.scrollWidth <= innerWidth") and not fehler, fehler
    print(breite,"OK",flush=True)
    seite.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--bilder", type=Path, required=True)
    parser.add_argument("--breiten", type=int, nargs="+", default=[390,1280,760])
    args = parser.parse_args()
    args.bilder.mkdir(parents=True, exist_ok=False)
    server = subprocess.Popen(["node","-e",SERVER,str(ROOT/"out"),"0"],cwd=ROOT,
                              stdout=subprocess.PIPE,text=True)
    try:
        port = server.stdout.readline().strip()
        assert port.isdecimal()
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=shutil.which("chromium"),
                                         args=["--enable-unsafe-swiftshader","--use-angle=swiftshader"])
            for width in args.breiten:
                pruefen(browser,f"http://127.0.0.1:{port}/lernen/lf08/spiele#lf08-praxis",width,args.bilder)
            browser.close()
    finally:
        server.terminate()
        server.wait()
