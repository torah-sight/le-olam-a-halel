>>>>> lang=en
## CI and deploy

`.github/workflows/ci.yml` runs on every push and pull request:
typecheck, lint, `docs:check`, build and `verify`.

`.github/workflows/deploy-pages.yml` publishes every language to GitHub Pages.
It never runs in the template repository itself; in a repository created from it, it is off until enabled:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `DEPLOY_PAGES` = `true`.

All site URLs are relative: the same `dist/site` works on a domain root, under `/<repo>/`
and when opened straight from disk (`dist/site/index.html`).

>>>>> lang=ru
## CI и деплой

`.github/workflows/ci.yml` запускается на каждый push и pull request:
typecheck, lint, `docs:check`, build и `verify`.

`.github/workflows/deploy-pages.yml` публикует все языки на GitHub Pages.
В самом шаблоне он не запускается никогда; в репозитории, созданном из шаблона, выключен, пока его не включить:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `DEPLOY_PAGES` = `true`.

Все адреса на сайте относительные: один и тот же `dist/site` работает в корне домена, под `/<repo>/`
и при открытии прямо с диска (`dist/site/index.html`).

>>>>> lang=he
## CI ופריסה

`.github/workflows/ci.yml` רץ על כל push ו-pull request:
typecheck, lint, `docs:check`, build ו-`verify`.

`.github/workflows/deploy-pages.yml` מפרסם את כל השפות ל-GitHub Pages.
במאגר התבנית עצמו הוא לעולם לא רץ; במאגר שנוצר ממנה הוא כבוי עד שמפעילים אותו:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `DEPLOY_PAGES` = `true`.

כל הכתובות באתר יחסיות: אותו `dist/site` עובד בשורש דומיין, תחת `/<repo>/`
וגם כשפותחים אותו ישירות מהדיסק (`dist/site/index.html`).

