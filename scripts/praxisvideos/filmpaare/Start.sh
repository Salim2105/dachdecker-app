#!/bin/bash
set -euo pipefail
umask 077
cd "$(dirname "$0")"
if [ "$(uname -s)" != Darwin ]; then echo "Bitte auf deinem Mac starten."; exit 1; fi
if pgrep -f '[D]achdecker Neu\.app/Contents/MacOS/Dachdecker Neu( |$)' >/dev/null; then
  echo "Schließe Dachdecker Neu zuerst mit ⌘Q und wiederhole den Befehl."
  exit 1
fi
if ! command -v node >/dev/null || ! command -v npm >/dev/null; then
  echo "Für das Mac-Update wird Node.js 24 LTS mit npm benötigt."
  exit 1
fi
shasum -a 256 -c setup.sha256 || { echo "Unvollständiges Update. Lade das Paket erneut."; exit 1; }
node installieren.mjs
