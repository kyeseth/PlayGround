#!/usr/bin/env bash
# FRENZY — capture desktop and mobile evidence from CAPTURE_URL into CAPTURE_DIR.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [[ -z "${CAPTURE_URL:-}" || -z "${CAPTURE_DIR:-}" ]]; then
  echo "Set CAPTURE_URL and CAPTURE_DIR." >&2
  exit 1
fi

/usr/bin/time -p mkdir -p "$CAPTURE_DIR"
exec /usr/bin/time -p node "$SCRIPT_DIR/scripts/capture.mjs"
