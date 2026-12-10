import type {ICommandmentVerse} from '@/content/torah/ICommandmentVerse';

/** One letter of a commandment verse and the piyut word that opens with it. */
export interface IVerseLetter {
    /** Letter with nikud. */
    readonly cluster: string;
    /** Index of the piyut word this letter opens (0–113). */
    readonly word: number;
}

/** One word of a commandment verse. */
export interface IVerseWord {
    /** Position in the verse, for React keys. */
    readonly index: number;
    /** Letters of the word. */
    readonly letters: readonly IVerseLetter[];
}

/** A commandment verse split into lines, words and letters, linked to the piyut. */
export interface IVerseModel {
    /** Source text and glosses. */
    readonly verse: ICommandmentVerse;
    /** Words per display line. */
    readonly lines: readonly (readonly IVerseWord[])[];
}
