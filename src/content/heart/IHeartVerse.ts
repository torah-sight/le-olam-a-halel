import type {TLocale} from '@/i18n/locale/TLocale';

/** Reading aids of a verse in one page language. */
export interface IHeartVerseGloss {
    /** Transliteration. */
    readonly translit: string;
    /** Translation. */
    readonly translation: string;
    /** The parts of the translation that speak of the heart, in order, as they stand there; shown in red. */
    readonly mark: readonly string[];
}

/** A verse of the Tanakh about the Torah on the heart, shown under the picture of the heart. */
export interface IHeartVerse {
    /** Where the verse stands, per page language. */
    readonly reference: Readonly<Record<TLocale, string>>;
    /** The verse with nikud, the Name written as ה׳. */
    readonly hebrew: string;
    /** The parts of the verse that speak of the heart, in order, exactly as they stand there; shown in red. */
    readonly mark: readonly string[];
    /** Reading aids per page language; none on the Hebrew page. */
    readonly gloss: Readonly<Record<TLocale, IHeartVerseGloss | null>>;
}
