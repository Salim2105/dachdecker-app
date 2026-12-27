"""Nur synthetische Bibliotheken. Kein Zugriff auf die persönliche Mac-Ablage."""
import contextlib
import csv
import io
import json
from pathlib import Path
import shutil
import stat
import subprocess
import tempfile
import unittest
import zipfile

import lernvideos as m


ID = "7"*24
FASSUNG = "f"*24
EID = "lf07-k01-e01"


def muster(root, echt=False):
    feld = root / "lf07"
    ordner = feld / FASSUNG
    ordner.mkdir(parents=True)
    datei = ordner / (ID+".mp4")
    bild = ordner / (ID+".jpg")
    if echt:
        subprocess.run(["ffmpeg", "-v", "error", "-f", "lavfi", "-i", "color=s=1920x1080:r=10:c=blue",
                        "-f", "lavfi", "-i", "sine=frequency=220", "-t", "2", "-c:v", "libx264",
                        "-threads", "1", "-preset", "ultrafast", "-c:a", "aac", str(datei)], check=True)
        subprocess.run(["ffmpeg", "-v", "error", "-i", str(datei), "-frames:v", "1", str(bild)], check=True)
    else:
        datei.write_bytes(b"0000ftypisom")
        bild.write_bytes(b"\xff\xd8\xff"+b"x"*36+b"\xff\xd9")
    (ordner / (ID+".vtt")).write_text("WEBVTT\n\n00:00.000 --> 00:01.000\nTest\n")
    prefix = "/__lernvideo/lf07/" + ID
    v = dict(id=ID, lernfeldId="lf07", titel="Probe", beschreibung="Modell", dauer=2,
             kapitelId="lf07-k01", einheitId=EID, quellDatei=datei.name, bytes=datei.stat().st_size,
             geaendertAm=42, videopfad=prefix+".mp4", vorschaubild=prefix+".jpg", untertitelpfad=prefix+".vtt")
    m.schreibe(feld/"katalog.json", dict(version=1, fassung=FASSUNG, lernfeldId="lf07",
                                      quellOrdner=str(ordner.resolve()), videos=[v]))
    return ordner


class BibliothekTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.ziele = m.ziele_laden()

    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.ziel = Path(tmp.name)
        self.root = self.ziel/"Lernvideos"
        self.ordner = muster(self.root)
        aus = contextlib.redirect_stdout(io.StringIO())
        aus.__enter__()
        self.addCleanup(aus.__exit__, None, None, None)

    def neu(self, aktion, **kw):
        vorher = set(self.ziel.glob("Academy-Privat-*"))
        status = m.durchlauf(kw.pop("quelle", self.root), self.ziel, self.ziele, aktion, **kw)
        [ziel] = set(self.ziel.glob("Academy-Privat-*")) - vorher
        return status, ziel

    def aendern(self, **kw):
        kat = self.root/"lf07/katalog.json"
        s = json.loads(kat.read_bytes())
        s["videos"][0].update(**kw)
        kat.write_text(json.dumps(s))

    def test_sicherung_und_import(self):
        (self.root/"kopie.mp4").write_bytes((self.ordner/(ID+".mp4")).read_bytes())
        (self.root/"install.sh").write_bytes(b"Kein Programm starten")
        with m.quelle(self.root) as src:
            vorher = src.summen
        code, ordner = self.neu("sichern")
        self.assertEqual(code, 0)
        with m.quelle(ordner/"Lernvideos.zip") as src:
            self.assertEqual(vorher, src.summen)
        code, ziel = self.neu("importieren", quelle=ordner/"Lernvideos.zip", vergleich=self.root)
        self.assertEqual(code, 0)
        neu = ziel/"Lernvideos"
        self.assertTrue((neu/"academy-import.json").is_file())
        self.assertEqual(len(list(neu.rglob("*.mp4"))), 2)
        self.assertFalse((neu/"install.sh").exists())
        self.assertNotIn(ID, (ziel/"Ergebnis.json").read_text())
        with (ziel/"Einheiten.csv").open(encoding="utf-8-sig") as f:
            self.assertEqual(len(list(csv.reader(f, delimiter=";"))), 403)
        with m.quelle(self.root) as src:
            self.assertEqual(vorher, src.summen)
        with m.quelle(neu) as src:
            self.assertEqual(m.pruefen(src, self.ziele)[0]["fehler"], [])
        subprocess.run(["node", str(Path(__file__).parent / "qualitaet/videobibliothek.mjs"), str(neu)],
                       check=True, timeout=30)
        self.assertNotEqual(self.neu("sichern")[1], ordner)

    def test_finder_zip(self):
        zip_pfad = self.ziel/"Finder.zip"
        with zipfile.ZipFile(zip_pfad, "x") as z:
            for n in self.root.rglob("*"):
                z.write(n, n.relative_to(self.ziel))
            z.writestr("__MACOSX/._beispiel.mp4", b"resource")
        code, ziel = self.neu("pruefen", quelle=zip_pfad, vergleich=self.root)
        self.assertEqual(code, 0)
        self.assertTrue(json.loads((ziel/"Ergebnis.json").read_bytes())["identischerMedienbestand"])

    def test_abweichung_stoppt_import(self):
        _, ordner = self.neu("sichern")
        (self.root/"extra.mp4").write_bytes(b"x")
        status, ziel = self.neu("importieren", vergleich=ordner/"Lernvideos.zip")
        self.assertEqual(status, 2)
        self.assertFalse((ziel/"Lernvideos").exists())

    def test_kapitel_und_ziel(self):
        self.aendern(kapitelId="lf07-k02")
        self.assertEqual(self.neu("importieren")[0], 2)
        self.aendern(kapitelId="lf07-k01", einheitId=None)
        _, ziel = self.neu("pruefen")
        self.assertEqual(json.loads((ziel/"Ergebnis.json").read_bytes())["einheitenMitVerweis"], 0)

    def test_beschaedigte_medien(self):
        for ext, defekt in [("jpg",b"kaputt"),("vtt",b"WEBVTT\n\n00:00.000 --> 00:05.000\nProbe\n"),
                            ("mp4",b"gekuerzt")]:
            p = self.ordner/(ID+"."+ext)
            original = p.read_bytes()
            p.write_bytes(defekt)
            status, ziel = self.neu("importieren")
            self.assertEqual(status, 2)
            self.assertFalse((ziel/"Lernvideos").exists())
            p.write_bytes(original)

    def test_filmsichtung(self):
        e = self.ziele["kurse"]["lf07"][EID]
        self.assertTrue(m.textbezug(e, {"titel":"", "beschreibung":""}, e["titel"].encode())["untertitel"])
        self.assertEqual(m.textbezug(e, {"titel":"", "beschreibung":""}, b"WEBVTT")["untertitel"], [])
        key = f"lernvideo-praxis-lf07-{ID}-{EID}-v{e['uebungsversion']}"
        stand = self.ziel / "Privat.zip"
        daten = {key: json.dumps(dict(stelle=1.5, ergebnis="ueben", urteil="pruefen"))}
        with zipfile.ZipFile(stand, "x") as z:
            z.writestr("sicherung.json", json.dumps(dict(app="dachdecker-lernstand", version=2, daten=daten)))
        status, ziel = self.neu("pruefen", stand=stand)
        self.assertEqual(status, 0)
        with (ziel/"Filmsichtung.csv").open(encoding="utf-8-sig") as f:
            [zeile] = list(csv.DictReader(f, delimiter=";"))
            self.assertEqual(zeile["Sichtung"], "Zuordnung prüfen")
            self.assertEqual(zeile["Szene in s"], "1.5")
        zahlen = (ziel/"Ergebnis.json").read_text()
        self.assertNotIn(ID, zahlen)
        self.assertNotIn("ueben", zahlen)
        self.assertEqual(json.loads(zahlen)["mitFilmuebung"], 1)
        for wert in [{"stelle": -1}, {"stelle": 3}, {"urteil":"falsch"}, {"ergebnis": True}]:
            with self.assertRaises(ValueError):
                m.filmuebung(json.dumps(wert), 2)

    def test_lernstand(self):
        zip_pfad = self.ziel/"Stand.zip"
        key = "lf07-" + ID
        daten = {"lernvideo-stand-"+key: json.dumps(dict(position=2, gesehen=[[0,.5]], abgeschlossen=False)),
                 "lernvideo-zuordnung-"+key: "lf07-k01-e02", "lernvideo-stand-lf05-alt": "{}", "theme": "hell"}
        with zipfile.ZipFile(zip_pfad, "x") as z:
            z.writestr("sicherung.json", json.dumps(dict(app="dachdecker-lernstand", version=2, daten=daten)))
        status, ziel = self.neu("pruefen", stand=zip_pfad)
        self.assertEqual(status, 0)
        bericht = json.loads((ziel/"Privater-Bericht.json").read_bytes())
        self.assertEqual(bericht["zahlen"]["nichtZugeordneteSchluessel"], 1)
        self.assertEqual(bericht["filme"][key]["ziel"], "lf07-k01-e02")
        self.assertEqual(bericht["staende"][key]["gesehenSekunden"], .5)
        self.assertFalse(bericht["staende"][key]["abgeschlossen"])
        for position, gesehen, fertig in [(2, [[0, .5]], True), (2, [[0,1],[.5,2]], False), (9,[],False)]:
            with self.assertRaises(ValueError):
                m.videostand(json.dumps(dict(position=position, gesehen=gesehen, abgeschlossen=fertig)), 2)

    def test_originale_und_paar(self):
        liste = self.ziel/"sha256.txt"
        liste.write_text("".join(f"{n:064x}  Film.mp4\n" for n in range(864)))
        status, ziel = self.neu("importieren", originale=liste)
        self.assertEqual(status, 2)
        self.assertEqual(json.loads((ziel/"Ergebnis.json").read_bytes())["originaleInQuelle"], 0)
        self.assertFalse((ziel/"Lernvideos").exists())
        for rolle in ("a", "b"):
            v = dict(einheitId="rechner:uwert", kapitelId=rolle)
            self.assertEqual(m.lernziel("filmpaare", v, self.ziele, None, []), "rechner:uwert")
        with self.assertRaises(ValueError):
            m.lernziel("filmpaare", dict(einheitId="rechner:uwert", kapitelId="x"), self.ziele, None, [])

    def test_pfade(self):
        for i, namen in enumerate([["../a.mp4"], ["/test.mp4"], ["A.mp4","a.mp4"], ["sym.mp4"]]):
            zip_pfad = self.ziel/f"{i}.zip"
            with zipfile.ZipFile(zip_pfad, "x") as z:
                for n in namen:
                    info = zipfile.ZipInfo(n)
                    if n.startswith("sym"):
                        info.external_attr = (stat.S_IFLNK | 0o777) << 16
                    z.writestr(info, b"aa")
            with self.assertRaises(ValueError), m.quelle(zip_pfad):
                self.fail()
        with self.assertRaises(ValueError):
            m.durchlauf(self.root, self.root, self.ziele)
        self.aendern(quellDatei="../../fremd.mp4")
        self.assertEqual(self.neu("importieren")[0], 2)

    @unittest.skipUnless(shutil.which("ffmpeg") and shutil.which("ffprobe"), "FFmpeg optional")
    def test_dekodierung(self):
        root = self.ziel/"Film"
        muster(root, True)
        self.assertEqual(self.neu("pruefen", quelle=root, tief=True)[0], 0)


if __name__ == "__main__":
    unittest.main()
