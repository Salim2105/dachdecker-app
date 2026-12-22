"""Haftprobe in LF6 mit loser Stelle, Neuladen und Ausbesserung prüfen."""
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

    def feld(i):
        return knopf(seite, f"Putz aufziehen · Feld {i}")

    def abgeben(text):
        knopf(seite,"Lösung prüfen").click()
        expect(seite.get_by_role("status",name="Rückmeldung zu deinem Auftrag")).to_contain_text(text,timeout=30000)

    grund = "Untergrundstellen vorbereiten · Feld "
    for i in [1,2,3]:
        knopf(seite,grund+str(i)).click()
    bild("grund")
    wechsel(2)
    griff = knopf(seite,"Putz mit der Glättkelle abnehmen")
    griff.wait_for()
    bild("kelle")
    knopf(seite,"Haftung prüfen").wait_for()
    expect(knopf(seite,"Haftung prüfen")).to_be_disabled()
    ziehen(griff,-canvas.bounding_box()["width"]*.39,0)
    belegt=seite.locator('[aria-label^="Putz aufziehen · Feld "][aria-pressed=true]')
    print(breite,belegt.count(),"Felder im Kellenzug",flush=True)
    assert belegt.count()>=1
    griff.press("Space")
    expect(griff).to_have_attribute("aria-pressed","true")
    griff.press("Space")
    bild("zug")
    for i in range(1,13):
        if feld(i).get_attribute("aria-pressed")=="false":
            feld(i).click()
    bild("geschlossen")
    seite.get_by_role("radio", name="Auch Haftung und Schichtaufbau müssen zum System passen").check()
    expect(knopf(seite,"Lösung prüfen")).to_be_disabled()
    knopf(seite,"Haftung prüfen").click()
    expect(seite.get_by_text("Lose Schicht in Feld 12.",exact=False)).to_be_visible()
    bild("lose")
    abgeben("Hier kannst du nachbessern.")
    seite.wait_for_timeout(450)
    seite.reload()
    griff.wait_for()
    expect(seite.get_by_text("Lose Schicht in Feld 12.",exact=False)).to_be_visible()
    wechsel(1)
    knopf(seite,grund+"4").click()
    wechsel(2)
    expect(seite.get_by_text("Lose Schicht in Feld 12.",exact=False)).to_be_visible()
    knopf(seite,"Lose Schicht abnehmen").click()
    expect(belegt).to_have_count(11)
    expect(feld(12)).to_have_attribute("aria-pressed","false")
    bild("reparatur")
    feld(12).click()
    knopf(seite,"Haftung prüfen").click()
    abgeben("Das passt zusammen.")
    bild("haftung")
    wechsel(3)
    schieber=seite.get_by_role("slider",name="Putzdicke am Modell")
    schieber.wait_for()
    schieber.press("Home")
    for _ in range(8):
        schieber.press("ArrowRight")
    expect(schieber).to_have_attribute("aria-valuenow","10")
    bild("dicke")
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
                pruefen(browser,f"http://127.0.0.1:{port}/lernen/lf06/spiele#lf06-praxis",width,args.bilder)
            browser.close()
    finally:
        server.terminate()
        server.wait()
