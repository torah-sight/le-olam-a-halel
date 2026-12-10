# Carb Starter

**Languages:** English · [Русский](README.ru.md) · [עברית](README.he.md)

A starter for static multilingual sites: English, Russian and Hebrew (right-to-left),
light and dark themes. Every language is prerendered to its own HTML file:
`/en/`, `/ru/`, `/he/`. The root `/` sends visitors to the language of their browser.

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
| `pnpm docs` / `pnpm docs:check` | regenerate / verify the READMEs |

## CI and deploy

`.github/workflows/ci.yml` runs on every push and pull request:
typecheck, lint, `docs:check`, build and `verify`.

`.github/workflows/deploy-pages.yml` publishes every language to GitHub Pages.
It never runs in the template repository itself; in a repository created from it, it is off until enabled:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `DEPLOY_PAGES` = `true`.

The base path comes from the Pages settings: `/<repo>/` for a project site, `/` for a custom domain.
Locally: `BASE_PATH=<repo> pnpm build`.

## Structure

```text
src/app          page tree and per-render store scope
src/components   class components (ScopedAntiHookComponent)
src/i18n         locales, slugs, flags, typed dictionaries
src/stores       theme and locale stores
src/styles       Tailwind entry and functional classes
src/entry        browser (hydrate) and Node (prerender) entries
src/routing      base path helpers (BASE_PATH)
public/flags     US, Russia and Israel flags
root-docs        polydoc sources of this README
.github          CI and GitHub Pages deploy
```

Edit `root-docs/README`, then run `pnpm docs`; never edit the generated `README*.md` by hand.
