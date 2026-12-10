import {baseLetter} from '@/model/hebrew/baseLetter';
import {letterClusters} from '@/model/hebrew/letterClusters';
import {splitWords} from '@/model/hebrew/splitWords';

/** Standard values: final letters count as regular ones, nikud is ignored. */
const VALUE: Readonly<Record<string, number>> = {
    א: 1, ב: 2, ג: 3, ד: 4, ה: 5, ו: 6, ז: 7, ח: 8, ט: 9, י: 10, כ: 20, ל: 30, מ: 40, נ: 50, ס: 60, ע: 70, פ: 80,
    צ: 90, ק: 100, ר: 200, ש: 300, ת: 400,
};

/**
 * Standard gematria of a Hebrew text; maqaf-joined words are counted separately.
 *
 * @param text - Hebrew with or without nikud
 */
export function gematria(text: string): number {
    return splitWords(text)
        .flatMap(letterClusters)
        .reduce((sum, cluster) => sum + (VALUE[baseLetter(cluster)] ?? 0), 0);
}
