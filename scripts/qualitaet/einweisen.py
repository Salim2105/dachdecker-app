"""LF1 mit beiden Reihenfolgen, zwei Hindernissen und anschließender Korrektur testen."""
import argparse
from pathlib import Path
import re
import shutil
import subprocess

from playwright.sync_api import expect, sync_playwright
from hauptbereiche import ROOT, SERVER


def fahren(browser, url, breite, bilder, ersatz):
    seite = browser.new_page(viewport={"width": breite, "height": 940}, has_touch=True,
                              reduced_motion="reduce" if breite < 800 else "no-preference",
                              service_workers="block")
    seite.set_default_timeout(60000)
    fehler = []
    seite.on("pageerror", lambda e: fehler.append(str(e)))
    if breite < 800:
        seite.add_init_script("localStorage.setItem('theme','dark');localStorage.setItem('schriftgroesse','130')")
    if ersatz:
        seite.add_init_script("""const alt=HTMLCanvasElement.prototype.getContext;
            HTMLCanvasElement.prototype.getContext=function(art,...rest){
            return art.startsWith('webgl') ? null : alt.call(this,art,...rest)}""")
    seite.goto(url)
    buehne = seite.locator('figure svg[role="img"]' if ersatz else "figure canvas").first
    buehne.wait_for()
    gruppe = seite.get_by_role("group", name="Meine Lösung", exact=True)
    test = seite.get_by_role("region", name="Baustellenverkehr einweisen")
    balken = seite.locator("figure progress")

    def knopf(name):
        return seite.get_by_role("button", name=name, exact=True)

    def foto(phase):
        buehne.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        seite.wait_for_timeout(600)
        buehne.screenshot(path=bilder / f"{breite}-{phase}.png")

    def setzen(teil, platz):
        gruppe.get_by_role("button", name=teil, exact=True).click()
        gruppe.get_by_role("button", name=re.compile("^"+platz+" *Markierung")).click()

    def warten(name):
        knopf(name).wait_for()
        seite.wait_for_timeout(500)
        assert balken.evaluate("e=>e.value") == .5
        knopf(name).click()
        seite.wait_for_function("document.querySelector('figure progress')?.value===1")

    setzen("Ziegelpalette", "C")
    setzen("Dämmstoffpalette", "B")
    seite.get_by_role("combobox", name="Ablauftempo").select_option("1.5")
    knopf("Lieferwagen zuerst").click()
    warten("Person freigeben")
    expect(test).to_contain_text("Lieferwagen stoppt vor dem Hindernis")
    expect(test).to_contain_text("Person stoppt vor dem Hindernis")
    foto("blockiert")
    setzen("Ziegelpalette", "A")
    setzen("Dämmstoffpalette", "D")
    expect(knopf("Person zuerst")).to_be_enabled()
    assert balken.evaluate("e=>e.value") == 0
    knopf("Person zuerst").click()
    warten("Lieferwagen freigeben")
    expect(test).to_contain_text("Lieferwagen steht an der Haltelinie")
    expect(test).to_contain_text("Person hat den Weg zurückgelegt")
    foto("frei")
    seite.get_by_role("button", name=re.compile("Automatischer Durchlauf")).click()
    seite.wait_for_function("document.querySelector('figure progress')?.value>0 && document.querySelector('figure progress')?.value<1")
    seite.get_by_role("button", name=re.compile("Pause")).first.click()
    seite.wait_for_timeout(400)
    zeit = balken.evaluate("e=>e.value")
    seite.wait_for_timeout(500)
    assert zeit == balken.evaluate("e=>e.value") < 1
    seite.get_by_role("button", name="▶ Weiter", exact=True).click()
    seite.wait_for_function("document.querySelector('figure progress')?.value===1")
    if ersatz:
        seite.locator('[data-verkehr="draufsicht"]').wait_for()
    assert seite.evaluate("document.documentElement.scrollWidth <= innerWidth") and not fehler, fehler
    print(breite, "Draufsicht" if ersatz else "3D", "OK", flush=True)
    seite.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--bilder", type=Path, required=True)
    parser.add_argument("--export", type=Path, default=ROOT / "out")
    parser.add_argument("--breiten", type=int, nargs="+", default=[1280,390,760])
    parser.add_argument("--ersatz", action="store_true")
    args = parser.parse_args()
    args.bilder.mkdir(parents=True, exist_ok=False)
    server = subprocess.Popen(["node","-e",SERVER,str(args.export.resolve()),"0"],cwd=ROOT,
                              stdout=subprocess.PIPE,text=True)
    try:
        port = server.stdout.readline().strip()
        assert port.isdecimal()
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=shutil.which("chromium"),
                                         args=["--enable-unsafe-swiftshader","--use-angle=swiftshader"])
            for width in args.breiten:
                fahren(browser,f"http://127.0.0.1:{port}/lernen/lf01/spiele#lf01-baustelle",width,args.bilder,args.ersatz)
            browser.close()
    finally:
        server.terminate()
        server.wait()
