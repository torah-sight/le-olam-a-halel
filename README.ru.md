# Лэ-олам аhалель

**Языки:** [English](README.md) · Русский · [עברית](README.he.md)

**Сайт:** [Русский](https://torah-sight.github.io/le-olam-a-halel/ru/) · [English](https://torah-sight.github.io/le-olam-a-halel/en/) · [עברית](https://torah-sight.github.io/le-olam-a-halel/he/)

Статичная страница пиюта «לְעוֹלָם אֲהַלֵּל» на английском, русском и иврите (справа налево):
текст с транслитерацией и переводом, акростих на десятую заповедь (Шмот 20:14 и Дварим 5:18),
интерактивный треугольник из всех 465 букв, проверенные находки и плеер для песни.
Светлая и тёмная тема; работает с домена, из подпапки и прямо с диска.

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
| `pnpm run docs` / `pnpm docs:check` | пересобрать / проверить README |

## CI и деплой

`.github/workflows/ci.yml` запускается на каждый push и pull request:
typecheck, lint, `docs:check`, build и `verify`.

`.github/workflows/deploy-pages.yml` публикует все языки на GitHub Pages.
В самом шаблоне он не запускается никогда; в репозитории, созданном из шаблона, выключен, пока его не включить:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `DEPLOY_PAGES` = `true`.

Все адреса на сайте относительные: один и тот же `dist/site` работает в корне домена, под `/<repo>/`
и при открытии прямо с диска (`dist/site/index.html`).

## Структура

```text
src/content      пиют (дословно), транслит и переводы, стихи заповеди, находки, файл песни
src/model        слова, буквы, ряды треугольника, связи акростиха (проверяются при сборке)
src/components   layout (общее) и разделы пиюта; только классовые компоненты
src/stores       тема, язык, вид для читателя, плеер
src/styles       design-system.css (общее) и piyut.css
src/i18n         языки, слаги, флаги, типизированные словари
src/routing      относительные адреса (диск, подпуть, домен)
root-docs        исходники этого README для polydoc
```

Песня: положите файл в `public/audio/` и укажите путь в `src/content/song/SONG_FILE.ts`.
Правьте `root-docs/README` и запускайте `pnpm run docs`; сгенерированные `README*.md` вручную не правятся.

## Лицензия

Авторские права © 2026 PHPCraftdream.

Код — свободное программное обеспечение по [GNU General Public License](LICENSE) версии 3 или, на ваш выбор,
любой более поздней (`GPL-3.0-or-later`).

Текст пиюта с транслитерацией и переводами — по [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ru):
публикуйте свободно, со ссылкой на <https://torah-sight.github.io/le-olam-a-halel/> рядом с текстом.
Запись песни и картинки: все права защищены. Подробно: [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
Шрифты и прочие сторонние материалы: [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
