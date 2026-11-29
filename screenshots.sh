#!/bin/sh
# Takes the before/after screenshots in images/ with headless Chrome (macOS).
set -e
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
mkdir -p images
for page in before after; do
  for shot in 1 2; do
    "$CHROME" --headless=new --disable-gpu --hide-scrollbars --window-size=1280,800 \
      --virtual-time-budget=1500 --screenshot="images/$page-$shot.png" \
      "file://$PWD/examples/$page.html?shot=$shot" 2>/dev/null
  done
done
ls images
