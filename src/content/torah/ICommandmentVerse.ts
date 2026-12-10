import type {TLocale} from '@/i18n/locale/TLocale';

/** Reading aids of a verse in one language. */
export interface IVerseGloss {
    /** Transliteration, one entry per Hebrew line. */
    readonly translit: readonly string[];
    /** Translation, one entry per Hebrew line. */
    readonly translation: readonly string[];
}

/** One of the two wordings of the tenth commandment. */
export interface ICommandmentVerse {
    /** Book and verse per page language, e.g. "Шмот (Исход) 20:14". */
    readonly reference: Readonly<Record<TLocale, string>>;
    /** Masoretic text with nikud, split into the lines it is shown in. */
    readonly hebrew: readonly string[];
    /** Reading aids per page language; none on the Hebrew page. */
    readonly gloss: Readonly<Record<TLocale, IVerseGloss | null>>;
}
