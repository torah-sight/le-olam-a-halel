# לעולם אהלל

**שפות:** [English](README.md) · [Русский](README.ru.md) · עברית

**אתר:** [עברית](https://torah-sight.github.io/le-olam-a-halel/he/) · [English](https://torah-sight.github.io/le-olam-a-halel/en/) · [Русский](https://torah-sight.github.io/le-olam-a-halel/ru/)

דף סטטי לפיוט «לְעוֹלָם אֲהַלֵּל» באנגלית, ברוסית ובעברית (מימין לשמאל):
הטקסט עם תעתיק ותרגום, האקרוסטיכון על הדיבר העשירי (שמות כ, יד ודברים ה, יח),
משולש אינטראקטיבי של כל 465 האותיות, הממצאים שנבדקו ונגן לשיר.
ערכת נושא בהירה וכהה; עובד מדומיין, מתת-נתיב וישירות מהדיסק.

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
| `pnpm run docs` / `pnpm docs:check` | יצירה / בדיקה של קובצי README |

## CI ופריסה

`.github/workflows/ci.yml` רץ על כל push ו-pull request:
typecheck, lint, `docs:check`, build ו-`verify`.

`.github/workflows/deploy-pages.yml` מפרסם את כל השפות ל-GitHub Pages.
במאגר התבנית עצמו הוא לעולם לא רץ; במאגר שנוצר ממנה הוא כבוי עד שמפעילים אותו:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `DEPLOY_PAGES` = `true`.

כל הכתובות באתר יחסיות: אותו `dist/site` עובד בשורש דומיין, תחת `/<repo>/`
וגם כשפותחים אותו ישירות מהדיסק (`dist/site/index.html`).

## מבנה

```text
src/content      הפיוט (מילה במילה), תעתיק ותרגומים, פסוקי הדיבר, ממצאים, קובץ השיר
src/model        מילים, אותיות, שורות המשולש, קישורי האקרוסטיכון (נבדקים בבנייה)
src/components   layout (משותף) ומקטעי הפיוט; רכיבי מחלקה בלבד
src/stores       ערכת נושא, שפה, תצוגת הקורא, נגן
src/styles       design-system.css (משותף) ו-piyut.css
src/i18n         שפות, slugs, דגלים, מילונים מוקלדים
src/routing      כתובות יחסיות (דיסק, תת-נתיב, דומיין)
root-docs        מקורות polydoc של README זה
```

השיר: שימו את הקובץ ב-`public/audio/` וציינו את הנתיב ב-`src/content/song/SONG_FILE.ts`.
ערכו את `root-docs/README` והריצו `pnpm run docs`; אין לערוך ידנית את קובצי `README*.md` שנוצרו.

## רישיון

זכויות יוצרים © 2026 PHPCraftdream.

הקוד הוא תוכנה חופשית תחת [GNU General Public License](LICENSE) גרסה 3 או, לפי בחירתך,
כל גרסה מאוחרת יותר (`GPL-3.0-or-later`).

נוסח הפיוט עם התעתיק והתרגומים מורשה תחת [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.he):
מותר לפרסם אותו בחופשיות, עם קישור ל-<https://torah-sight.github.io/le-olam-a-halel/> לצד הטקסט.
הקלטת השיר והתמונות: כל הזכויות שמורות. פרטים: [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
גופנים וחומרי צד שלישי: [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
