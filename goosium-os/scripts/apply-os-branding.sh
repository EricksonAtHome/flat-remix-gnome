#!/usr/bin/env bash
# Write Goosium OS identity files (requires root). Safe to re-run.
set -euo pipefail

if [[ "${EUID}" -ne 0 ]]; then
  echo "Run as root to write /etc/os-release branding." >&2
  exit 1
fi

BACKUP="/etc/os-release.goosium-backup"
if [[ ! -f "$BACKUP" && -f /etc/os-release ]]; then
  cp /etc/os-release "$BACKUP"
fi

cat >/etc/os-release <<'EOF'
NAME="Goosium OS"
VERSION="1.0"
ID=goosium
ID_LIKE=ubuntu debian
PRETTY_NAME="Goosium OS 1.0"
VERSION_ID="1.0"
HOME_URL="https://github.com/EricksonAtHome/flat-remix-gnome"
DOCUMENTATION_URL="https://github.com/EricksonAtHome/flat-remix-gnome/tree/master/goosium-os"
LOGO=goosium
EOF

echo "Pretty name:" 
grep PRETTY_NAME /etc/os-release
echo "Restored backup available at $BACKUP (if created)."
