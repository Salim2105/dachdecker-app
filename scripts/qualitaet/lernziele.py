"""Kurslinks gegen den aktuellen Export der Abdeckungsmatrix prüfen."""
import argparse
import json
from pathlib import Path
import re
import shutil
import subprocess

from playwright.sync_api import expect, sync_playwright
from hauptbereiche import ROOT, SERVER


def pruefen(browser, url, breite, bilder, matrix):
    seite = browser.new_page(viewport={"width": breite, "height": 940}, has_touch=breite <= 760,
                             reduced_motion="reduce", service_workers="block")
    seite.set_default_timeout(60000)
    fehler = []
    seite.on("pageerror", lambda e: fehler.append(str(e)))
    bereich = seite.locator("details").filter(has=seite.locator("summary", has_text="Passend zu diesem Thema"))
    links = 0
    for einheit in matrix:
        if not einheit["Lernspiele"]:
            continue
        seite.goto(url + einheit["Kurs"])
        seite.get_by_role("heading", name=einheit["Titel"], exact=True).first.wait_for()
        if not bereich.evaluate("e => e.open"):
            bereich.locator("summary").click()
        ziele = re.findall(r"\((/lernen/[^)]+)\)", einheit["Lernspiele"])
        assert ziele
        karten = bereich.locator('a[href*="/spiele#lf"]')
        expect(karten).to_have_count(len(ziele))
        for ziel in ziele:
            expect(bereich.locator(f'a[href="{ziel}"]')).to_be_visible()
            links += 1
        texte = " ".join(karten.all_inner_texts())
        for titel in einheit["Aufträge mit eigenem Lernnachweis"].split(" | "):
            if titel:
                assert titel in texte, (einheit["Einheit"], titel, texte)
            else:
                assert "vertiefung" in texte.lower()
        assert seite.evaluate("document.documentElement.scrollWidth <= innerWidth"), einheit["Einheit"]
    print(breite, links, "Kurslinks geprüft", flush=True)

    kurs = "/lernen/lf05#lf05-l03-e01"
    seite.goto(url + kurs)
    bereich.locator("summary").click()
    spiel = bereich.locator('a[href="/lernen/lf05/spiele#lf05-praxis"]')
    spiel.evaluate("e => e.scrollIntoView({block: 'center', behavior: 'instant'})")
    spiel.click(trial=True)
    spiel.screenshot(path=bilder / f"{breite}-kurs.png")
    spiel.click()
    seite.locator('nav[aria-label="Aufträge im Lernspiel"] button').nth(2).click()
    hoehe = seite.get_by_role("slider", name="Abstand zur Kontaktfläche am Modell")
    hoehe.wait_for()
    for _ in range(6):
        hoehe.press("ArrowUp")
    expect(hoehe).to_have_attribute("aria-valuenow", "30")
    seite.get_by_role("radio", name="Er vermeidet den direkten Feuchtekontakt an dieser Stelle").check()
    seite.get_by_role("button", name="Lösung prüfen", exact=True).click()
    ergebnis = seite.get_by_role("status", name="Rückmeldung zu deinem Auftrag")
    expect(ergebnis).to_contain_text("Das passt zusammen.", timeout=30000)
    rueckweg = ergebnis.locator("a")
    expect(rueckweg).to_have_attribute("href", kurs)
    ergebnis.evaluate("e => e.scrollIntoView({block: 'center', behavior: 'instant'})")
    ergebnis.screenshot(path=bilder / f"{breite}-ergebnis.png")
    rueckweg.click()
    seite.get_by_role("heading", name="Feuchte zuerst konstruktiv vermeiden", exact=True).first.wait_for()
    assert not fehler, fehler
    print(breite, "LF5 vom Kurs zum Auftrag und zurück", flush=True)
    seite.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--matrix", type=Path, required=True)
    parser.add_argument("--bilder", type=Path, required=True)
    parser.add_argument("--breiten", type=int, nargs="+", default=[390, 1280])
    args = parser.parse_args()
    args.bilder.mkdir(parents=True, exist_ok=False)
    daten = json.loads(args.matrix.read_text())
    server = subprocess.Popen(["node", "-e", SERVER, str(ROOT/"out"), "0"], cwd=ROOT,
                              stdout=subprocess.PIPE, text=True)
    try:
        port = server.stdout.readline().strip()
        assert port.isdecimal()
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=shutil.which("chromium"),
                                         args=["--enable-unsafe-swiftshader", "--use-angle=swiftshader"])
            for width in args.breiten:
                pruefen(browser, f"http://127.0.0.1:{port}", width, args.bilder, daten)
            browser.close()
    finally:
        server.terminate()
        server.wait()
