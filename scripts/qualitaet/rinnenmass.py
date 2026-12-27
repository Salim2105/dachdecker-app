"""Ausziehen, Anzeichnen, Montieren und Nachmessen im statischen Export von LF7."""
import argparse
from pathlib import Path
import shutil
import subprocess

from playwright.sync_api import expect, sync_playwright
from hauptbereiche import ROOT, SERVER
from regenplaene import STAND, knopf


def pruefen(browser, url, breite, bilder):
    touch = breite <= 760
    seite = browser.new_page(viewport={"width": breite, "height": 970}, has_touch=touch,
                            reduced_motion="reduce" if touch else "no-preference",
                            service_workers="block")
    seite.set_default_timeout(60000)
    fehler = []
    seite.on("pageerror", lambda e: fehler.append(str(e)))
    if touch:
        seite.add_init_script("localStorage.setItem('theme','dark');localStorage.setItem('schriftgroesse','130')")
    seite.goto(url)
    leinwand = seite.locator("figure canvas").first
    leinwand.wait_for()
    seite.locator('nav[aria-label="Aufträge im Lernspiel"] button').nth(5).click()
    knopf(seite, "Referenz · Hilfe").click()
    griff = seite.get_by_role("slider", name="Bandgriff an der Rinne")
    abstand = seite.get_by_role("slider", name="Maßband an der Rinne")
    anzeichnen = knopf(seite, "Achse anzeichnen")
    feld = seite.get_by_role("textbox", name="Stutzenposition", exact=True)
    werkzeug = seite.get_by_role("region", name="Stutzenachse anzeichnen")
    stutzen = knopf(seite, "Stutzen ansetzen")

    def bild(phase):
        leinwand.evaluate("e=>window.scrollBy({top:e.getBoundingClientRect().top-105,behavior:'instant'})")
        seite.wait_for_timeout(950)
        seite.screenshot(path=bilder / f"{breite}-{phase}.png")
        assert seite.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert werkzeug.evaluate("e=>e.scrollWidth<=e.clientWidth+1")

    ziel = "15"
    griff.wait_for()
    expect(feld).to_have_value("")
    expect(stutzen).to_be_disabled()
    expect(anzeichnen).to_be_disabled()
    bild("start")
    r = griff.bounding_box()
    x, y = r["x"] + r["width"]/2, r["y"] + r["height"]/2
    assert 0 < x < breite
    weg = leinwand.bounding_box()["width"] * .17
    if touch:
        cdp = seite.context.new_cdp_session(seite)
        for i in range(7):
            cdp.send("Input.dispatchTouchEvent", {"type": "touchMove" if i else "touchStart",
                     "touchPoints": [{"x":x-weg*i/6,"y":y-weg*i/36}]})
        cdp.send("Input.dispatchTouchEvent", {"type":"touchEnd", "touchPoints":[]})
        cdp.detach()
    else:
        seite.mouse.move(x, y)
        seite.mouse.down()
        seite.mouse.move(x-weg, y-weg/6, steps=6)
        seite.mouse.up()
    seite.wait_for_timeout(750)
    dm = int(griff.get_attribute("aria-valuenow"))
    print(breite, "Band am Modell", dm, "dm", flush=True)
    assert 5 < dm < 35
    expect(abstand).to_have_value(str(dm))
    expect(feld).to_have_value("")
    expect(stutzen).to_be_disabled()
    if touch:
        r = griff.bounding_box()
        x1, y1 = r["x"] + r["width"]/2, r["y"] + r["height"]/2
        cdp = seite.context.new_cdp_session(seite)
        cdp.send("Input.dispatchTouchEvent", {"type":"touchStart", "touchPoints":[{"x":x1,"y":y1}]})
        cdp.send("Input.dispatchTouchEvent", {"type":"touchMove", "touchPoints":[{"x":x1-65,"y":y1}]})
        seite.wait_for_function("""n=>document.querySelector('[aria-label="Maßband an der Rinne"]').value!==n""", arg=str(dm))
        cdp.send("Input.dispatchTouchEvent", {"type":"touchCancel", "touchPoints":[]})
        cdp.detach()
        expect(abstand).to_have_value(str(dm))
    griff.press("Home")
    for _ in range(3):
        griff.press("PageUp")
    expect(abstand).to_have_value(ziel)
    expect(griff).to_have_attribute("aria-valuenow",ziel)
    bild("messen")
    anzeichnen.click()
    expect(feld).to_have_value("1.5")
    expect(griff).to_have_count(0)
    bild("anriss")
    seite.get_by_role("radio", name="Nach unten zum Rohrbogen", exact=True).check()
    expect(stutzen).to_be_disabled()
    for name in ("Startöffnung herstellen", "Kontur ausschneiden", "Kante entgraten"):
        knopf(seite,name).click()
    expect(stutzen).to_be_enabled()
    bild("schnitt")
    knopf(seite,"Stutzen ansetzen am Modell").press("Enter")
    knopf(seite, "Stutzen abnehmen").wait_for()
    bild("montiert")
    knopf(seite, "Neu messen").click()
    griff.press("End")
    expect(anzeichnen).to_be_disabled()
    knopf(seite, "Abbrechen").click()
    expect(feld).to_have_value("1.5")
    knopf(seite, "Stutzen abnehmen").wait_for()
    knopf(seite, "Neu messen").click()
    for _ in range(4):
        griff.press("PageUp")
    anzeichnen.click()
    expect(feld).to_have_value("1")
    expect(stutzen).to_be_disabled()
    knopf(seite,"↶ Rückgängig").click()
    expect(feld).to_have_value("1.5")
    knopf(seite,"Stutzen abnehmen").wait_for()
    seite.reload()
    knopf(seite,"Stutzen abnehmen").wait_for()
    expect(feld).to_have_value("1.5")
    werte = seite.evaluate(STAND, False)["antworten"]["lf07-regen-6"]["werte"]
    assert werte["stutzen"] == "1.5" and werte["ansetzen"] == "1" and not fehler, (werte,fehler)
    print(breite, "OK",flush=True)
    seite.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--bilder",type=Path,required=True)
    parser.add_argument("--breiten",type=int,nargs="+",default=[390,760,1280,1680])
    args = parser.parse_args()
    args.bilder.mkdir(parents=True,exist_ok=False)
    server = subprocess.Popen(["node","-e",SERVER,str(ROOT/"out"),"0"],cwd=ROOT,
                              stdout=subprocess.PIPE,text=True)
    try:
        port = server.stdout.readline().strip()
        assert port.isdecimal()
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=shutil.which("chromium"),
                                         args=["--enable-unsafe-swiftshader","--use-angle=swiftshader"])
            for width in args.breiten:
                pruefen(browser,f"http://127.0.0.1:{port}/lernen/lf07/spiele#lf07-regen",width,args.bilder)
            browser.close()
    finally:
        server.terminate()
        server.wait()
