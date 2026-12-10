>>>>> lang=en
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
>>>>> lang=ru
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
>>>>> lang=he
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
