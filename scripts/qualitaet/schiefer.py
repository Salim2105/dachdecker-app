"""Schiefer in LF9 mit Richtung, Winkel und zwei Koordinaten prüfen."""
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


    def ziehen(griff,dx,dy):
        canvas.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        seite.wait_for_timeout(500)
        box=griff.bounding_box()
        x,y=box["x"]+box["width"]/2,box["y"]+box["height"]/2
        if touch:
            cdp=seite.context.new_cdp_session(seite)
            for k in range(6):
                cdp.send("Input.dispatchTouchEvent",{"type":"touchMove" if k else "touchStart",
                    "touchPoints":[{"x":x+dx*k/5,"y":y+dy*k/5}]})
            cdp.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]})
            cdp.detach()
        else:
            seite.mouse.move(x,y)
            seite.mouse.down()
            seite.mouse.move(x+dx,y+dy,steps=6)
            seite.mouse.up()
        seite.wait_for_timeout(400)

    def abgeben(text):
        knopf(seite,"Lösung prüfen").click()
        expect(seite.get_by_role("status",name="Rückmeldung zu deinem Auftrag")).to_contain_text(text,timeout=30000)

    def status(text):
        expect(seite.locator("figure").get_by_text(text,exact=False).first).to_be_visible(timeout=15000)

    pfeil=knopf(seite,"Deckrichtung wechseln")
    pfeil.wait_for()
    status("Deckrichtung links")
    bild("links")
    pfeil.click()
    status("Deckrichtung rechts")
    bild("rechts")
    wechsel(2)
    griff=seite.get_by_role("slider",name="Gebindesteigung am Modell")
    griff.wait_for()
    bild("nullgrad")
    ziehen(griff,0,-canvas.bounding_box()["width"]*.08)
    assert 0 < float(griff.get_attribute("aria-valuenow")) <= 25
    bild("gedreht")
    griff.press("Home")
    for _ in range(10):
        griff.press("ArrowUp")
    expect(griff).to_have_attribute("aria-valuenow","10")
    status("Gebinde 10°")
    bild("zehngrad")
    wechsel(3)
    punkt=knopf(seite,"Befestigungspunkt verschieben")
    punkt.wait_for()
    status("x 50 von links · y 30 von unten")
    bild("einzelstein")
    ziehen(punkt,-44,-63)
    expect(seite.locator("figure")).not_to_contain_text("x 50 von links · y 30 von unten")
    knopf(seite,"↶ Rückgängig").click()
    status("x 50 von links · y 30 von unten")
    for _ in range(3):
        punkt.press("ArrowLeft")
    for _ in range(9):
        punkt.press("ArrowUp")
    status("x 35 von links · y 75 von unten")
    bild("nagel")
    seite.wait_for_timeout(500)
    seite.reload()
    punkt.wait_for()
    status("Deckrichtung rechts")
    status("Gebinde 10°")
    status("x 35 von links · y 75 von unten")
    seite.get_by_role("radio",name="Der vorgesehene Untergrund und der Schutz durch den Aufbau").check()
    abgeben("Das passt zusammen.")
    seite.wait_for_function("document.querySelector('figure progress')?.value>=.999",timeout=120000)
    bild("ueberdeckt")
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
                pruefen(browser,f"http://127.0.0.1:{port}/lernen/lf09/spiele#lf09-praxis",width,args.bilder)
            browser.close()
    finally:
        server.terminate()
        server.wait()
