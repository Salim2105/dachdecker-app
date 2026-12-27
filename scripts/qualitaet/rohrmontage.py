"""Aufmaß und Rohrmontage über die 3D-Griffe im lokalen Export prüfen."""
import argparse
import math
from pathlib import Path
import shutil
import subprocess

from playwright.sync_api import expect, sync_playwright
from hauptbereiche import ROOT, SERVER
from regenplaene import BAUTEILE, knopf, foto, STAND


def pruefen(browser, url, breite, bilder):
    touch = breite < 1000
    seite = browser.new_page(viewport={"width": breite, "height": 970}, has_touch=True,
                              reduced_motion="reduce" if touch else "no-preference",
                              service_workers="block")
    seite.set_default_timeout(50000)
    fehler = []
    seite.on("pageerror", lambda e: fehler.append(str(e)))
    if touch:
        seite.add_init_script("localStorage.setItem('theme','dark');localStorage.setItem('schriftgroesse','130')")
    seite.goto(url)
    leinwand = seite.locator("figure canvas").first
    leinwand.wait_for()

    def bild(phase):
        foto(seite, bilder, f"{breite}-{phase}")

    def wechsel(i):
        seite.locator('nav[aria-label="Aufträge im Lernspiel"] button').nth(i-1).click()
        leinwand.wait_for()

    def mitte(elem):
        r = elem.bounding_box()
        return r["x"]+r["width"]/2, r["y"]+r["height"]/2

    def seitenweg():
        # Bei einer Führung nur längs der Verbindungslinie bleibt der Griff hier stehen.
        griff = knopf(seite, "Stutzen ansetzen am Modell")
        ziel = seite.locator("[data-montageziel]").first
        leinwand.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        seite.wait_for_timeout(900)
        x, y = mitte(griff)
        a, b = mitte(ziel)
        dx, dy = a-x, b-y
        laenge = math.hypot(dx, dy)
        weg = 44 if breite < 500 else 60
        mx, my = (x+a)/2, (y+b)/2
        qx, qy = mx+dy*weg/laenge, my-dx*weg/laenge
        cdp = seite.context.new_cdp_session(seite) if touch else None

        def bewegen(u, v, start=False):
            if cdp:
                cdp.send("Input.dispatchTouchEvent", {
                    "type": "touchStart" if start else "touchMove",
                    "touchPoints": [{"x": u, "y": v}],
                })
            else:
                seite.mouse.move(u, v, steps=1 if start else 5)
                if start:
                    seite.mouse.down()

        bewegen(x, y, True)
        bewegen(mx, my)
        seite.wait_for_timeout(950)
        vorher = mitte(griff)
        bild("heben")
        bewegen(qx, qy)
        seite.wait_for_timeout(950)
        nachher = mitte(griff)
        bild("quer")
        delta = math.dist(vorher, nachher)
        print(breite, "Querweg", weg, "Gemessen", round(delta, 2), flush=True)
        assert abs(delta - weg) < 3, (vorher, nachher, weg)
        assert math.dist(nachher, (qx, qy)) < 5
        bewegen(a, b)
        expect(ziel).to_have_attribute("data-treffer", "true")
        bewegen(x, y)
        expect(ziel).to_have_attribute("data-treffer", "false")
        if cdp:
            cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
            cdp.detach()
        else:
            seite.mouse.up()
        expect(griff).to_have_text("↺")
        expect(knopf(seite, "Stutzen ansetzen")).to_have_attribute("aria-pressed", "false")
        seite.wait_for_timeout(700)

    def ziehen(name, vorbei=False):
        griff = knopf(seite, name+" am Modell")
        griff.wait_for()
        ziel = seite.locator("[data-montageziel]").first
        ziel.wait_for()
        leinwand.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        seite.wait_for_timeout(900)
        x,y = mitte(griff)
        a,b = mitte(ziel)
        if vorbei:
            a = a - 85
            b = b - 45
        print(breite, name, round(x), round(y), round(a), round(b), flush=True)
        if touch:
            cdp = seite.context.new_cdp_session(seite)
            for i in range(9):
                cdp.send("Input.dispatchTouchEvent", {"type":"touchMove" if i else "touchStart",
                         "touchPoints":[{"x":x+(a-x)*i/8,"y":y+(b-y)*i/8}]})
            cdp.send("Input.dispatchTouchEvent", {"type":"touchEnd", "touchPoints":[]})
            cdp.detach()
        else:
            seite.mouse.move(x,y)
            seite.mouse.down()
            seite.mouse.move(a,b,steps=9)
            seite.mouse.up()
        seite.wait_for_timeout(850)
        if vorbei:
            expect(knopf(seite,name)).to_have_attribute("aria-pressed","false")
            seite.wait_for_function("""([el,x,y])=>{
              const r=el.getBoundingClientRect();
              return Math.hypot(r.x+r.width/2-x,r.y+r.height/2-y)<8
            }""",arg=[griff.element_handle(),x,y],timeout=20000)

    seite.get_by_role("radio", name="Waagerecht quer zur Traufe", exact=True).check()
    band=seite.get_by_role("slider",name="Maßband am Dach ausziehen")
    band.press("End")
    expect(band).to_have_attribute("aria-valuenow","8")
    expect(seite.get_by_role("textbox",name="Waagerechte Tiefe",exact=True)).to_have_value("0")
    bild("band")
    wechsel(6)
    expect(knopf(seite,"Stutzen ansetzen")).to_be_disabled()
    knopf(seite,"Referenz · Hilfe").click()
    seite.get_by_role("textbox",name="Stutzenposition",exact=True).fill("1,5")
    seite.get_by_role("radio",name="Nach unten zum Rohrbogen",exact=True).check()
    expect(knopf(seite, "Stutzen ansetzen")).to_be_disabled()
    for schritt in ("Startöffnung herstellen", "Kontur ausschneiden", "Kante entgraten"):
        knopf(seite, schritt).click()
    expect(knopf(seite, "Stutzen ansetzen")).to_be_enabled()
    bild("ablage")
    seitenweg()
    ziehen("Stutzen ansetzen",vorbei=True)
    ziehen("Stutzen ansetzen")
    knopf(seite,"Stutzen abnehmen").wait_for()
    bild("stutzen")
    wechsel(7)
    expect(knopf(seite,BAUTEILE[0])).to_be_disabled()
    knopf(seite,"Referenz · Hilfe").click()
    seite.get_by_role("slider", name="Schwenkwinkel", exact=True).fill("0")
    seite.get_by_role("slider", name="Montagetiefe", exact=True).fill("42")
    seite.get_by_role("radio",name="Muffe verbinden").check()
    seite.get_by_role("textbox",name="Fallrohrlänge im Modell").fill("3")
    seite.get_by_role("textbox",name="Abweichung vom Lot").fill("0")
    bild("teile")
    for name in BAUTEILE:
        ziehen(name, vorbei=True)
        ziehen(name)
    knopf(seite,"Untere Schelle abnehmen").wait_for()
    bild("montiert")
    knopf(seite,"Detail").click()
    seite.wait_for_timeout(1600)
    bild("detail")
    seite.reload()
    knopf(seite,"Untere Schelle abnehmen").wait_for()
    knopf(seite,"Oberen Bogen abnehmen").click()
    expect(knopf(seite,"Fallrohr einhängen")).to_be_disabled()
    seite.get_by_role("button",name="Rückgängig").click()
    knopf(seite,"Untere Schelle abnehmen").wait_for()
    seite.wait_for_timeout(500)
    stand=seite.evaluate(STAND,False)
    assert stand["antworten"]["lf07-regen-7"]["werte"]["bauteile"]=="31"
    assert seite.evaluate("document.documentElement.scrollWidth <= innerWidth") and not fehler, fehler
    print(breite,"OK",flush=True)
    seite.close()


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--bilder",type=Path,required=True)
    parser.add_argument("--breiten",type=int,nargs="+",default=[1420,390,760])
    args=parser.parse_args()
    args.bilder.mkdir(parents=True,exist_ok=False)
    server=subprocess.Popen(["node","-e",SERVER,str(ROOT/"out"),"0"],cwd=ROOT,
                            stdout=subprocess.PIPE,text=True)
    try:
        port=server.stdout.readline().strip()
        assert port.isdecimal()
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=shutil.which("chromium"),
                                       args=["--enable-unsafe-swiftshader","--use-angle=swiftshader"])
            for width in args.breiten:
                pruefen(browser,f"http://127.0.0.1:{port}/lernen/lf07/spiele#lf07-regen",width,args.bilder)
            browser.close()
    finally:
        server.terminate()
        server.wait()
