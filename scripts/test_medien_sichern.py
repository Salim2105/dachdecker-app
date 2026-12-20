import contextlib
import hashlib
import io
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import medien_sichern as tool


class Sicherungsprobe(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.quelle = self.root / "Quelle"
        self.quelle.mkdir()
        self.ziel = self.root / "Ziel"
        self.ziel.mkdir()
        self.pakete = {"A.zip": (34, hashlib.sha256(b"a").hexdigest()),
                       "B.zip": (830, hashlib.sha256(b"b").hexdigest())}
        (self.quelle / "A.zip").write_bytes(b"a")
        (self.quelle / "B.zip").write_bytes(b"b")
        stack = contextlib.ExitStack()
        self.addCleanup(stack.close)
        stack.enter_context(patch.object(tool, "ARCHIVE", self.pakete))
        stack.enter_context(contextlib.redirect_stdout(io.StringIO()))
        stack.enter_context(contextlib.redirect_stderr(io.StringIO()))

    def test_wiederholbar_ohne_ueberschreiben(self):
        a, offen = tool.sichern([self.quelle], self.ziel)
        b, _ = tool.sichern([self.quelle], self.ziel)
        self.assertNotEqual(a, b)
        self.assertFalse(offen)
        for name in self.pakete:
            self.assertEqual((self.quelle / name).read_bytes(), (a / name).read_bytes())
        self.assertIn("864 von 864", (a / "Pruefbericht.txt").read_text())

    def test_abweichungen_und_weitere_quellen(self):
        zweite = self.root / "Weitere"
        zweite.mkdir()
        (self.quelle / "A.zip").write_bytes(b"anders")
        a, offen = tool.sichern([self.quelle], self.ziel)
        self.assertEqual(offen, ["A.zip"])
        self.assertFalse((a / "A.zip").exists())
        self.assertIn("Teilbestand", (a / "Pruefbericht.txt").read_text())
        (zweite / "A.zip").write_bytes(b"a")
        _, offen = tool.sichern([self.quelle, zweite], self.ziel)
        self.assertFalse(offen)
        self.assertEqual((self.quelle / "A.zip").read_bytes(), b"anders")

    def test_kopierfehler_bleibt_unbestaetigt(self):
        with patch.object(tool.shutil, "copyfileobj", lambda quelle, ausgabe, **kw: ausgabe.write(b"defekt")):
            with self.assertRaisesRegex(ValueError, "weicht ab"):
                tool.sichern([self.quelle], self.ziel)
        self.assertFalse(list(self.ziel.rglob("Pruefbericht.txt")))

    def test_leere_quelle_git_und_platzmangel(self):
        with self.assertRaisesRegex(ValueError, "Keine passenden"):
            tool.sichern([self.ziel], self.ziel)
        with patch.object(tool.shutil, "disk_usage") as platz:
            platz.return_value.free = 1
            with self.assertRaisesRegex(ValueError, "Zu wenig Platz"):
                tool.sichern([self.quelle], self.ziel)
        (self.root / ".git").mkdir()
        (self.root / ".git/HEAD").write_text("ref: refs/heads/main")
        with self.assertRaisesRegex(ValueError, "außerhalb von Git"):
            tool.sichern([self.quelle], self.ziel)
        self.assertFalse(list(self.ziel.iterdir()))


if __name__ == "__main__":
    unittest.main()
