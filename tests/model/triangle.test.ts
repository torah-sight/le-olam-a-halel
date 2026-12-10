import {describe, expect, it} from '@rstest/core';
import type {IPiyutLetter} from '@/model/piyut/IPiyutModel';
import {rowSegments} from '@/model/piyut/rowSegments';
import {triangleRows} from '@/model/piyut/triangleRows';

/**
 * A letter of a word, for the row tests.
 *
 * @param index - letter index
 * @param word - word index
 */
function letter(index: number, word: number): IPiyutLetter {
    return {index, word, cluster: 'א', base: 'א', initial: false, part: 'shmot'};
}

describe('triangleRows', () => {
    it('has no rows for no letters', () => {
        expect(triangleRows(0)).toEqual([]);
    });

    it('lays out a triangular number exactly', () => {
        expect(triangleRows(6)).toEqual([[0], [1, 2], [3, 4, 5]]);
    });

    it('shortens the last row when the count is not triangular', () => {
        expect(triangleRows(4)).toEqual([[0], [1, 2], [3]]);
    });

    it('turns 465 letters into 30 full rows', () => {
        const rows = triangleRows(465);
        expect(rows).toHaveLength(30);
        rows.forEach((row, index) => expect(row).toHaveLength(index + 1));
        expect(rows.flat()).toEqual(Array.from({length: 465}, (_, i) => i));
    });
});

describe('rowSegments', () => {
    it('groups a row by word, in order', () => {
        const letters = [letter(0, 0), letter(1, 0), letter(2, 1), letter(3, 1), letter(4, 1)];
        expect(rowSegments([0, 1, 2], letters)).toEqual([
            {word: 0, letters: [0, 1]},
            {word: 1, letters: [2]},
        ]);
    });

    it('gives a word broken by a row end one segment per row', () => {
        const letters = [letter(0, 0), letter(1, 0), letter(2, 0)];
        expect(rowSegments([0], letters)).toEqual([{word: 0, letters: [0]}]);
        expect(rowSegments([1, 2], letters)).toEqual([{word: 0, letters: [1, 2]}]);
    });

    it('marks an unknown letter with word -1', () => {
        expect(rowSegments([9], [])).toEqual([{word: -1, letters: [9]}]);
    });
});
