# Goosium OS

**Goosium OS** is a Linux desktop experience built around the [Flat Remix GNOME](https://drasite.com/flat-remix-gnome) shell theme — flat color, high contrast, material-inspired panels, and a Dash-style dock.

This repository ships:

1. **Interactive desktop** — boot → login → Flat Remix GNOME UI you can click through in a browser  
2. **Install scripts** — apply Flat Remix + Goosium branding on a real Ubuntu/GNOME machine  
3. **Branding assets** — official mark, wordmark, app icon, wallpaper, and `os-release` helper  

## Quick start (web desktop)

```bash
./goosium-os/scripts/serve-desktop.sh
# open http://127.0.0.1:8787
```

Sign in on the login screen (password is prefilled). Use the dock, Activities overview, clock panel, and system menu — the same UX patterns as Flat Remix GNOME.

## Install on Ubuntu / GNOME

From the repo root:

```bash
./goosium-os/scripts/install-goosium.sh
```

Then enable **User Themes**, pick **Flat-Remix** (or Dark / Darkest / Miami) in GNOME Tweaks, and optionally install icon packages from the Flat Remix PPA.

To rewrite `/etc/os-release` as Goosium OS (root):

```bash
sudo ./goosium-os/scripts/apply-os-branding.sh
```

## UI / UX

| Layer | Choice |
|-------|--------|
| Desktop shell | GNOME-style top bar + overview |
| Shell look | Flat Remix (light / dark) |
| Accent | Goosium cobalt `#1D63ED` / blue `#2B78E4` |
| Dock | Bottom Dash-to-Dock style |
| Wallpaper | Geometric Flat Remix–inspired SVG |

Theme sources live in the parent folders: `Flat-Remix`, `Flat-Remix-Dark`, `Flat-Remix-Darkest`, `Flat-Remix-Miami`, `Flat-Remix-Miami-Dark`.

## Layout

```
goosium-os/
  desktop/          # interactive OS demo
  branding/         # logo + wallpaper
  scripts/          # install / serve / os-release
  README.md
```

## Credits

Flat Remix GNOME theme by Daniel Ruiz de Alegría (CC-BY-SA-4.0).  
Goosium OS branding and desktop shell demo are layered on top of that UI language.
