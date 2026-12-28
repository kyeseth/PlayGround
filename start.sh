#!/usr/bin/env bash
# FRENZY — build the static site inside the project and serve it in the foreground.
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

PORT="${PORT:-3000}"
META_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
DIST_DIR="$PROJECT_DIR/dist"

# Only worker metadata lives outside the project; the built site is self-contained in dist/.
/usr/bin/time -p mkdir -p "$META_DIR"
/usr/bin/time -p rm -rf "$DIST_DIR"
/usr/bin/time -p mkdir -p "$DIST_DIR"

# Static build: the game has no package dependencies, so publish the browser runtime as-is.
/usr/bin/time -p cp "$PROJECT_DIR/index.html" "$PROJECT_DIR/styles.css" "$DIST_DIR/"
/usr/bin/time -p cp -R "$PROJECT_DIR/js" "$PROJECT_DIR/assets" "$DIST_DIR/"
/usr/bin/time -p test -s "$DIST_DIR/index.html"
/usr/bin/time -p test -s "$DIST_DIR/styles.css"
/usr/bin/time -p test -s "$DIST_DIR/js/main.js"
/usr/bin/time -p test -s "$DIST_DIR/assets/fonts/fonts.css"

/usr/bin/time -p tee "$META_DIR/deployment-output.json" >/dev/null <<JSON
{"project":"$PROJECT_DIR","directory":"$DIST_DIR"}
JSON

echo "FRENZY preview serving $DIST_DIR on 0.0.0.0:$PORT"
exec /usr/bin/time -p python3 -u -m http.server "$PORT" --bind 0.0.0.0 --directory "$DIST_DIR"
