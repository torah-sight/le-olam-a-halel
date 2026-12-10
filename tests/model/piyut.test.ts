import {describe, expect, it} from '@rstest/core';
import {PIYUT_HEBREW} from '@/content/piyut/PIYUT_HEBREW';
import {buildPiyutModel} from '@/model/piyut/buildPiyutModel';
import {PIYUT_MODEL} from '@/model/piyut/PIYUT_MODEL';
import {SHMOT_LINE_COUNT} from '@/model/piyut/SHMOT_LINE_COUNT';

describe('buildPiyutModel', () => {
    it('splits lines into words and words into letters', () => {
        const model = buildPiyutModel(['אב גדה', 'ו']);
        expect(model.lines).toEqual([[0, 1], [2]]);
        expect(model.words.map((word) => word.text)).toEqual(['אב', 'גדה', 'ו']);
        expect(model.letters.map((letter) => letter.base).join('')).toBe('אבגדהו');
        expect(model.rows).toEqual([[0], [1, 2], [3, 4, 5]]);
    });

    it('marks the first letter of each word as the acrostic letter', () => {
        const model = buildPiyutModel(['אב גד']);
        expect(model.letters.map((letter) => letter.initial)).toEqual([true, false, true, false]);
        expect(model.words.map((word) => word.initial)).toEqual(['א', 'ג']);
        expect(model.words.map((word) => word.rest)).toEqual(['ב', 'ד']);
        expect(model.words.map((word) => word.firstLetter)).toEqual([0, 2]);
    });

    it('keeps nikud with the letter and the word text whole', () => {
        const model = buildPiyutModel(['שָׁלוֹם']);
        expect(model.words[0]?.text).toBe('שָׁלוֹם');
        expect(model.words[0]?.letters).toHaveLength(4);
        expect(model.words[0]?.initial).toBe('שָׁ');
    });

    it('gives the first ten lines to Shemot and the rest to Devarim', () => {
        const lines = Array.from({length: SHMOT_LINE_COUNT + 1}, () => 'א');
        const model = buildPiyutModel(lines);
        expect(model.words.map((word) => word.part)).toEqual([
            ...Array.from({length: SHMOT_LINE_COUNT}, () => 'shmot'),
            'dvarim',
        ]);
        expect(model.letters.at(-1)?.part).toBe('dvarim');
    });

    it('splits words at the maqaf', () => {
        expect(buildPiyutModel(['אב־גד']).words.map((word) => word.text)).toEqual(['אב', 'גד']);
    });

    it('builds an empty model from no lines', () => {
        const model = buildPiyutModel([]);
        expect(model.words).toEqual([]);
        expect(model.rows).toEqual([]);
        expect(model.segments).toEqual([]);
    });
});

describe('PIYUT_MODEL', () => {
    it('has 22 lines, 114 words and 465 letters', () => {
        expect(PIYUT_MODEL.lines).toHaveLength(22);
        expect(PIYUT_MODEL.words).toHaveLength(114);
        expect(PIYUT_MODEL.letters).toHaveLength(465);
    });

    it('has 30 full triangle rows, row r holding r + 1 letters', () => {
        expect(PIYUT_MODEL.rows).toHaveLength(30);
        PIYUT_MODEL.rows.forEach((row, index) => expect(row).toHaveLength(index + 1));
        expect(PIYUT_MODEL.segments).toHaveLength(30);
    });

    it('splits into 54 + 60 words and 224 + 241 letters between the two wordings', () => {
        const words = (part: string): number => PIYUT_MODEL.words.filter((word) => word.part === part).length;
        const letters = (part: string): number => PIYUT_MODEL.letters.filter((letter) => letter.part === part).length;
        expect([words('shmot'), words('dvarim')]).toEqual([54, 60]);
        expect([letters('shmot'), letters('dvarim')]).toEqual([224, 241]);
    });

    it('keeps words, lines and letters consistent with one another', () => {
        PIYUT_MODEL.words.forEach((word, index) => {
            expect(word.index).toBe(index);
            expect(PIYUT_MODEL.lines[word.line]).toContain(index);
            expect(word.text).toBe(word.initial + word.rest);
            expect(word.letters.join('')).toBe(word.text);
            expect(PIYUT_MODEL.letters[word.firstLetter]?.word).toBe(index);
            expect(PIYUT_MODEL.letters[word.firstLetter]?.initial).toBe(true);
        });
        expect(PIYUT_MODEL.letters.filter((letter) => letter.initial)).toHaveLength(114);
        expect(PIYUT_MODEL.lines.flat()).toEqual(Array.from({length: 114}, (_, i) => i));
    });

    it('covers every letter exactly once in the triangle segments', () => {
        const covered = PIYUT_MODEL.segments.flatMap((row) => row.flatMap((segment) => segment.letters));
        expect(covered).toEqual(Array.from({length: 465}, (_, i) => i));
    });

    it('is built from the verbatim text', () => {
        expect(PIYUT_HEBREW).toHaveLength(22);
        PIYUT_MODEL.lines.forEach((words, line) => {
            const text = words.map((index) => PIYUT_MODEL.words[index]?.text).join(' ');
            expect(text.normalize('NFC')).toBe((PIYUT_HEBREW[line] ?? '').normalize('NFC'));
        });
    });
});
