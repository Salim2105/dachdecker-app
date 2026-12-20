"""Kleine synthetische Testpakete. Keine Originale, keine echte App-Installation."""
import contextlib
import io
import json
import shutil
import subprocess
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
import zipfile

import academy_medien as m


class PaketTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.quelle = self.root / "Test.zip"
        self.ziel = self.root / "Ziel"
        self.ziele = {"kurse": {"lf07": {"lf07-k01-e01": {
            "kapitel": "lf07-k01", "aufgaben": ["test"], "aktivitaet": True}}}}
        stack = contextlib.ExitStack()
        self.addCleanup(stack.close)
        stack.enter_context(contextlib.redirect_stdout(io.StringIO()))
        stack.enter_context(patch.object(m, "appziele", return_value=self.ziele))
        stack.enter_context(patch.object(m, "praxis", return_value=[]))
        stack.enter_context(patch.object(m, "pruefe_medien", return_value=2.0))
        stack.enter_context(patch.object(m, "PAKETE", {}))

    def paket(self, datei="a.mp4", einheit="lf07-k01-e01"):
        v = dict(titel="Probe", lernfeldId="lf07", einheitId=einheit, datei=datei,
                 vorschaubild="a.jpg", untertitel="a.vtt", sha256=m.sha(b"video"),
                 bildHash=m.sha(b"bild"), textHash=m.sha(b"text"))
        with zipfile.ZipFile(self.quelle, "x") as z:
            z.writestr("lernvideo-kapitel.json", json.dumps({"videos": [v]}))
            z.writestr("a.mp4", b"video")
            z.writestr("a.jpg", b"bild")
            z.writestr("a.vtt", b"text")
            z.writestr("install.sh", b"nicht kopieren")
        m.PAKETE[self.quelle.name] = (1, m.pruefsumme(self.quelle))

    def test_isolierte_kopie(self):
        self.paket()
        self.assertEqual(m.abgleich([self.root], self.ziel), 0)
        katalog = json.loads((self.ziel / "lf07/katalog.json").read_bytes())
        v = katalog["videos"][0]
        self.assertEqual((Path(katalog["quellOrdner"]) / v["quellDatei"]).read_bytes(), b"video")
        self.assertEqual((self.ziel / "lf07" / katalog["fassung"] / (v["id"]+".vtt")).read_bytes(), b"text")
        self.assertFalse(list(self.root.rglob("install.sh")))
        with self.assertRaisesRegex(ValueError, "existiert"):
            m.abgleich([self.root], self.ziel)

    def test_keine_fremden_pfade(self):
        self.paket("../a.mp4")
        with self.assertRaisesRegex(ValueError, "verlässt"):
            m.abgleich([self.root], self.ziel)
        self.assertFalse(self.ziel.exists())

    def test_ungueltiger_verweis(self):
        self.paket(einheit="lf07-fremd")
        with self.assertRaisesRegex(ValueError, "Einheit"):
            m.abgleich([self.root], self.ziel)

    def test_falsche_summe(self):
        self.paket()
        self.quelle.write_bytes(b"falsch")
        with self.assertRaisesRegex(ValueError, "SHA-256"):
            m.abgleich([self.root], self.ziel)

    def test_ziel_verknuepfung(self):
        self.paket()
        self.ziel.symlink_to(self.root / "nicht-erstellen")
        with self.assertRaisesRegex(ValueError, "Verknüpfung"):
            m.abgleich([self.root], self.ziel)
        self.assertFalse((self.root / "nicht-erstellen").exists())

    def test_zeitfenster(self):
        text = self.root / "clip.vtt"
        text.write_text("WEBVTT\n\n00:00:00.000 --> 00:00:02.000\nTest\n")
        m.pruefe_text(text, 2)
        with self.assertRaises(ValueError):
            m.pruefe_text(text, .5)


@unittest.skipUnless(shutil.which("ffmpeg") and shutil.which("ffprobe"), "FFmpeg fehlt")
class MedienTest(unittest.TestCase):
    def test_vom_paket_bis_zum_lokalen_server(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp).resolve()
            def ffmpeg(*args):
                subprocess.run(["ffmpeg", "-v", "error", "-nostdin", *args], cwd=root, check=True)
            ffmpeg("-f", "lavfi", "-i", "color=c=blue:s=1920x1080:r=10:d=1",
                   "-f", "lavfi", "-i", "sine=frequency=440:duration=1",
                   "-c:v", "mpeg4", "-c:a", "aac", "a.mp4")
            ffmpeg("-i", "a.mp4", "-frames:v", "1", "a.jpg")
            (root / "a.vtt").write_text("WEBVTT\n\n00:00.000 --> 00:01.000\nTest\n")
            kurs = m.appziele()["kurse"]["lf07"]
            film = dict(titel="Probe", lernfeldId="lf07", einheitId=next(iter(kurs)),
                        datei="a.mp4", vorschaubild="a.jpg", untertitel="a.vtt",
                        sha256=m.pruefsumme(root / "a.mp4"), bildHash=m.pruefsumme(root / "a.jpg"),
                        textHash=m.pruefsumme(root / "a.vtt"))
            quelle, ziel = root / "synthetisch.zip", root / "Ziel"
            with zipfile.ZipFile(quelle, "x") as z:
                z.writestr("lernvideo-kapitel.json", json.dumps({"videos": [film]}))
                for name in ["a.mp4", "a.jpg", "a.vtt"]:
                    z.write(root / name, name)
            with patch.object(m, "PAKETE", {quelle.name: (1, m.pruefsumme(quelle))}):
                self.assertEqual(m.abgleich([root], ziel, komplett=True), 0)
            subprocess.run(["node", "-e", """
              const {serveLernvideo} = require("./electron/lernvideo-server.cjs");
              const root = process.argv[1];
              const film = require(root + "/lf07/katalog.json").videos[0];
              for (const url of [film.videopfad, film.vorschaubild, film.untertitelpfad]) {
                const req = {method:"HEAD", url, headers:{host:"lokal","sec-fetch-site":"same-origin"}};
                const res = {writeHead(status){require("node:assert").strictEqual(status,200);return this},end(){}};
                serveLernvideo(root,"lokal",req,res);
              }
            """, str(ziel)], cwd=m.ROOT, check=True)


if __name__ == "__main__":
    unittest.main()
