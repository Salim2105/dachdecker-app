"""Werkstück von LF5 mit Maus, Touch und Tastatur anreißen und in vier Hüben trennen."""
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

    def meldung(text):
        seite.get_by_text(text,exact=False).first.wait_for()
    def wert(zahl):
        seite.get_by_role("textbox",name="Anriss ab Bezugskante").fill(zahl)
        expect(winkel).to_have_attribute("aria-valuenow",zahl)
    winkel=seite.get_by_role("slider",name="Anriss ab Bezugskante am Modell")
    winkel.wait_for()
    bild("winkel")
    ziehen(winkel,62,0)
    assert 30 < float(winkel.get_attribute("aria-valuenow")) < 75
    wert("60")
    wechsel(2)
    uebernehmen=knopf(seite,"Anriss übernehmen")
    hub=knopf(seite,"Einen virtuellen Sägehub ausführen")
    griff=knopf(seite,"Säge am Griff führen")
    expect(hub).to_be_disabled()
    uebernehmen.click()
    meldung("Auf dem Sägeplatz · 600 mm")
    wechsel(1)
    winkel.wait_for()
    wert("62")
    bild("anriss")
    wechsel(2)
    meldung("Der Winkel wurde seit der Übernahme geändert.")
    uebernehmen.click()
    meldung("Auf dem Sägeplatz · 620 mm")
    links=seite.get_by_role("radio",name="Links vom Anriss")
    rechts=seite.get_by_role("radio",name="Rechts vom Anriss")
    links.check()
    expect(hub).to_be_disabled()
    knopf(seite,"Jetzt am Modell ausführen").click()
    griff.wait_for()
    bild("zwingen")
    ziehen(griff,0,45)
    meldung("Hübe 1 von 4")
    expect(rechts).to_be_disabled()
    hub.click()
    meldung("Hübe 2 von 4")
    seite.wait_for_timeout(500)
    seite.reload()
    griff.wait_for()
    meldung("Hübe 2 von 4")
    knopf(seite,"Detail").click()
    seite.wait_for_timeout(1450)
    bild("saege")
    knopf(seite,"Kamera zurücksetzen").click()
    seite.wait_for_timeout(1200)
    griff.press("Space")
    meldung("Hübe 3 von 4")
    hub.click()
    meldung("Nutzstück 617 mm · Schnittfuge 3 mm · Rest 180 mm")
    seite.wait_for_timeout(1350)
    bild("kurz")
    knopf(seite,"Neues Brett mit diesem Anriss").click()
    rechts.check()
    expect(hub).to_be_disabled()
    knopf(seite,"Jetzt am Modell ausführen").click()
    for i in range(1,5):
        hub.click()
        if i<4:
            meldung(f"Hübe {i} von 4")
    meldung("Nutzstück 620 mm · Schnittfuge 3 mm · Rest 177 mm")
    seite.wait_for_timeout(2700)
    bild("rest")
    wechsel(3)
    hoehe=seite.get_by_role("slider",name="Abstand zur Kontaktfläche am Modell")
    hoehe.wait_for()
    knopf(seite,"Auflager von vorne").click()
    seite.wait_for_timeout(1150)
    for _ in range(6):
        hoehe.press("ArrowUp")
    expect(hoehe).to_have_attribute("aria-valuenow","30")
    bild("auflager")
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
                pruefen(browser,f"http://127.0.0.1:{port}/lernen/lf05/spiele#lf05-praxis",width,args.bilder)
            browser.close()
    finally:
        server.terminate()
        server.wait()
