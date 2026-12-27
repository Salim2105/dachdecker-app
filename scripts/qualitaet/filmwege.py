"""Alle Kursfilme mit demselben lokalen Testclip im Chromium-Export öffnen.

Prüft ID, Lernziel, Aufgabenkarte, Rückweg und Überlauf mit simuliertem
Mac-Zugriff. Die inhaltliche Sichtung der Originale bleibt separat.
"""
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright, expect
from hauptbereiche import ROOT, SERVER

sys.path.insert(0, str(ROOT / "scripts"))
from test_lernvideos import muster, ID


def probe(browser, port, material, kurse):
    anzahl = 0
    fehler = []
    for i, (lf, einheiten) in enumerate(kurse.items()):
        breite = (390, 760, 1280, 1680)[i % 4]
        p = browser.new_page(viewport={"width": breite, "height": 950}, service_workers="block",
                             reduced_motion="reduce", has_touch=breite <= 760)
        p.on("pageerror", lambda e: fehler.append(str(e)))
        p.add_init_script('window.dachdeckerDesktop={platform:"darwin"}')
        if breite <= 760:
            p.add_init_script("localStorage.setItem('theme','dark');localStorage.setItem('schriftgroesse','130')")
        videos = []
        for n, (eid, info) in enumerate(einheiten.items(), 1):
            kennung = str(n).zfill(24)
            basis = f"/__lernvideo/{lf}/{kennung}"
            videos.append(dict(lernfeldId=lf, id=kennung, einheitId=eid, kapitelId=info["kapitel"],
                               titel=eid, beschreibung="Test", dauer=2, videopfad=basis+".mp4",
                               vorschaubild=basis+".jpg", untertitelpfad=basis+".vtt"))

        def antwort(route):
            ext = Path(urlparse(route.request.url).path).suffix
            if ext == ".json":
                route.fulfill(json=dict(version=1, lernfeldId=lf, videos=videos))
            else:
                route.fulfill(path=material / (ID+ext))

        p.route("**/__lernvideo/**", antwort)
        p.goto(f"http://127.0.0.1:{port}/lernen/{lf}?ansicht=uebersicht#lernvideos")
        karten = p.locator('#lernvideos ol[aria-label="Kurzfilme"] > li > button')
        expect(karten).to_have_count(len(videos), timeout=20000)
        training = p.get_by_role("region", name="Film und Übung")
        for n, (eid, info) in enumerate(einheiten.items()):
            karten.nth(n).evaluate("button=>button.click()")
            expect(training.locator("strong").first).to_have_text(info["lernziel"])
            training.get_by_text("Film anhalten und üben", exact=True).evaluate("button=>button.click()")
            expect(training.locator("h3").first).to_have_text(info["uebung"])
            expect(p.get_by_text("Passenden Lerninhalt öffnen", exact=True)).to_have_attribute("href", f"/lernen/{lf}#{eid}")
            assert p.evaluate("document.documentElement.scrollWidth <= innerWidth"), eid
            anzahl += 1
        print(lf, breite, len(einheiten), "OK", flush=True)
        p.close()
    assert anzahl == 402 and not fehler, (anzahl, fehler)
    print("402 Kurswege im simulierten Player geprüft.")


if __name__ == "__main__":
    ziele = json.loads(subprocess.check_output(["node", "scripts/academy_medienziele.mjs"], cwd=ROOT))
    with tempfile.TemporaryDirectory() as tmp:
        material = muster(Path(tmp), True)
        server = subprocess.Popen(["node", "-e", SERVER, str(ROOT / "out"), "0"], cwd=ROOT,
                                  stdout=subprocess.PIPE, text=True)
        try:
            with sync_playwright() as pw:
                browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
                probe(browser, int(server.stdout.readline()), material, ziele["kurse"])
                browser.close()
        finally:
            server.terminate()
            server.wait()
