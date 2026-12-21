"""Einen zusammenhängenden Kellenzug, den Verband und die Lotkontrolle im Browser prüfen."""
import argparse
from pathlib import Path
import re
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
    griff = knopf(seite, "Mörtel mit der Kelle abziehen")
    def feld(n):
        return knopf(seite, f"Mörtelbett bearbeiten · Feld {n}")
    def bild(phase):
        foto(seite, bilder, f"{breite}-{phase}")
    def wechsel(i):
        seite.locator('nav[aria-label="Aufträge im Lernspiel"] button').nth(i-1).click()
        canvas.wait_for()
    def mitte(elem):
        box = elem.bounding_box()
        return box["x"]+box["width"]/2, box["y"]+box["height"]/2

    def ziehen(reihe):
        canvas.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        seite.wait_for_timeout(650)
        punkt = lambda i: mitte(seite.locator(f'[data-lager="{i}"]'))
        x,y = mitte(griff)
        a,b = punkt(reihe*3+3)
        c,d = punkt(reihe*3+1)
        print(breite, reihe, round(x), round(y), round(a), round(b), round(c), round(d),flush=True)
        if touch:
            cdp = seite.context.new_cdp_session(seite)
            cdp.send("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":[{"x":x,"y":y}]})
            for i in range(7):
                cdp.send("Input.dispatchTouchEvent", {"type":"touchMove",
                         "touchPoints":[{"x":a+(c-a)*i/6,"y":b+(d-b)*i/6}]})
            cdp.send("Input.dispatchTouchEvent", {"type":"touchEnd", "touchPoints":[]})
            cdp.detach()
        else:
            seite.mouse.move(x,y)
            seite.mouse.down()
            seite.mouse.move(a,b)
            seite.mouse.move(c,d,steps=9)
            seite.mouse.up()
        seite.wait_for_timeout(350)
        a,b = mitte(griff)
        assert abs(a-x)<4 and abs(b-y)<4, "Kamera hat sich beim Streichen bewegt"

    def anzahl(n):
        expect(seite.locator('[data-lager][data-nass="true"]')).to_have_count(n)
    def probe():
        seite.get_by_role("combobox",name="Ablauftempo").select_option("1.5")
        seite.get_by_role("button", name=re.compile("Ausprobieren|Test wiederholen")).first.click()
        seite.wait_for_function("document.querySelector('figure progress')?.value>=.99")
    def frontal():
        vorne = knopf(seite, "Wand von vorne")
        vorne.click()
        seite.wait_for_timeout(1400)

    versatz=seite.get_by_role("slider",name="Versatz jeder zweiten Reihe am Modell")
    versatz.wait_for()
    frontal()
    bild("fugen")
    versatz.press("End")
    expect(versatz).to_have_attribute("aria-valuenow","50")
    bild("verband")
    wechsel(2)
    griff.wait_for()
    bild("lager")
    ziehen(0)
    anzahl(3)
    seite.get_by_role("button",name="Rückgängig").click()
    anzahl(0)
    for i in (0,1,2):
        ziehen(i)
        anzahl((i+1)*3)
    griff.click()
    expect(griff).to_have_attribute("aria-pressed","true")
    ziehen(1)
    anzahl(6)
    seite.reload()
    griff.wait_for()
    anzahl(6)
    probe()
    expect(seite.get_by_text("Die Probeschicht bleibt angehoben.",exact=False)).to_be_visible()
    bild("luecke")
    for n in (4,5,6):
        feld(n).press("Space")
    anzahl(9)
    probe()
    expect(seite.get_by_text("Die Probeschicht kann im Modell aufliegen.",exact=False)).to_be_visible()
    bild("bett")
    wechsel(3)
    wand=seite.get_by_role("slider",name="Neigung der Wand am Modell")
    wand.wait_for()
    frontal()
    bild("schief")
    for _ in range(5):
        wand.press("ArrowLeft")
    expect(wand).to_have_attribute("aria-valuenow","0")
    bild("lot")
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
                pruefen(browser,f"http://127.0.0.1:{port}/lernen/lf03/spiele#lf03-praxis",width,args.bilder)
            browser.close()
    finally:
        server.terminate()
        server.wait()
