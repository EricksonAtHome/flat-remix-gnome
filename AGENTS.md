# AGENTS.md

## Cursor Cloud specific instructions

### What this repo is
Flat Remix GNOME **Shell theme**. It is not an application — it is a set of theme
asset directories (`Flat-Remix`, `Flat-Remix-Dark`, `Flat-Remix-Darkest`,
`Flat-Remix-Miami`, `Flat-Remix-Miami-Dark`). The only "build" step is compiling
SCSS into the `gnome-shell/gnome-shell.css` inside each theme directory. There is
no test suite, no linter, and no app server in this repo.

### Source of truth for edits
Edit the SCSS under `sass/`, never the generated `*/gnome-shell/gnome-shell.css`.
`sass/gnome-shell-sass/_common.scss` is the shared stylesheet; per-variant entry
files (`gnome-shell.scss`, `gnome-shell-dark.scss`, etc.) just set `$variant` and
import `_colors.scss` + `_common.scss`.

### Building (compile SCSS -> CSS)
`sass/build.sh` is written for the legacy Ruby `scss` binary (unavailable here) and
also does `sudo cp` into `/usr/share/themes` + `gsettings`/`gdbus` calls that only
work on a live GNOME Shell session (not available in this headless VM). Do NOT rely
on `build.sh` end-to-end here. Instead use the installed Dart Sass compiler
(`sass`, provided by the update script) directly. From the repo root:

```sh
cd sass
for scss in *.scss; do sass --no-source-map -q "$scss" "${scss%%.scss}.css"; done
cp -f gnome-shell.css            ../Flat-Remix/gnome-shell/gnome-shell.css
cp -f gnome-shell-dark.css       ../Flat-Remix-Dark/gnome-shell/gnome-shell.css
cp -f gnome-shell-darkest.css    ../Flat-Remix-Darkest/gnome-shell/gnome-shell.css
cp -f gnome-shell-miami.css      ../Flat-Remix-Miami/gnome-shell/gnome-shell.css
cp -f gnome-shell-miami-dark.css ../Flat-Remix-Miami-Dark/gnome-shell/gnome-shell.css
```

Note: Dart Sass output is functionally identical to the committed CSS but differs
cosmetically from the old Ruby output (brace placement, indentation, leading zeros
like `0.2em` vs `.2em`). That formatting difference is expected and harmless.
`sass/*.css` is gitignored; the committed CSS lives under each `*/gnome-shell/`.

### Installing (packaging test only)
`make install DESTDIR=<dir> PREFIX=/usr` copies the theme dirs into
`<dir>/usr/share/themes`. Useful to verify packaging; it does not require GNOME.
Applying the theme live (`gsettings`/`gdbus`) is not possible headlessly.
