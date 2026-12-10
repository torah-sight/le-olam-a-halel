>>>>> lang=en
## CI and deploy

`.github/workflows/ci.yml` runs on every push and pull request:
typecheck, lint, `docs:check`, build and `verify`.

`.github/workflows/deploy-pages.yml` publishes every language to GitHub Pages.
It never runs in the template repository itself; in a repository created from it, it is off until enabled:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `DEPLOY_PAGES` = `true`.

The base path comes from the Pages settings: `/<repo>/` for a project site, `/` for a custom domain.
Locally: `BASE_PATH=<repo> pnpm build`.

>>>>> lang=ru
## CI и деплой

`.github/workflows/ci.yml` запускается на каждый push и pull request:
typecheck, lint, `docs:check`, build и `verify`.

`.github/workflows/deploy-pages.yml` публикует все языки на GitHub Pages.
В самом шаблоне он не запускается никогда; в репозитории, созданном из шаблона, выключен, пока его не включить:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `DEPLOY_PAGES` = `true`.

Базовый путь берётся из настроек Pages: `/<repo>/` для сайта проекта, `/` для своего домена.
Локально: `BASE_PATH=<repo> pnpm build`.

>>>>> lang=he
## CI ופריסה

`.github/workflows/ci.yml` רץ על כל push ו-pull request:
typecheck, lint, `docs:check`, build ו-`verify`.

`.github/workflows/deploy-pages.yml` מפרסם את כל השפות ל-GitHub Pages.
במאגר התבנית עצמו הוא לעולם לא רץ; במאגר שנוצר ממנה הוא כבוי עד שמפעילים אותו:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `DEPLOY_PAGES` = `true`.

נתיב הבסיס נלקח מהגדרות Pages: `/<repo>/` לאתר פרויקט, `/` לדומיין משלכם.
מקומית: `BASE_PATH=<repo> pnpm build`.

