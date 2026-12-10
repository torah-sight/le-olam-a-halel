import type {IPiyutLetter, ITriangleSegment} from '@/model/piyut/IPiyutModel';

/**
 * Groups the letters of one triangle row by the word they belong to.
 *
 * @param row - letter indices of the row
 * @param letters - all letters of the piyut
 */
export function rowSegments(row: readonly number[], letters: readonly IPiyutLetter[]): ITriangleSegment[] {
    const segments: {word: number; letters: number[]}[] = [];
    for (const index of row) {
        const word = letters[index]?.word ?? -1;
        const last = segments.at(-1);
        if (last !== undefined && last.word === word) {
            last.letters.push(index);
        } else {
            segments.push({word, letters: [index]});
        }
    }
    return segments;
}
