import {describe, expect, it} from '@rstest/core';
import {baseLetter} from '@/model/hebrew/baseLetter';
import {letterClusters} from '@/model/hebrew/letterClusters';
import {splitWords} from '@/model/hebrew/splitWords';

const MAQAF = '־';

describe('baseLetter', () => {
    it('turns every final form into its regular letter', () => {
        expect(['ך', 'ם', 'ן', 'ף', 'ץ'].map(baseLetter)).toEqual(['כ', 'מ', 'נ', 'פ', 'צ']);
    });

    it('keeps a regular letter and drops the marks after it', () => {
        expect(baseLetter('א')).toBe('א');
        expect(baseLetter('בְּ')).toBe('ב');
        expect(baseLetter('םָ')).toBe('מ');
    });
});

describe('letterClusters', () => {
    it('keeps nikud, dagesh and the shin dot with their letter', () => {
        const clusters = letterClusters('שָׁלוֹם');
        expect(clusters).toHaveLength(4);
        expect(clusters.map(baseLetter)).toEqual(['ש', 'ל', 'ו', 'מ']);
        expect(clusters[0]).toBe('שָׁ');
    });

    it('works on bare letters', () => {
        expect(letterClusters('אבג')).toEqual(['א', 'ב', 'ג']);
    });

    it('leaves out the maqaf, spaces, digits and Latin letters', () => {
        expect(letterClusters(`א${MAQAF}ב ג 1 x`)).toEqual(['א', 'ב', 'ג']);
    });

    it('returns nothing for text without Hebrew', () => {
        expect(letterClusters('')).toEqual([]);
        expect(letterClusters('abc')).toEqual([]);
    });
});

describe('splitWords', () => {
    it('splits at spaces of any width', () => {
        expect(splitWords('אב  גד\tהו')).toEqual(['אב', 'גד', 'הו']);
    });

    it('splits at the maqaf but does not merge words', () => {
        expect(splitWords(`כל${MAQAF}יום`)).toEqual(['כל', 'יום']);
    });

    it('drops empty pieces', () => {
        expect(splitWords('')).toEqual([]);
        expect(splitWords(`  ${MAQAF} `)).toEqual([]);
    });
});
