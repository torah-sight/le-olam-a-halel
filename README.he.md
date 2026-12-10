# Carb Starter

**שפות:** [English](README.md) · [Русский](README.ru.md) · עברית

תבנית התחלה לאתרים סטטיים רב-לשוניים: אנגלית, רוסית ועברית (מימין לשמאל),
ערכת נושא בהירה וכהה. כל שפה מרונדרת מראש לקובץ HTML נפרד:
`/en/`, `/ru/`, `/he/`. השורש `/` מפנה את המבקר לשפת הדפדפן שלו.

## טכנולוגיות

- React 19 ו-TypeScript.
- [React Carburetor](https://www.npmjs.com/package/@react-carburetor/core): רכיבי מחלקה ללא hooks,
  מאגרים ב-`CarburetorScope` לכל רינדור; כל 57 הכללים של `carburetor-lint` פעילים.
- Rsbuild (Rspack) בונה חבילה לדפדפן וחבילת Node; `scripts/prerender.mjs` מרנדר את הדפים.
- Tailwind CSS 4 עם מחלקות פונקציונליות: מחלקה אחת לכל רכיב, צבעים דרך Palette → Role → Tone.
- מחרוזות ממשק: מילונים מוקלדים ב-`src/i18n/dictionary`.
- README זה: [polydoc](https://www.npmjs.com/package/@ktav-lang/polydoc), מקורות ב-`root-docs/README`.

## פקודות

נדרשים Node.js 24+ ו-pnpm.

| פקודה | מה היא עושה |
|---|---|
| `pnpm dev` | שרת פיתוח |
| `pnpm build` | בנייה ורינדור מוקדם של האתר ל-`dist/site` |
| `pnpm preview` | הגשת האתר הבנוי |
| `pnpm typecheck` | בדיקת TypeScript |
| `pnpm lint` | `carburetor-lint` על `src` ו-`scripts` |
| `pnpm verify` | בדיקה שדפי כל השפות רונדרו מראש |
| `pnpm docs` / `pnpm docs:check` | יצירה / בדיקה של קובצי README |

## CI ופריסה

`.github/workflows/ci.yml` רץ על כל push ו-pull request:
typecheck, lint, `docs:check`, build ו-`verify`.

`.github/workflows/deploy-pages.yml` מפרסם את כל השפות ל-GitHub Pages.
במאגר התבנית עצמו הוא לעולם לא רץ; במאגר שנוצר ממנה הוא כבוי עד שמפעילים אותו:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `DEPLOY_PAGES` = `true`.

נתיב הבסיס נלקח מהגדרות Pages: `/<repo>/` לאתר פרויקט, `/` לדומיין משלכם.
מקומית: `BASE_PATH=<repo> pnpm build`.

## מבנה

```text
src/app          עץ הדף ו-scope של המאגרים לכל רינדור
src/components   רכיבי מחלקה (ScopedAntiHookComponent)
src/i18n         שפות, slugs, דגלים, מילונים מוקלדים
src/stores       מאגרי ערכת נושא ושפה
src/styles       כניסת Tailwind ומחלקות פונקציונליות
src/entry        כניסות לדפדפן (hydrate) ול-Node (רינדור מוקדם)
src/routing      כלים לנתיב הבסיס (BASE_PATH)
public/flags     דגלי ארה"ב, רוסיה וישראל
root-docs        מקורות polydoc של README זה
.github          CI ופריסה ל-GitHub Pages
```

ערכו את `root-docs/README` והריצו `pnpm docs`; אין לערוך ידנית את קובצי `README*.md` שנוצרו.
