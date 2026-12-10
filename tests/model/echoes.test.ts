import {describe, expect, it} from '@rstest/core';
import {ECHO_DATA} from '@/content/echoes/ECHO_DATA';
import type {IEcho} from '@/content/echoes/IEcho';
import {PIYUT_GLOSSES} from '@/content/piyut/PIYUT_GLOSSES';
import {PIYUT_HEBREW} from '@/content/piyut/PIYUT_HEBREW';
import {checkEchoes} from '@/model/echoes/checkEchoes';
import {ECHOES} from '@/model/echoes/ECHOES';
import {splitByParts} from '@/model/echoes/splitByParts';

/**
 * An echo of line 1 of a one-line test piyut.
 *
 * @param piyut - marked Hebrew parts
 * @param gloss - marked parts of the English line translation
 */
function echo(piyut: string[], gloss: string[]): IEcho {
    return {
        line: 1,
        piyut,
        verse: 'v',
        reference: {en: 'r', ru: 'r', he: 'r'},
        gloss: {en: {piyut: gloss, verse: 'v'}, ru: null, he: null},
    };
}

describe('splitByParts', () => {
    it('marks the parts and keeps the text between them', () => {
        expect(splitByParts('one two three four', ['two', 'four'])).toEqual([
            {text: 'one ', marked: false},
            {text: 'two', marked: true},
            {text: ' three ', marked: false},
            {text: 'four', marked: true},
        ]);
    });

    it('ignores letter case and keeps the text as written', () => {
        expect(splitByParts('And the Son', ['and the son'])).toEqual([{text: 'And the Son', marked: true}]);
    });

    it('needs the parts in the order of the text', () => {
        expect(splitByParts('one two', ['two', 'one'])).toBeNull();
    });

    it('returns null when a part is missing, and one piece when there are no parts', () => {
        expect(splitByParts('abc', ['x'])).toBeNull();
        expect(splitByParts('abc', [])).toEqual([{text: 'abc', marked: false}]);
        expect(splitByParts('', [])).toEqual([]);
    });

    it('compares Hebrew regardless of Unicode composition', () => {
        const composed = 'שָׁלוֹם'.normalize('NFC');
        expect(splitByParts(composed.normalize('NFD'), [composed])).toEqual([{text: composed, marked: true}]);
    });
});

describe('checkEchoes', () => {
    const lines = ['אב גד הו'];
    const translations = {en: ['first, second, third'], ru: null, he: null};

    it('returns the echoes when every part is found', () => {
        const echoes = [echo(['אב', 'הו'], ['first', 'third'])];
        expect(checkEchoes(echoes, lines, translations)).toBe(echoes);
    });

    it('fails when a Hebrew part is not in the line', () => {
        expect(() => checkEchoes([echo(['זח'], ['first'])], lines, translations)).toThrow(/not in the piyut text/);
    });

    it('fails when a translation part is not in the translation of the line', () => {
        expect(() => checkEchoes([echo(['אב'], ['fourth'])], lines, translations)).toThrow(/\(en\)/);
    });

    it('does not look for glosses on pages without a translation', () => {
        expect(() => checkEchoes([echo(['אב'], ['anything'])], lines, {en: null, ru: null, he: null})).not.toThrow();
    });

    it('fails for a line that does not exist', () => {
        expect(() => checkEchoes([{...echo(['אב'], ['first']), line: 5}], lines, translations)).toThrow();
    });
});

describe('ECHOES', () => {
    it('are the checked data', () => {
        expect(ECHOES).toBe(ECHO_DATA);
        expect(ECHOES).toHaveLength(9);
    });

    it('point at real lines and carry both languages of glosses', () => {
        for (const item of ECHOES) {
            expect(item.line).toBeGreaterThanOrEqual(1);
            expect(item.line).toBeLessThanOrEqual(PIYUT_HEBREW.length);
            expect(item.piyut.length).toBeGreaterThan(0);
            expect(item.gloss.he).toBeNull();
            expect(item.gloss.en?.piyut.length).toBe(item.gloss.ru?.piyut.length);
            expect(item.reference.en.length).toBeGreaterThan(0);
        }
    });

    it('mark whole parts of each line in the translations too', () => {
        for (const item of ECHOES) {
            for (const locale of ['en', 'ru'] as const) {
                const translation = PIYUT_GLOSSES[locale]?.translation[item.line - 1] ?? '';
                const gloss = item.gloss[locale];
                expect(gloss === null || splitByParts(translation, gloss.piyut) !== null).toBe(true);
            }
        }
    });
});
