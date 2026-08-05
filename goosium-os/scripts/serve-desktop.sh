#!/usr/bin/env bash
# Serve the Goosium OS interactive desktop locally.
set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../desktop" && pwd)"
PORT="${PORT:-8787}"

cd "$DIR"
echo "Goosium OS desktop → http://127.0.0.1:${PORT}"
if command -v python3 >/dev/null 2>&1; then
  exec python3 -m http.server "$PORT" --bind 127.0.0.1
fi
if command -v python >/dev/null 2>&1; then
  exec python -m SimpleHTTPServer "$PORT"
fi
echo "error: python3 required to serve the desktop" >&2
exit 1
