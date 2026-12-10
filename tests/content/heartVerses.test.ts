import {describe, expect, it} from '@rstest/core';
import {HEART_VERSES} from '@/content/heart/HEART_VERSES';
import {letterClusters} from '@/model/hebrew/letterClusters';
import {splitByParts} from '@/model/echoes/splitByParts';

describe('verses about the Torah on the heart', () => {
    it('are the eleven verses, in the order of the Tanakh', () => {
        expect(HEART_VERSES.map((verse) => verse.reference.en)).toEqual([
            'Devarim 6:6',
            'Devarim 11:18',
            'Devarim 30:6',
            'Devarim 30:14',
            'Yeshayahu 51:7',
            'Yirmeyahu 31:32',
            'Tehillim 37:31',
            'Tehillim 40:9',
            'Tehillim 119:11',
            'Mishlei 3:3',
            'Mishlei 7:3',
        ]);
    });

    it('carry Hebrew with nikud and no cantillation, the Name written as ה׳', () => {
        for (const verse of HEART_VERSES) {
            expect(letterClusters(verse.hebrew).length).toBeGreaterThan(5);
            expect(/[ְ-ּ]/u.test(verse.hebrew)).toBe(true);
            expect(/[֑-֯]/u.test(verse.hebrew)).toBe(false);
            expect(verse.hebrew).not.toMatch(/יְהוָה|יְהֹוָה/u);
        }
    });

    it('speak of the heart: ל-ב in every verse except the one that says "within me"', () => {
        const withHeart = HEART_VERSES.filter((verse) => /ל[ְ-ׇ]*ב/u.test(verse.hebrew));
        expect(withHeart).toHaveLength(10);
        expect(HEART_VERSES.filter((verse) => !withHeart.includes(verse)).map((v) => v.reference.en)).toEqual([
            'Tehillim 40:9',
        ]);
    });

    it('mark parts that stand in the verse and in both translations', () => {
        for (const verse of HEART_VERSES) {
            expect(splitByParts(verse.hebrew, verse.mark)).not.toBeNull();
            for (const locale of ['en', 'ru'] as const) {
                const gloss = verse.gloss[locale];
                expect(gloss).not.toBeNull();
                expect(splitByParts(gloss?.translation ?? '', gloss?.mark ?? ['?'])).not.toBeNull();
                expect(gloss?.translit.length).toBeGreaterThan(10);
            }
            expect(verse.gloss.he).toBeNull();
        }
    });

    it('name every verse in every language', () => {
        for (const verse of HEART_VERSES) {
            expect(verse.reference.ru.length).toBeGreaterThan(5);
            expect(verse.reference.he.length).toBeGreaterThan(5);
            expect(/[א-ת]/u.test(verse.reference.he)).toBe(true);
        }
    });

    it('keep the Russian transliteration free of an initial h, as the piyut does', () => {
        for (const verse of HEART_VERSES) {
            const words = (verse.gloss.ru?.translit ?? '').split(/[\s-]+/u);
            expect(words.filter((word) => /^h/iu.test(word))).toEqual([]);
        }
    });
});
