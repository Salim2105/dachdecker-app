"""Fassadenschnitt in LF11 mit fehlender Konsole und blockiertem Luftweg prüfen."""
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


    def konsole(n):
        return knopf(seite,f"Konsole {n} einsetzen")

    konsole(1).wait_for()
    bild("traggrund")
    for n in [1,2,3]:
        konsole(n).click()
        expect(konsole(n)).to_have_attribute("aria-pressed","true")
    status("Konsole fehlt · 4")
    bild("konsolen")
    wechsel(2)
    griff=seite.get_by_role("slider",name="Bekleidung verschieben")
    griff.wait_for()
    bild("spaltzu")
    ziehen(griff,min(canvas.bounding_box()["width"],canvas.bounding_box()["height"])*.115,0)
    expect(griff).not_to_have_attribute("aria-valuenow","0")
    bild("gemessen")
    griff.press("Home")
    for _ in range(6):
        griff.press("ArrowRight")
    expect(griff).to_have_attribute("aria-valuenow","30")
    status("Spalt 30 mm · Reststück im Weg")
    bild("spalt")
    wechsel(3)
    unten=knopf(seite,"Eintritt öffnen")
    oben=knopf(seite,"Austritt öffnen")
    unten.click()
    status("Eintritt offen · Austritt zu")
    bild("abluft")
    oben.click()
    status("Eintritt offen · Austritt offen")
    status("Luftweg unterbrochen")
    bild("sperre")
    seite.get_by_role("radio",name="Der geplante Luftaustritt wird behindert").check()
    abgeben("Hier kannst du")
    seite.wait_for_timeout(600)
    seite.reload()
    status("Konsole fehlt · 4")
    status("Spalt 30 mm · Reststück im Weg")
    status("Luftweg unterbrochen")
    wechsel(2)
    knopf(seite,"Reststück entfernen").click()
    status("Spalt 30 mm · Reststück entfernt")
    knopf(seite,"↶ Rückgängig").click()
    status("Spalt 30 mm · Reststück im Weg")
    knopf(seite,"Reststück entfernen").click()
    status("Spalt 30 mm · Reststück entfernt")
    wechsel(3)
    status("Luftweg durchgehend")
    status("Konsole fehlt · 4")
    bild("luftweg")
    oben.click()
    status("Luftweg unterbrochen")
    oben.click()
    status("Luftweg durchgehend")
    wechsel(1)
    konsole(4).click()
    status("Alle vier Konsolen montiert")
    wechsel(3)
    status("Luftweg durchgehend")
    knopf(seite,"Außenseite").click()
    knopf(seite,"Schnitt").wait_for()
    bild("aussen")
    knopf(seite,"Schnitt").click()
    oben.wait_for()
    abgeben("Das passt zusammen.")
    bild("hinterlueftet")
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
                pruefen(browser,f"http://127.0.0.1:{port}/lernen/lf11/spiele#lf11-praxis",width,args.bilder)
            browser.close()
    finally:
        server.terminate()
        server.wait()
