"""LF7 im lokalen Export durchspielen. Alle Eingaben laufen über die Oberfläche.

Zuerst npm run export, dann python3 -B scripts/qualitaet/regenplaene.py.
Optional --bilder mit einem neuen Ordner für Bildschirmfotos.
Die Probe prüft Bedienung und Konsistenz mit der ausgelieferten Definition.
Eine unabhängige fachliche Prüfung der Planwerte bleibt erforderlich.
"""
import argparse
from pathlib import Path
import shutil
import subprocess
from time import monotonic

from playwright.sync_api import expect, sync_playwright
from hauptbereiche import ROOT, SERVER


# Das frische Browserprofil speichert die mitgelieferte Spieldefinition.
# Nur lesen. Weder Antworten noch Lernfortschritt über IndexedDB setzen.
STAND = """async fertig => {
    const db = await new Promise((ok, fehler) => {
        const anfrage = indexedDB.open('dachdecker-lernwerkstatt');
        anfrage.onerror = () => fehler(anfrage.error);
        anfrage.onsuccess = () => ok(anfrage.result);
    });
    try {
        const stand = await new Promise((ok, fehler) => {
            const anfrage = db.transaction('strings', 'readonly').objectStore('strings')
                .get('lernspiel-stand-lf07-regen-v1');
            anfrage.onerror = () => fehler(anfrage.error);
            anfrage.onsuccess = () => ok(anfrage.result);
        });
        if (!stand) return false;
        const s = JSON.parse(stand);
        return fertig && !s.abgeschlossenAm ? false : s;
    } finally { db.close(); }
}"""

BAUTEILE = (
    "Oberen Bogen einsetzen", "Unteren Bogen einsetzen", "Fallrohr einhängen",
    "Obere Schelle schließen", "Untere Schelle schließen",
)


def knopf(bereich, name):
    return bereich.get_by_role("button", name=name, exact=True)


def eingabe(seite, feld, wert):
    art, name = feld["steuerung"], feld["label"]
    formular = seite.get_by_role("group", name="Meine Lösung", exact=True)
    if feld["id"] == "schnitt":
        for schritt in ("Startöffnung herstellen", "Kontur ausschneiden", "Kante entgraten"):
            knopf(formular, schritt).click()
    elif feld["id"] in ("schwenk", "ausladung"):
        regler = formular.get_by_role("slider", name=name, exact=True)
        regler.fill(str(wert))
        expect(regler).to_have_value(str(wert))
    elif art == "regler":
        formular.get_by_role("textbox", name=name, exact=True).fill(str(wert).replace(".", ","))
    elif art == "auswahl":
        gruppe = formular.get_by_role("group", name=name, exact=True)
        gruppe.get_by_role("radio", name=feld["optionen"][wert - 1], exact=True).check()
    elif art == "folge":
        for ziffer in str(wert):
            knopf(formular, feld["optionen"][int(ziffer) - 1]).click()
    elif feld["id"] == "ansetzen" and art == "schalter":
        if wert != feld["start"]:
            knopf(formular, "Stutzen ansetzen").click()
    elif feld["id"] == "bauteile" and art == "maske":
        # Solange beide Bögen fehlen, darf kein Fallrohr am Profil schweben.
        expect(knopf(formular, "Fallrohr einhängen")).to_be_disabled()
        for bit, teil in enumerate(BAUTEILE):
            if (wert ^ feld["start"]) & (1 << bit):
                knopf(formular, teil).click()
        # Beim Ausbau des unteren Bogens müssen Rohr und Schellen mit zurück.
        knopf(formular, "Unteren Bogen abnehmen").click()
        for teil in BAUTEILE[2:]:
            expect(knopf(formular, teil)).to_be_disabled()
        for teil in BAUTEILE[1:]:
            knopf(formular, teil).click()
    else:
        raise ValueError(f"Unbekannte LF7-Bedienung bei {feld['id']} ({art})")


def foto(seite, bilder, phase):
    if bilder:
        canvas = seite.locator("figure canvas").first
        canvas.evaluate("e => e.scrollIntoView({block:'center',behavior:'instant'})")
        seite.wait_for_timeout(650)
        canvas.screenshot(path=bilder / f"{phase}.png")


def regenprobe(seite, plan, bilder):
    # Die eigene fehlerfreie Anlage und den unabhängigen Störfall durchlaufen.
    def starten():
        seite.get_by_role("button", name="Regenprobe starten").click()
        # Erst am Ende ist die Diagnose bedienbar. Unter Software-WebGL
        # können einzelne Bilder wesentlich länger als im Modell dauern.
        beginn = monotonic()
        for prozent in (25, 50, 75, 100):
            seite.wait_for_function(
                "ziel => document.querySelector('figure progress')?.value >= ziel",
                arg=prozent / 100,
                timeout=60000,
            )
            print(f"Regenprobe {prozent} % nach {monotonic()-beginn:.1f} s", flush=True)

    starten()
    knopf(seite, "Alles in Ordnung").click()
    seite.get_by_text("Richtig. Deine Anlage entspricht dem Plan.", exact=False).wait_for()
    knopf(seite, f"Stelle {plan+1}").click()
    starten()
    seite.get_by_text(f"Der Wasserweg ist an Stelle {plan+1} behindert. Wähle",exact=False).wait_for()
    foto(seite, bilder, f"plan-{plan}-laub")
    knopf(seite, "Störfall üben").click()
    seite.get_by_text("Lass die Regenprobe bis zum Ende laufen.", exact=False).wait_for()
    starten()
    foto(seite, bilder, f"plan-{plan}-stoerfall")


def pruefen(browser, url, bilder, fassung):
    seite = browser.new_page(viewport={"width": 1420, "height": 900}, reduced_motion="reduce",
                             service_workers="block")
    seite.set_default_timeout(60000)
    fehler = []
    seite.on("pageerror", lambda e: fehler.append(str(e)))
    seite.goto(url)
    seite.locator("figure canvas").first.wait_for()
    katalog = seite.wait_for_function(STAND, arg=False).json_value()["definition"]
    if katalog["version"] != fassung:
        raise AssertionError(f"Aufgabenfassung {katalog['version']} statt {fassung}. Statischen Export prüfen.")
    auftraege = katalog["auftraege"]
    if katalog["id"] != "lf07-regen" or len(auftraege) != 8 or any(len(a["varianten"]) != 3 for a in auftraege):
        raise AssertionError("Erwartet werden acht Aufträge mit jeweils drei Varianten")
    print(f"LF7 · Aufgabenfassung {katalog['version']}", flush=True)
    for plan in range(1, 4):
        for nummer, auftrag in enumerate(auftraege, 1):
            variante = auftrag["varianten"][plan - 1]
            print(f"Plan {plan}, Auftrag {nummer} · {variante['titel']}", flush=True)
            seite.get_by_role("heading", name=variante["titel"], exact=True).wait_for()
            seite.locator("figure canvas").first.wait_for()
            if nummer == 8:
                regenprobe(seite, plan, bilder)
            if nummer == 7 and plan == 1 and fassung >= 5:
                schwenk = seite.get_by_role("slider", name="Schwenkwinkel", exact=True)
                tiefe = seite.get_by_role("slider", name="Montagetiefe", exact=True)
                schwenk.fill("40")
                tiefe.fill("65")
                schwenk.fill("-40")
                expect(schwenk).to_have_value("40")
                seite.get_by_text("Stopp an der Wand.", exact=False).wait_for()
                tiefe.fill("40")
                schwenk.fill("-40")
                expect(schwenk).to_have_value("-40")
            for feld in variante["felder"]:
                if nummer == 6 and fassung >= 4 and feld["id"] == "stutzen":
                    # Die drei Zeichnungen geben den Abstand von rechts vor.
                    griff = seite.get_by_role("slider", name="Bandgriff an der Rinne")
                    griff.press("Home")
                    dm = (15, 10, 20)[plan - 1]
                    for _ in range(dm // 5):
                        griff.press("PageUp")
                    expect(griff).to_have_attribute("aria-valuenow", str(dm))
                    knopf(seite, "Achse anzeichnen").click()
                    x = seite.get_by_role("textbox", name="Stutzenposition", exact=True).input_value()
                    assert float(x.replace(",", ".")) == feld["zielVon"]
                else:
                    eingabe(seite, feld, feld["zielVon"])
            if nummer == 4:
                gefaelle = next(f for f in variante["felder"] if f["id"] == "gefaelle")
                eingabe(seite, gefaelle, gefaelle["min"])
                knopf(seite, "Lösung prüfen").click()
                seite.get_by_role("heading", name="Hier kannst du nachbessern.", exact=True).wait_for()
                knopf(seite, "Meine Lösung verbessern").click()
                eingabe(seite, gefaelle, gefaelle["zielVon"])
            if plan == 1:
                foto(seite, bilder, f"auftrag-{nummer}")
            knopf(seite, "Lösung prüfen").click()
            seite.get_by_role("heading", name="Das passt zusammen.", exact=True).wait_for()
            knopf(seite, "Nächster Auftrag →" if nummer < 8 else "Spiel abschließen").click()
            if fehler:
                raise RuntimeError(fehler)
        seite.get_by_role("heading", name="Regenprobe abgeschlossen", exact=True).wait_for()
        stand = seite.wait_for_function(STAND, arg=True).json_value()
        if stand["variante"] != plan - 1:
            raise AssertionError("Falscher Plan im gespeicherten Stand")
        for nummer, auftrag in enumerate(auftraege, 1):
            verlauf = stand["abgaben"][auftrag["id"]]
            richtig = [a["ergebnis"]["richtig"] for a in verlauf]
            if richtig != ([False, True] if nummer == 4 else [True]):
                raise AssertionError(f"Auftrag {nummer} · unerwartete Abgaben {richtig}")
        if plan < 3:
            knopf(seite, "Diese Übung wiederholen").click()
    if fehler:
        raise RuntimeError(fehler)
    print("24 Aufträge gelöst, 3 Gefällefehler korrigiert, 3 vollständige Abgabeverläufe bestätigt.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--export", type=Path, default=ROOT / "out")
    parser.add_argument("--fassung", type=int, default=5, help="Erwartete LF7-Aufgabenfassung im Export")
    parser.add_argument("--chromium", default=shutil.which("chromium"))
    parser.add_argument("--bilder", type=Path, help="Neuer lokaler Ausgabeordner")
    args = parser.parse_args()
    if not (args.export / "index.html").is_file():
        parser.error("Statischer Export fehlt. Zuerst npm run export ausführen.")
    if args.bilder:
        args.bilder.mkdir(parents=True, exist_ok=False)
    server = subprocess.Popen(["node", "-e", SERVER, str(args.export.resolve()), "0"], cwd=ROOT,
                              stdout=subprocess.PIPE, text=True)
    try:
        port = server.stdout.readline().strip()
        if not port.isdecimal():
            raise RuntimeError("Lokaler Testserver konnte nicht starten")
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=args.chromium,
                                         args=["--enable-unsafe-swiftshader", "--use-angle=swiftshader"])
            try:
                pruefen(browser, f"http://127.0.0.1:{port}/lernen/lf07/spiele#lf07-regen", args.bilder, args.fassung)
            finally:
                browser.close()
    finally:
        server.terminate()
        server.wait()


if __name__ == "__main__":
    main()
