"""Die beiden Zeichnungen von LF13a bis LF17 im lokalen Export durchspielen.

Nach npm run export mit python3 -B scripts/qualitaet/dachdetails.py --bilder <neuer Ordner>.
Die Sollwerte sind feste Testdaten. Die Eingabe erfolgt ausschließlich über die Oberfläche.
"""
import argparse
from pathlib import Path
import shutil
import subprocess

from playwright.sync_api import expect, sync_playwright
from hauptbereiche import ROOT, SERVER
from regenplaene import foto, knopf


BEGRUENDUNG = {
    "lf13a": [
        "Auf die darunterliegende wasserführende Deckfläche",
        "Damit ihre Überdeckungen das Wasser kontrolliert weiterführen",
        "Damit Wasser seitlich um den Schornstein geführt wird",
    ],
    "lf13b": [
        "Die vollständige Eignung des Reetmaterials",
        "Weil eine passende Dicke eine falsche Anordnung nicht ausgleicht",
        "Eine richtig ausgerichtete Decklage braucht weiterhin die vorgesehene Befestigung",
    ],
    "lf14": [
        "Damit das zufließende Wasser den Einlauf erreicht",
        "Wasser kann an der Unterbrechung in den Aufbau gelangen",
        "Damit er seine zusätzliche Entwässerungsaufgabe erfüllen kann",
    ],
    "lf15": [
        "Wasser wird zur Anschlussseite an der Wand geführt",
        "Sie begrenzen den seitlichen Wasserweg entsprechend dem Detail",
        "Damit Wasser vor der Fassadenfläche abtropfen kann",
    ],
    "lf16": [
        "Weil der geplante Lastweg bis in die Tragkonstruktion reichen muss",
        "Der vollständige Befestigungs- und Lastabtragungsplan",
        "Der tatsächliche Jahresertrag einer PV-Anlage",
    ],
    "lf17": [
        "Weil der konkrete Zustand und die Funktion entscheidend sind",
        "Sitz, Anschlüsse, Wasserführung und vorgesehene Befestigung",
        "Weil Übergänge und Abfluss danach weiterhin fehlerhaft sein können",
    ],
}


def pruefen(browser, url, breite, bilder, feld, transfer, fehlerprobe):
    touch = breite <= 760
    seite = browser.new_page(viewport={"width": breite, "height": 940}, has_touch=True,
                              reduced_motion="reduce" if touch else "no-preference",
                              service_workers="block")
    seite.set_default_timeout(60000)
    fehler = []
    seite.on("pageerror", lambda e: fehler.append(str(e)))
    if touch:
        seite.add_init_script("localStorage.setItem('theme','dark');localStorage.setItem('schriftgroesse','130')")
    seite.goto(f"{url}/lernen/{feld}/spiele#{feld}-praxis")
    canvas = seite.locator("figure canvas").first
    canvas.wait_for()

    def bild(phase):
        seite.wait_for_timeout(450)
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

    def abstand():
        # Echte Klickflächen aus dem HTML über dem 3D-Modell prüfen.
        seite.wait_for_function('document.querySelector("figure [class*=viewport] button")')
        canvas.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        seite.wait_for_timeout(450)
        boxen = canvas.evaluate("""c=>{
            const r=c.getBoundingClientRect();
            const knoepfe=c.closest("figure").querySelectorAll("[class*=viewport] button");
            return [...knoepfe].map(e=>{
                const b=e.getBoundingClientRect();
                return [e.getAttribute("aria-label"),b.x-r.x,b.y-r.y,b.right-r.x,b.bottom-r.y,r.width,r.height];
            });
        }""")
        assert boxen, feld
        for i, a in enumerate(boxen):
            name, x, y, rechts, unten, w, h = a
            assert min(rechts-x, unten-y) >= 43.9, a
            assert min(x, y, w-rechts, h-unten) >= -1, a
            for b in boxen[:i]:
                assert rechts <= b[1] or unten <= b[2] or x >= b[3] or y >= b[4], (a, b)

    def punkt(name):
        taste = knopf(seite, name)
        vorher = taste.get_attribute("aria-pressed")
        if touch:
            taste.tap()
        else:
            taste.click()
        expect(taste).to_have_attribute("aria-pressed", "false" if vorher == "true" else "true")

    def waehlen(name, nummern):
        for i in nummern:
            punkt(f"{name} {i}")

    def nocke(i):
        punkt(f"Nocke {i} " + ("links" if i % 2 else "rechts"))

    def wert(i, zahl):
        seite.get_by_role("group", name="Meine Lösung", exact=True).get_by_role("textbox").nth(i).fill(str(zahl))

    def grund(i):
        seite.get_by_role("radio", name=BEGRUENDUNG[feld][i], exact=True).check()

    def ende():
        for _ in range(4):
            knopf(seite, "Einzelschritt →").click()
        seite.wait_for_function("document.querySelector('figure progress')?.value>=.999")

    if feld == "lf13a":
        legende = seite.get_by_role("checkbox", name="Zeichen und Farben erklären")
        legende.check()
        status("Die Striche neben dem Blech")
        legende.uncheck()
        wert(0, -1)
        status("Gib einen Wert von 20 bis 80")
        wert(0, 25)

    if feld == "lf13a" and fehlerprobe:
        wechsel(2)
        for i in (1, 2, 4, 5, 6):
            nocke(i)
        wechsel(3)
        wert(0, 2)
        grund(2)
        abgeben("Hier kannst du")
        status("Nocke 3 fehlt")
        status("Schürze zu kurz")
        ende()
        bild("lecks")
        wechsel(2)
        nocke(3)
        status("Alle sechs Nocken eingesetzt")
        knopf(seite, "↶ Rückgängig").click()
        status("Nocken fehlen · 3")
        seite.wait_for_timeout(700)
        seite.reload()
        status("Nocken fehlen · 3")
        wechsel(1)

    for plan in range(2 if transfer else 1):
        for j in range(3):
            print(breite, feld, plan+1, j+1, flush=True)
            abstand()
            if feld == "lf13a":
                if j == 0:
                    griff = seite.get_by_role("slider", name="Schürze ausziehen")
                    ziehen(griff, 0, 56)
                    expect(griff).not_to_have_attribute("aria-valuenow", "25")
                    griff.press("Home")
                    for _ in range((6, 8)[plan]):
                        griff.press("ArrowRight")
                    expect(griff).to_have_attribute("aria-valuenow", ("50", "60")[plan])
                elif j == 1:
                    for i in ([3] if fehlerprobe and not plan else range(1, 7)):
                        nocke(i)
                else:
                    wert(0, (2, 3)[plan])
            elif feld == "lf13b":
                if j == 0:
                    waehlen("Reetbund", [(1, 3, 5), (2, 4)][plan])
                elif j == 1:
                    waehlen("Reetfeld", range(1, 7))
                    wert(0, (30, 35)[plan])
                else:
                    wert(0, 0)
                    waehlen("Bindung", range(1, 4))
            elif feld == "lf14":
                if j == 0:
                    wert(0, (-2, 2)[plan])
                elif j == 1:
                    seite.get_by_role("slider", name="Manschette schließen").press("End")
                    wert(1, (150, 180)[plan])
                else:
                    wert(0, (10, 12)[plan])
                    if fehlerprobe:
                        ende()
                        status("Aufkantung erreicht")
                        bild(f"blockiert-{plan}")
                    punkt("Notüberlauf öffnen")
                    if fehlerprobe:
                        seite.wait_for_function("document.querySelector('figure progress')?.value===0")
            elif feld == "lf15":
                if j == 1:
                    punkt("Endstück links")
                    punkt("Endstück rechts")
                else:
                    wert(0, ((5, 7) if j == 0 else (30, 40))[plan])
            elif feld == "lf16":
                if j == 0:
                    waehlen("Dachhaken", (1, 3, 7, 9))
                else:
                    wert(0, ((40, 50) if j == 1 else (30, 35))[plan])
            elif j == 2:
                waehlen("Rinne Abschnitt", range(1, 4))
            else:
                waehlen(("Schaden markieren", "Ziegel ersetzen")[j], [(2, 6, 9), (1, 5, 7)][plan])

            abstand()
            grund(j)
            abgeben("Das passt zusammen.")
            if j == 2:
                ende()
                if feld == "lf14":
                    status("Unter der Aufkantung")
            if plan == 0:
                bild(f"{feld}-{j}")
            if j == 2 and feld == "lf13a" and plan == 0:
                seite.screenshot(path=bilder/f"{breite}-werkstatt.png")
            assert seite.evaluate("document.documentElement.scrollWidth <= innerWidth") and not fehler, fehler
            knopf(seite, "Nächster Auftrag →" if j < 2 else "Spiel abschließen").click()
        wiederholen = knopf(seite, "Diese Übung wiederholen")
        wiederholen.wait_for()
        if transfer and not plan:
            wiederholen.click()
    print(breite, feld, "OK", flush=True)
    seite.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--bilder", type=Path, required=True)
    parser.add_argument("--breiten", type=int, nargs="+", default=[390,1280,760])
    parser.add_argument("--felder", nargs="+", choices=list(BEGRUENDUNG), default=list(BEGRUENDUNG))
    parser.add_argument("--transfer", action="store_true", help="Auch den zweiten Plan bearbeiten")
    parser.add_argument("--fehlerprobe", action="store_true", help="Zunächst absichtlich falsch montieren")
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
                for feld in args.felder:
                    pruefen(browser, f"http://127.0.0.1:{port}", width, args.bilder,
                            feld, args.transfer, args.fehlerprobe)
            browser.close()
    finally:
        server.terminate()
        server.wait()
