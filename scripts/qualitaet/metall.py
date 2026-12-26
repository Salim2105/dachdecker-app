"""Aufkantung, Festhaft und freie Dehnwege in LF12 prüfen."""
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



    griff=seite.get_by_role("slider",name="Scharenkante biegen")
    griff.wait_for()
    bild("blech")
    ziehen(griff,0,-52)
    expect(griff).not_to_have_attribute("aria-valuenow","20")
    bild("biegen")
    griff.press("End")
    status("Aufkantung 90°")
    bild("aufgestellt")
    wechsel(2)

    def haft(i):
        return knopf(seite,f"Festhaft an Stelle {i}")

    haft(1).wait_for()
    seite.wait_for_timeout(800)
    knoepfe=[haft(i).bounding_box() for i in range(1,6)]
    for links,rechts in zip(knoepfe,knoepfe[1:]):
        assert links["x"]+links["width"]+2 < rechts["x"], knoepfe
    assert min(min(k["width"],k["height"]) for k in knoepfe) >= 43.9, knoepfe
    for i in range(1,5):
        haft(i).click()
        expect(haft(i)).to_have_attribute("aria-pressed","true")
    bild("festhaft")
    wechsel(3)
    griff=seite.get_by_role("slider",name="Anschläge verschieben")
    griff.wait_for()
    status("Beide Anschläge zu nah")
    bild("eng")
    ziehen(griff,canvas.bounding_box()["width"]*.08,0)
    expect(griff).not_to_have_attribute("aria-valuenow","0")
    griff.press("Home")
    for _ in range(8):
        griff.press("ArrowRight")
    expect(griff).to_have_attribute("aria-valuenow","4")
    status("Links zu wenig Platz")
    bild("linkseng")
    seite.get_by_role("radio",name="Es können Zwängungen und Verformungen entstehen").check()
    abgeben("Hier kannst du")
    wechsel(2)
    haft(3).click()
    status("Festhaft 3")
    knopf(seite,"↶ Rückgängig").click()
    status("Festhaft 4")
    haft(3).click()
    status("Festhaft 3")
    wechsel(3)
    status("Beide Enden haben Platz")
    seite.wait_for_timeout(700)
    seite.reload()
    status("Beide Enden haben Platz")
    status("Festhaft 3")
    griff.wait_for()
    bild("kalt")
    abgeben("Das passt zusammen.")
    for _ in range(4):
        knopf(seite,"Einzelschritt →").click()
    seite.wait_for_function("document.querySelector('figure progress')?.value>=.999")
    bild("warm")
    urteil=seite.locator("figure").get_by_text("4/4 Kriterien · Auftrag gelöst",exact=True).bounding_box()
    assert urteil["y"]+urteil["height"] <= canvas.bounding_box()["y"]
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
                pruefen(browser,f"http://127.0.0.1:{port}/lernen/lf12/spiele#lf12-praxis",width,args.bilder)
            browser.close()
    finally:
        server.terminate()
        server.wait()
