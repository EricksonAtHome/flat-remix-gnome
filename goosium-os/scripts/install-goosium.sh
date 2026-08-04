#!/usr/bin/env bash
# Install Goosium OS branding + Flat Remix GNOME on Ubuntu/Debian-based systems.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
THEME_SRC="$ROOT"
BRAND_SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)/branding"
USER_HOME="${SUDO_USER:+$(eval echo "~$SUDO_USER")}"
USER_HOME="${USER_HOME:-$HOME}"

echo "==> Goosium OS installer"
echo "    Themes from: $THEME_SRC"
echo "    Target user: $USER_HOME"

if [[ ! -d "$THEME_SRC/Flat-Remix" ]]; then
  echo "error: Flat-Remix theme not found next to goosium-os/" >&2
  exit 1
fi

mkdir -p "$USER_HOME/.themes" \
         "$USER_HOME/.local/share/backgrounds/goosium" \
         "$USER_HOME/.local/share/icons/hicolor/scalable/apps"

echo "==> Installing Flat Remix GNOME shell themes"
cp -a "$THEME_SRC"/Flat-Remix* "$USER_HOME/.themes/"

if [[ -d "$BRAND_SRC" ]]; then
  echo "==> Installing Goosium branding"
  cp -a "$BRAND_SRC/." "$USER_HOME/.local/share/backgrounds/goosium/" 2>/dev/null || true
  if [[ -f "$BRAND_SRC/logo-icon.png" ]]; then
    mkdir -p "$USER_HOME/.local/share/icons/hicolor/256x256/apps"
    cp "$BRAND_SRC/logo-icon.png" \
      "$USER_HOME/.local/share/icons/hicolor/256x256/apps/goosium.png"
  fi
  if [[ -f "$(dirname "$BRAND_SRC")/desktop/assets/goose-mark.svg" ]]; then
    cp "$(dirname "$BRAND_SRC")/desktop/assets/goose-mark.svg" \
      "$USER_HOME/.local/share/icons/hicolor/scalable/apps/goosium.svg"
  fi
  if [[ -f "$(dirname "$BRAND_SRC")/desktop/assets/wallpaper.svg" ]]; then
    cp "$(dirname "$BRAND_SRC")/desktop/assets/wallpaper.svg" \
      "$USER_HOME/.local/share/backgrounds/goosium/goosium-wallpaper.svg"
  fi
fi

if command -v gsettings >/dev/null 2>&1; then
  echo "==> Applying Flat Remix session settings"
  # Shell theme requires User Themes extension on many GNOME builds.
  gsettings set org.gnome.desktop.interface gtk-theme "Adwaita" || true
  gsettings set org.gnome.desktop.interface color-scheme "prefer-light" || true
  if gsettings writable org.gnome.shell.extensions.user-theme name 2>/dev/null; then
    gsettings set org.gnome.shell.extensions.user-theme name "Flat-Remix"
  else
    echo "    note: enable GNOME User Themes extension, then run:"
    echo "    gsettings set org.gnome.shell.extensions.user-theme name \"Flat-Remix\""
  fi
  if [[ -f "$USER_HOME/.local/share/backgrounds/goosium/goosium-wallpaper.svg" ]]; then
    gsettings set org.gnome.desktop.background picture-uri \
      "file://$USER_HOME/.local/share/backgrounds/goosium/goosium-wallpaper.svg" || true
    gsettings set org.gnome.desktop.background picture-uri-dark \
      "file://$USER_HOME/.local/share/backgrounds/goosium/goosium-wallpaper.svg" || true
  fi
fi

# Optional packages when apt is available
if command -v apt-get >/dev/null 2>&1; then
  echo "==> Optional packages (Flat Remix icon theme / gnome-tweaks)"
  echo "    sudo add-apt-repository ppa:daniruiz/flat-remix"
  echo "    sudo apt-get update && sudo apt-get install -y flat-remix-gnome flat-remix gnome-tweaks gnome-shell-extensions"
fi

chown -R "$(stat -c '%U:%G' "$USER_HOME" 2>/dev/null || echo "$USER:$USER")" \
  "$USER_HOME/.themes" \
  "$USER_HOME/.local/share/backgrounds/goosium" 2>/dev/null || true

cat <<EOF

Goosium OS theme layer installed.

Next steps on a real GNOME system:
  1. Install User Themes + Dash to Dock extensions
  2. Open GNOME Tweaks → Appearance → Shell: Flat-Remix
  3. (Optional) Flat-Remix-Dark / Flat-Remix-Darkest / Miami variants
  4. Preview the web desktop:  goosium-os/scripts/serve-desktop.sh

EOF
