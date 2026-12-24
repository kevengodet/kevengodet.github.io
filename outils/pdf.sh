#!/bin/sh
# Régénère keven-fr.pdf et keven-en.pdf à partir du site. À relancer après un changement de contenu.
# Nécessite Jekyll et Chrome (variable CHROME pour un autre chemin).
set -eu
cd "$(dirname "$0")/.."
chrome=${CHROME:-google-chrome}
jekyll serve --port 4099 --skip-initial-build --no-watch >/dev/null 2>&1 & serveur=$!
trap 'kill $serveur' EXIT
jekyll build --quiet
sleep 2
for l in fr en; do
  [ "$l" = fr ] && page=/ || page=/en/
  "$chrome" --headless --no-pdf-header-footer --virtual-time-budget=5000 --print-to-pdf="keven-$l.pdf" "http://127.0.0.1:4099$page"
done
