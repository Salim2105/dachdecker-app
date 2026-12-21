"""Betonschnitt, Verdichtungsversuch und Nachbehandlung im lokalen Export bedienen."""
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

    def bild(phase):
        foto(seite, bilder, f"{breite}-{phase}")

    def wechsel(i):
        seite.locator('nav[aria-label="Aufträge im Lernspiel"] button').nth(i-1).click()
        canvas.wait_for()

    def einsetzen(i):
        return knopf(seite, f"Rüttelnadel an Stelle {i}")

    def probe(pause=False):
        seite.get_by_role("combobox",name="Ablauftempo").select_option("1.5")
        seite.get_by_role("button", name=re.compile("Ausprobieren|Test wiederholen")).first.click()
        if pause:
            seite.wait_for_function("document.querySelector('figure progress')?.value>=.13")
            seite.locator("figure").get_by_role("button",name=re.compile("Pause")).click()
            seite.get_by_text("Pause · dein Ablauf bleibt an dieser Stelle").wait_for()
            bild("nadel")
            seite.locator("figure").get_by_role("button",name=re.compile("Weiter")).click()
            seite.locator("figure").get_by_role("button",name=re.compile("Pause")).wait_for()
            expect(canvas).to_be_in_viewport(ratio=.5,timeout=10000)
        seite.wait_for_function("document.querySelector('figure progress')?.value>=.99",timeout=120000)
        print(breite,"Probe beendet",flush=True)

    griff=seite.get_by_role("slider",name="Untere Betondeckung am Modell")
    griff.wait_for()
    knopf(seite,"Betonschnitt von vorne").click()
    seite.wait_for_timeout(1200)
    bild("tief")
    box=griff.bounding_box()
    x,y=box["x"]+box["width"]/2,box["y"]+box["height"]/2
    if touch:
        cdp=seite.context.new_cdp_session(seite)
        for k in range(5):
            cdp.send("Input.dispatchTouchEvent",{"type":"touchMove" if k else "touchStart",
                "touchPoints":[{"x":x,"y":y-8*k}]})
        cdp.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]})
        cdp.detach()
    else:
        seite.mouse.move(x,y)
        seite.mouse.down()
        seite.mouse.move(x,y-32,steps=6)
        seite.mouse.up()
    expect(griff).to_have_attribute("aria-valuenow","30")
    bild("schnitt")
    griff.press("ArrowUp")
    expect(griff).to_have_attribute("aria-valuenow","35")
    griff.press("ArrowDown")
    expect(griff).to_have_attribute("aria-valuenow","30")
    wechsel(2)
    einsetzen(1).wait_for()
    for i in [1,4]:
        if touch:
            einsetzen(i).tap()
        else:
            einsetzen(i).click()
        expect(einsetzen(i)).to_have_attribute("aria-pressed","true")
    seite.wait_for_timeout(500)
    seite.reload()
    for i in [1,4]:
        expect(einsetzen(i)).to_have_attribute("aria-pressed","true",timeout=60000)
    await_stand=seite.get_by_text("Luft bleibt im Modell an folgenden Stellen sichtbar – 2, 3.",exact=False)
    probe(True)
    await_stand.wait_for()
    bild("luft")
    for i in [2,3]:
        knopf(seite,f"Verdichtungsbereiche · Feld {i}").press("Space")
        expect(einsetzen(i)).to_have_attribute("aria-pressed","true")
    probe()
    seite.get_by_text("Alle vier Stellen wurden angefahren.",exact=False).wait_for()
    bild("dicht")
    wechsel(3)
    schalter=seite.get_by_role("button",name="Jetzt am Modell ausführen")
    schalter.first.wait_for()
    bild("rolle")
    schalter.first.click()
    schalter.first.click()
    seite.get_by_text("Schutzfolie aufgelegt · Feuchthaltung vorgesehen",exact=False).wait_for()
    probe()
    bild("folie")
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
                pruefen(browser,f"http://127.0.0.1:{port}/lernen/lf04/spiele#lf04-praxis",width,args.bilder)
            browser.close()
    finally:
        server.terminate()
        server.wait()
