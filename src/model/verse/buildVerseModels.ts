import type {ICommandmentVerse} from '@/content/torah/ICommandmentVerse';
import {baseLetter} from '@/model/hebrew/baseLetter';
import {letterClusters} from '@/model/hebrew/letterClusters';
import {splitWords} from '@/model/hebrew/splitWords';
import type {IPiyutModel} from '@/model/piyut/IPiyutModel';
import type {IVerseModel, IVerseWord} from '@/model/verse/IVerseModel';

/** Walks the verse letters in order, pairing each with the next piyut word. */
interface ICursor {
    /** Next piyut word to pair. */
    next: number;
    /** The piyut. */
    readonly piyut: IPiyutModel;
}

/**
 * Pairs one verse letter with the next piyut word; fails the build if their letters differ.
 *
 * @param cursor - pairing position
 * @param cluster - verse letter with nikud
 */
function pairLetter(cursor: ICursor, cluster: string): {cluster: string; word: number} {
    const word = cursor.next;
    const opening = cursor.piyut.words[word]?.letters[0] ?? '';
    if (baseLetter(opening) !== baseLetter(cluster)) {
        throw new Error(`acrostic broken at word ${word + 1}: verse has ${cluster}, piyut word opens with ${opening}`);
    }
    cursor.next++;
    return {cluster, word};
}

/**
 * Splits one verse line into words of paired letters.
 *
 * @param cursor - pairing position
 * @param line - verse line with nikud
 */
function verseLine(cursor: ICursor, line: string): IVerseWord[] {
    return splitWords(line).map((text, index) => ({
        index,
        letters: letterClusters(text).map((cluster) => pairLetter(cursor, cluster)),
    }));
}

/**
 * Links every letter of the commandment verses to the piyut word it opens, in order.
 * Throws when the acrostic does not hold, so an edited text cannot ship broken.
 *
 * @param verses - Shemot then Devarim
 * @param piyut - the piyut model
 */
export function buildVerseModels(verses: readonly ICommandmentVerse[], piyut: IPiyutModel): IVerseModel[] {
    const cursor: ICursor = {next: 0, piyut};
    const models = verses.map((verse) => ({
        verse,
        lines: verse.hebrew.map((line) => verseLine(cursor, line)),
    }));
    if (cursor.next !== piyut.words.length) {
        throw new Error(`acrostic length: verses have ${cursor.next} letters, piyut has ${piyut.words.length} words`);
    }
    return models;
}
