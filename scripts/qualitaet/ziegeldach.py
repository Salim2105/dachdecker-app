"""Palette, Deckfeld und vier Wasserwege im lokalen Export bedienen."""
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
    seite.locator('nav[aria-label="Aufträge im Lernspiel"] button').nth(1).click()
    canvas = seite.locator("figure canvas").first
    griff = knopf(seite, "Ziegel von der Palette nehmen")
    griff.wait_for()
    feld = lambda n: knopf(seite, f"Ziegel einsetzen · Feld {n}")
    bild = lambda phase: foto(seite, bilder, f"{breite}-{phase}")

    def mitte(elem):
        box = elem.bounding_box()
        return box["x"]+box["width"]/2, box["y"]+box["height"]/2

    def ziehen(n):
        canvas.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        seite.wait_for_timeout(650)
        x,y = mitte(griff)
        a,b = mitte(seite.locator(f'[data-deckplatz="{n}"]')) if n else (x-90, y+135)
        print(breite, n, round(x), round(y), round(a), round(b), flush=True)
        if touch:
            cdp = seite.context.new_cdp_session(seite)
            for i in range(7):
                cdp.send("Input.dispatchTouchEvent", {"type":"touchMove" if i else "touchStart",
                         "touchPoints":[{"x":x+(a-x)*i/6,"y":y+(b-y)*i/6}]})
            cdp.send("Input.dispatchTouchEvent", {"type":"touchEnd", "touchPoints":[]})
            cdp.detach()
        else:
            seite.mouse.move(x,y)
            seite.mouse.down()
            seite.mouse.move(a,b,steps=9)
            seite.mouse.up()
        if n:
            expect(feld(n)).to_have_attribute("aria-pressed","true")
        else:
            expect(seite.get_by_text("12 Ziegel übrig",exact=False)).to_be_visible()
            seite.wait_for_timeout(500)
            a,b = mitte(griff)
            assert abs(a-x)<4 and abs(b-y)<4, "Kamera hat sich beim Ablegen bewegt"

    bild("palette")
    ziehen(0)
    ziehen(1)
    ziehen(8)
    ziehen(11)
    bild("eingesetzt")
    feld(8).press("Space")
    expect(feld(8)).to_have_attribute("aria-pressed","false")
    seite.reload()
    expect(feld(11)).to_have_attribute("aria-pressed","true")
    expect(feld(8)).to_have_attribute("aria-pressed","false")
    for n in (3,4,5,6,8,10,12):
        feld(n).click()
    seite.get_by_role("combobox",name="Ablauftempo").select_option("1.5")
    seite.get_by_role("button", name=re.compile("Ausprobieren")).click()
    seite.wait_for_function("document.querySelector('figure progress')?.value>=.99")
    expect(seite.get_by_text("9, 2, 7.",exact=False)).to_be_visible()
    bild("luecken")
    for n in (2,7,9):
        feld(n).click()
    expect(griff).to_have_count(0)
    seite.get_by_role("button", name=re.compile("Test wiederholen")).click()
    seite.wait_for_function("document.querySelector('figure progress')?.value>=.99")
    expect(seite.get_by_text("Alle vier Bahnen erreichen",exact=False)).to_be_visible()
    bild("fertig")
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
                pruefen(browser,f"http://127.0.0.1:{port}/lernen/lf02/spiele#lf02-praxis",width,args.bilder)
            browser.close()
    finally:
        server.terminate()
        server.wait()
