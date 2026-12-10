# Carb Starter

**Языки:** [English](README.md) · Русский · [עברית](README.he.md)

Стартовый шаблон статичных многоязычных сайтов: английский, русский и иврит (справа налево),
светлая и тёмная тема. Каждый язык заранее отрисован в отдельный HTML-файл:
`/en/`, `/ru/`, `/he/`. Корень `/` отправляет посетителя на язык его браузера.

## Стек

- React 19 и TypeScript.
- [React Carburetor](https://www.npmjs.com/package/@react-carburetor/core): классовые компоненты без хуков,
  сторы в `CarburetorScope` на каждый рендер; включены все 57 правил `carburetor-lint`.
- Rsbuild (Rspack) собирает браузерный и Node-бандлы; `scripts/prerender.mjs` отрисовывает страницы.
- Tailwind CSS 4 с функциональными классами: один класс на элемент, цвета через Palette → Role → Tone.
- Строки интерфейса: типизированные словари в `src/i18n/dictionary`.
- Этот README: [polydoc](https://www.npmjs.com/package/@ktav-lang/polydoc), исходники в `root-docs/README`.

## Команды

Нужны Node.js 24+ и pnpm.

| Команда | Что делает |
|---|---|
| `pnpm dev` | dev-сервер |
| `pnpm build` | сборка и пререндер сайта в `dist/site` |
| `pnpm preview` | раздать собранный сайт |
| `pnpm typecheck` | проверка TypeScript |
| `pnpm lint` | `carburetor-lint` по `src` и `scripts` |
| `pnpm verify` | проверить, что страницы всех языков отрисованы |
| `pnpm docs` / `pnpm docs:check` | пересобрать / проверить README |

## CI и деплой

`.github/workflows/ci.yml` запускается на каждый push и pull request:
typecheck, lint, `docs:check`, build и `verify`.

`.github/workflows/deploy-pages.yml` публикует все языки на GitHub Pages.
В самом шаблоне он не запускается никогда; в репозитории, созданном из шаблона, выключен, пока его не включить:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `DEPLOY_PAGES` = `true`.

Базовый путь берётся из настроек Pages: `/<repo>/` для сайта проекта, `/` для своего домена.
Локально: `BASE_PATH=<repo> pnpm build`.

## Структура

```text
src/app          дерево страницы и scope сторов на каждый рендер
src/components   классовые компоненты (ScopedAntiHookComponent)
src/i18n         языки, слаги, флаги, типизированные словари
src/stores       сторы темы и языка
src/styles       вход Tailwind и функциональные классы
src/entry        входы для браузера (hydrate) и Node (пререндер)
src/routing      работа с базовым путём (BASE_PATH)
public/flags     флаги США, России и Израиля
root-docs        исходники этого README для polydoc
.github          CI и деплой на GitHub Pages
```

Правьте `root-docs/README` и запускайте `pnpm docs`; сгенерированные `README*.md` вручную не правятся.
