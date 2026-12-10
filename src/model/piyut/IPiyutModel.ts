import type {TPiyutPart} from '@/model/piyut/TPiyutPart';

/** One word of the piyut; its index is also the index of the commandment letter it carries. */
export interface IPiyutWord {
    /** Position among all 114 words. */
    readonly index: number;
    /** Line it stands in, 0–21. */
    readonly line: number;
    /** The word with nikud. */
    readonly text: string;
    /** Its first letter with nikud: the acrostic letter. */
    readonly initial: string;
    /** The rest of the word with nikud. */
    readonly rest: string;
    /** Letters with nikud. */
    readonly letters: readonly string[];
    /** Index of its first letter among all 465. */
    readonly firstLetter: number;
    /** Commandment wording it belongs to. */
    readonly part: TPiyutPart;
}

/** One letter of the piyut. */
export interface IPiyutLetter {
    /** Position among all 465 letters. */
    readonly index: number;
    /** Word it belongs to. */
    readonly word: number;
    /** Letter with nikud. */
    readonly cluster: string;
    /** Letter alone. */
    readonly base: string;
    /** Whether it opens its word, i.e. is part of the acrostic. */
    readonly initial: boolean;
    /** Commandment wording it belongs to. */
    readonly part: TPiyutPart;
}

/** The letters of one word inside one triangle row; a word broken by a row end gives two segments. */
export interface ITriangleSegment {
    /** Word the letters belong to. */
    readonly word: number;
    /** Letter indices, in reading order. */
    readonly letters: readonly number[];
}

/** The piyut split into lines, words, letters and triangle rows. */
export interface IPiyutModel {
    /** Word indices per line. */
    readonly lines: readonly (readonly number[])[];
    /** All words in order. */
    readonly words: readonly IPiyutWord[];
    /** All letters in order. */
    readonly letters: readonly IPiyutLetter[];
    /** Letter indices per triangle row: row r holds r + 1 letters. */
    readonly rows: readonly (readonly number[])[];
    /** The same rows, grouped into word segments. */
    readonly segments: readonly (readonly ITriangleSegment[])[];
}
