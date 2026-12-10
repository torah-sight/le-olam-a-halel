import {describe, expect, it} from '@rstest/core';
import type {ICommandmentVerse} from '@/content/torah/ICommandmentVerse';
import {baseLetter} from '@/model/hebrew/baseLetter';
import {buildPiyutModel} from '@/model/piyut/buildPiyutModel';
import {PIYUT_MODEL} from '@/model/piyut/PIYUT_MODEL';
import {buildVerseModels} from '@/model/verse/buildVerseModels';
import {VERSE_MODELS} from '@/model/verse/VERSE_MODELS';
import {VERSE_SOURCE_OF_WORD} from '@/model/verse/VERSE_SOURCE_OF_WORD';

/**
 * A verse with the given Hebrew lines and no glosses.
 *
 * @param hebrew - verse lines
 */
function verse(...hebrew: string[]): ICommandmentVerse {
    const reference = {en: 'x', ru: 'x', he: 'x'};
    return {reference, hebrew, gloss: {en: null, ru: null, he: null}};
}

describe('buildVerseModels', () => {
    it('pairs every verse letter with the next piyut word', () => {
        const piyut = buildPiyutModel(['אבג דהו']);
        const [model] = buildVerseModels([verse('אד')], piyut);
        expect(model?.lines).toEqual([[{index: 0, letters: [{cluster: 'א', word: 0}, {cluster: 'ד', word: 1}]}]]);
    });

    it('compares letters in their regular form, so a final letter matches its regular one', () => {
        expect(() => buildVerseModels([verse('ם')], buildPiyutModel(['מ']))).not.toThrow();
    });

    it('fails when a word opens with another letter than the verse', () => {
        expect(() => buildVerseModels([verse('אב')], buildPiyutModel(['אב גד']))).toThrow(/acrostic broken at word 2/);
    });

    it('fails when the verses have fewer letters than the piyut has words', () => {
        expect(() => buildVerseModels([verse('א')], buildPiyutModel(['אב גד']))).toThrow(/acrostic length/);
    });

    it('fails when the verses have more letters than the piyut has words', () => {
        expect(() => buildVerseModels([verse('אג')], buildPiyutModel(['אב']))).toThrow();
    });
});

describe('VERSE_MODELS', () => {
    it('holds the two wordings with 54 and 60 letters', () => {
        const letters = VERSE_MODELS.map((model) => model.lines.flat().flatMap((word) => word.letters).length);
        expect(letters).toEqual([54, 60]);
    });

    it('links every piyut word to exactly one verse letter, in order', () => {
        const words = VERSE_MODELS.flatMap((model) => model.lines.flat().flatMap((word) => word.letters));
        expect(words.map((letter) => letter.word)).toEqual(Array.from({length: 114}, (_, i) => i));
    });
});

describe('VERSE_SOURCE_OF_WORD', () => {
    it('names the commandment letter behind each of the 114 words', () => {
        expect(VERSE_SOURCE_OF_WORD).toHaveLength(114);
        VERSE_SOURCE_OF_WORD.forEach((source, index) => {
            expect(baseLetter(source.cluster)).toBe(baseLetter(PIYUT_MODEL.words[index]?.initial ?? ''));
            expect(source.verse).toBe(index < 54 ? 0 : 1);
        });
    });
});
