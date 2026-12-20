"""Tastatur- und Layoutprobe der 16 Hauptbereiche im lokalen statischen Export.

Aufruf und Aussagegrenzen stehen in docs/bestandsaufnahme-024.md.
"""
import argparse
import json
from pathlib import Path
import shutil
import subprocess

from playwright.sync_api import Error, sync_playwright


# Absichtlich feste Ziele für den echten Regressionstest. Der Katalog soll auch
# bei leerem Lernprofil erreichbar sein, unabhängig von zuletzt gewählten Einheiten.
KATALOG = "?ansicht=uebersicht"
FAELLE = (
    ("/", "Lernfeld auswählen", "Deine Lernfelder"),
    ("/heute", "5 Minuten", None),
    ("/lernhilfe", "Standortcheck starten", "Eine Antwort auswählen"),
    ("/fortschritt", "Kompetenzübersicht", "Deine Prüfungsvorbereitung im Blick"),
    ("/lernen", "2. Lehrjahr", None),
    ("/grundlagen/mathe" + KATALOG, "Meter, Zentimeter", "Alle Mathe-Grundlagen"),
    ("/sprache/deutsch" + KATALOG, "Arbeitsaufträge genau lesen", "Alle Deutsch-Einheiten"),
    ("/sprache/englisch" + KATALOG, "Tools: die richtigen Werkzeuge", "Alle Englisch-Einheiten"),
    ("/fachbegriffe", "Abflussbeiwert", "KURZ ERKLÄRT"),
    ("/ueben", "Aufgaben starten", "Ein Schritt nach dem anderen."),
    ("/bildtraining" + KATALOG, "Flachdach und Ablauf", None),
    ("/zeichnen", "Mittelsenkrechte", "Zeichenwerkstatt"),
    ("/projekte" + KATALOG, "Baustellenauftrag bearbeiten", "Baustellenaufträge suchen"),
    ("/praxis", "Mit Erklärung lernen", "Praxisfälle mit Erklärung"),
    ("/pruefung", "App-Musterläufe", "Musterlauf starten"),
    ("/rechner", "Entwässerung", "Regenwasserabfluss"),
)
ROOT = Path(__file__).resolve().parents[2]
SERVER = """
const http = require('node:http');
const { createStaticHandler } = require('./electron/static-server');
const server = http.createServer(createStaticHandler(process.argv[1]));
server.listen(Number(process.argv[2]), '127.0.0.1', () => console.log(server.address().port));
"""


def probe(browser, basis, breite, nummer, bilder):
    route, aktion, ziel = FAELLE[nummer]
    farbe = "dark" if breite == 390 else "light"
    seite = browser.new_page(viewport={"width": breite, "height": 920}, color_scheme=farbe,
                             has_touch=breite < 1000, reduced_motion="reduce", service_workers="block")
    seite.set_default_timeout(6500)
    fehler = []
    ergebnis = {"route": route, "breite": breite, "aktion": aktion, "fehler": fehler}
    seite.on("pageerror", lambda e: fehler.append(str(e)))
    seite.add_init_script(f"localStorage.setItem('theme','{farbe}');localStorage.setItem('schriftgroesse','130');")

    def messen(phase):
        delta = seite.evaluate("document.documentElement.scrollWidth - innerWidth")
        if delta > 0:
            fehler.append(f"{phase} · Seite um {delta} Pixel zu breit")
        if bilder:
            seite.screenshot(path=bilder / f"{nummer+1:02d}-{breite}-{phase}.png")

    try:
        antwort = seite.goto(basis + route)
        if not antwort or antwort.status != 200:
            raise ValueError(f"Seite nicht erreichbar · {route}")
        inhalt = seite.locator("main")
        taste = inhalt.locator("button,a").filter(has_text=aktion).first
        taste.wait_for(state="visible")
        if route == "/pruefung":
            inhalt.get_by_text("Ein Fall. Alles hängt zusammen.", exact=True).wait_for()
        seite.evaluate("document.fonts.ready")
        seite.wait_for_timeout(350)
        ergebnis["load_ms"] = seite.evaluate("Math.round(performance.getEntriesByType('navigation')[0].loadEventEnd)")
        messen("Einstieg")
        seite.keyboard.press("Tab")
        if not seite.locator('a[href="#arbeitsflaeche"]:focus').count():
            raise ValueError("Erster Tab erreicht den Sprung zum Inhalt nicht")
        seite.keyboard.press("Enter")
        for tabs in range(1, 21):
            seite.keyboard.press("Tab")
            if taste.evaluate("e => e === document.activeElement"):
                ergebnis["tabs"] = tabs
                break
        else:
            raise ValueError("Ziel nach 20 Tab-Schritten unerreichbar")
        if not ziel and taste.get_attribute("aria-pressed") == "true":
            raise ValueError("Auswahl vor Test schon aktiv")
        seite.keyboard.press("Enter")
        if ziel:
            seite.wait_for_function(
                "text => document.querySelector('main')?.innerText.includes(text) || "
                "document.querySelector('main')?.innerText.includes('In einem anderen Fenster geöffnet')",
                arg=ziel)
        else:
            seite.wait_for_function("() => document.activeElement?.getAttribute('aria-pressed') === 'true'")
        seite.wait_for_timeout(300)
        messen("Danach")
        if "In einem anderen Fenster geöffnet" in inhalt.inner_text():
            fehler.append("Sperre trotz einzelnem Fenster")
        elif ziel and ziel not in inhalt.inner_text():
            fehler.append("Erwartete Zielansicht fehlt")
        elif not ziel and taste.get_attribute("aria-pressed") != "true":
            fehler.append("Auswahl nicht aktiv")
    except (Error, ValueError) as exc:
        fehler.append(str(exc).splitlines()[0])
    finally:
        seite.close()
    return ergebnis


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--export", type=Path, default=ROOT / "out")
    parser.add_argument("--port", type=int, default=0, help="Standard ist ein freier Port")
    parser.add_argument("--bilder", type=Path, help="Neuer lokaler Ausgabeordner außerhalb des Projekts")
    parser.add_argument("--chromium", default=shutil.which("chromium"))
    args = parser.parse_args()
    if not (args.export / "index.html").is_file():
        parser.error("Statischer Export fehlt. Zuerst npm run export ausführen.")
    if args.bilder:
        args.bilder.mkdir(parents=True, exist_ok=False)
    server = subprocess.Popen(["node", "-e", SERVER, str(args.export.resolve()), str(args.port)], cwd=ROOT,
                              stdout=subprocess.PIPE, text=True)
    try:
        port = server.stdout.readline().strip()
        if not port.isdecimal():
            raise RuntimeError("Lokaler Testserver konnte nicht starten")
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=args.chromium)
            fehlgeschlagen = 0
            for breite in (390, 760, 1280):
                for i in range(len(FAELLE)):
                    zeile = probe(browser, "http://127.0.0.1:" + port, breite, i, args.bilder)
                    print(json.dumps(zeile, ensure_ascii=False), flush=True)
                    fehlgeschlagen += bool(zeile["fehler"])
            browser.close()
            return int(fehlgeschlagen > 0)
    finally:
        server.terminate()
        server.wait()


if __name__ == "__main__":
    raise SystemExit(main())
