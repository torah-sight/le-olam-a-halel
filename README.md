# Le-Olam Ahalel

**Languages:** English · [Русский](README.ru.md) · [עברית](README.he.md)

**Site:** [English](https://torah-sight.github.io/le-olam-a-halel/en/) · [Русский](https://torah-sight.github.io/le-olam-a-halel/ru/) · [עברית](https://torah-sight.github.io/le-olam-a-halel/he/)

A static page for the piyut «לְעוֹלָם אֲהַלֵּל» in English, Russian and Hebrew (right-to-left):
the text with transliteration and translation, the acrostic of the tenth commandment
(Shemot 20:14 and Devarim 5:18), a playable triangle of all 465 letters, the verified findings,
and a player for the song. Light and dark themes; works from a domain, a sub-path or straight from disk.

## Stack

- React 19 and TypeScript.
- [React Carburetor](https://www.npmjs.com/package/@react-carburetor/core): hook-free class components,
  stores in a per-render `CarburetorScope`; all 57 rules of `carburetor-lint` are on.
- Rsbuild (Rspack) builds a browser bundle and a Node bundle; `scripts/prerender.mjs` renders the pages.
- Tailwind CSS 4 with functional classes: one class per element, colours via Palette → Role → Tone.
- Interface strings: typed dictionaries in `src/i18n/dictionary`.
- This README: [polydoc](https://www.npmjs.com/package/@ktav-lang/polydoc), sources in `root-docs/README`.

## Commands

Node.js 24+ and pnpm.

| Command | What it does |
|---|---|
| `pnpm dev` | dev server |
| `pnpm build` | build and prerender the site into `dist/site` |
| `pnpm preview` | serve the built site |
| `pnpm typecheck` | TypeScript check |
| `pnpm lint` | `carburetor-lint` over `src` and `scripts` |
| `pnpm verify` | check that every language page was prerendered |
| `pnpm run docs` / `pnpm docs:check` | regenerate / verify the READMEs |

## CI and deploy

`.github/workflows/ci.yml` runs on every push and pull request:
typecheck, lint, `docs:check`, build and `verify`.

`.github/workflows/deploy-pages.yml` publishes every language to GitHub Pages.
It never runs in the template repository itself; in a repository created from it, it is off until enabled:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `DEPLOY_PAGES` = `true`.

All site URLs are relative: the same `dist/site` works on a domain root, under `/<repo>/`
and when opened straight from disk (`dist/site/index.html`).

## Structure

```text
src/content      the piyut (verbatim), glosses, commandment verses, findings, song file
src/model        words, letters, triangle rows, acrostic links (checked at build time)
src/components   layout (shared) and piyut sections; class components only
src/stores       theme, locale, reader's view, player
src/styles       design-system.css (shared) and piyut.css
src/i18n         locales, slugs, flags, typed dictionaries
src/routing      relative URLs (disk, sub-path, domain)
root-docs        polydoc sources of this README
```

The song: put the file into `public/audio/` and set its path in `src/content/song/SONG_FILE.ts`.
Edit `root-docs/README`, then run `pnpm run docs`; never edit the generated `README*.md` by hand.

## License

Copyright © 2026 PHPCraftdream.

The code is free software under the [GNU General Public License](LICENSE), version 3 or, at your option,
any later version (`GPL-3.0-or-later`).

The text of the piyut with its transliteration and translations is under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): publish it freely, with a link to
<https://torah-sight.github.io/le-olam-a-halel/> next to it. The recording of the song and the pictures:
all rights reserved. Details: [LICENSE-CONTENT.md](LICENSE-CONTENT.md). Fonts and other third-party material:
[THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
