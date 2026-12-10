>>>>> lang=en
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

>>>>> lang=ru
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

>>>>> lang=he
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

