import {letterClusters} from '@/model/hebrew/letterClusters';
import {splitWords} from '@/model/hebrew/splitWords';
import type {IPiyutLetter, IPiyutModel, IPiyutWord} from '@/model/piyut/IPiyutModel';
import {rowSegments} from '@/model/piyut/rowSegments';
import {SHMOT_LINE_COUNT} from '@/model/piyut/SHMOT_LINE_COUNT';
import {triangleRows} from '@/model/piyut/triangleRows';

/** Words and letters collected so far. */
interface IBuildState {
    /** Word indices per line. */
    readonly lines: number[][];
    /** Words so far. */
    readonly words: IPiyutWord[];
    /** Letters so far. */
    readonly letters: IPiyutLetter[];
}

/**
 * Appends one word and its letters.
 *
 * @param state - collected words and letters
 * @param line - line index
 * @param text - the word with nikud
 */
function addWord(state: IBuildState, line: number, text: string): number {
    const index = state.words.length;
    const part = line < SHMOT_LINE_COUNT ? 'shmot' : 'dvarim';
    const letters = letterClusters(text);
    const firstLetter = state.letters.length;
    const initial = letters[0] ?? '';
    const rest = letters.slice(1).join('');
    state.words.push({index, line, text: initial + rest, initial, rest, letters, firstLetter, part});
    letters.forEach((cluster, offset) => {
        state.letters.push({
            index: firstLetter + offset,
            word: index,
            cluster,
            base: cluster.charAt(0),
            initial: offset === 0,
            part,
        });
    });
    return index;
}

/**
 * Splits the piyut into lines, words, letters and triangle rows.
 *
 * @param hebrew - the lines of the piyut with nikud
 */
export function buildPiyutModel(hebrew: readonly string[]): IPiyutModel {
    const state: IBuildState = {lines: [], words: [], letters: []};
    hebrew.forEach((text, line) => {
        state.lines.push(splitWords(text).map((word) => addWord(state, line, word)));
    });
    const rows = triangleRows(state.letters.length);
    const segments = rows.map((row) => rowSegments(row, state.letters));
    return {...state, rows, segments};
}
