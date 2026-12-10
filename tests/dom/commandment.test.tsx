/** @rstest-environment jsdom */
import {afterEach, beforeEach, describe, expect, it} from '@rstest/core';
import {VERSE_MODELS} from '@/model/verse/VERSE_MODELS';
import type {IMountedPage} from '../helpers/mountPage';
import {mountPage, resetDocument} from '../helpers/mountPage';

let page: IMountedPage;

beforeEach(async () => {
    resetDocument('/en/');
    page = await mountPage('en');
});

afterEach(async () => {
    await page.unmount();
});

describe('the commandment verses', () => {
    it('show every letter of both verses as a button', () => {
        const letters = page.container.querySelectorAll('.verse-letter');
        expect(letters).toHaveLength(114);
        expect(page.container.querySelectorAll('.verse-card')).toHaveLength(2);
    });

    it('pick the piyut word a letter opens, and drop the pick on a second press', async () => {
        const letters = [...page.container.querySelectorAll<HTMLButtonElement>('.verse-letter')];
        const target = letters[60] as HTMLButtonElement;
        const word = VERSE_MODELS.flatMap((model) => model.lines.flat().flatMap((w) => w.letters))[60]?.word ?? -1;
        await page.act(() => target.click());
        expect(target.getAttribute('aria-pressed')).toBe('true');
        const words = [...page.container.querySelectorAll<HTMLElement>('.piyut-word')];
        expect(words[word]?.getAttribute('aria-pressed')).toBe('true');
        expect(page.container.querySelector('.word-details')).not.toBeNull();
        await page.act(() => target.click());
        expect(target.getAttribute('aria-pressed')).toBe('false');
        expect(page.container.querySelector('.word-details')).toBeNull();
    });
});
