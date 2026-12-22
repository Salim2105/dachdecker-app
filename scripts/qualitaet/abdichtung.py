"""LF10 am Wandanschluss mit Lücken und Nacharbeit prüfen."""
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
        seite.wait_for_timeout(950)

    def abgeben(text):
        knopf(seite,"Lösung prüfen").click()
        expect(seite.get_by_role("status",name="Rückmeldung zu deinem Auftrag")).to_contain_text(text,timeout=30000)

    def status(text):
        expect(seite.locator("figure").get_by_text(text,exact=False).first).to_be_visible(timeout=15000)


    def feld(label,i):
        return knopf(seite,f"{label} · Feld {i}")

    grund="Untergrund vorbereiten"
    harz="Vliesbereiche mit Harz bearbeiten"
    feld(grund,1).wait_for()
    bild("anschluss")
    for i in [1,2,3]:
        feld(grund,i).click()
    status("Grund offen · Stelle 4")
    bild("grundprobe")
    wechsel(2)
    griff=knopf(seite,"Vlies mit Harz rollen")
    griff.wait_for()
    bild("schmal")
    seite.get_by_role("textbox",name="Abdeckung der Schablonenfläche",exact=True).fill("100")
    status("Vliesbreite 100 %")
    bild("passend")
    box=canvas.bounding_box()
    ziehen(griff,-min(box["width"]*.42,box["height"]*.51),min(box["width"]*.16,box["height"]*.245))
    def nass():
        return [i for i in range(1,7) if feld(harz,i).get_attribute("aria-pressed")=="true"]
    gerollt=nass()
    print(breite,"Gerollte Felder",gerollt,flush=True)
    assert 0<len(gerollt)<6
    bild("rollen")
    knopf(seite,"↶ Rückgängig").click()
    expect(feld(harz,gerollt[0])).to_have_attribute("aria-pressed","false")
    assert not nass()
    for i in [1,2,3,4,6]:
        feld(harz,i).click()
    status("Trocken · Feld 5")
    wechsel(3)
    status("Grund offen · Stelle 4")
    status("Trocken · Feld 5")
    bild("blasen")
    for i in range(1,4):
        feld("Verbleibende Blasen",i).click()
    seite.get_by_role("textbox",name="Vollständigkeit der Decklage",exact=True).fill("100")
    seite.get_by_role("radio",name="Weil die Fehlstelle darunter bestehen bleiben kann").check()
    abgeben("Hier kannst du")
    seite.wait_for_timeout(600)
    seite.reload()
    status("Grund offen · Stelle 4")
    status("Trocken · Feld 5")
    bild("fehlstellen")
    wechsel(1)
    feld(grund,4).click()
    status("Grund vorbereitet")
    wechsel(2)
    griff.press("Enter")
    status("Alle sechs Felder gerollt")
    bild("saettigung")
    wechsel(3)
    status("Alle sechs Felder gerollt")
    status("Grund vorbereitet")
    abgeben("Das passt zusammen.")
    bild("decklage")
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
                pruefen(browser,f"http://127.0.0.1:{port}/lernen/lf10/spiele#lf10-praxis",width,args.bilder)
            browser.close()
    finally:
        server.terminate()
        server.wait()
