/** @rstest-environment jsdom */
import {afterEach, beforeEach, describe, expect, it} from '@rstest/core';
import {PIYUT_HEBREW} from '@/content/piyut/PIYUT_HEBREW';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {PIYUT_MODEL} from '@/model/piyut/PIYUT_MODEL';
import type {IMountedPage} from '../helpers/mountPage';
import {mountPage, resetDocument} from '../helpers/mountPage';

let page: IMountedPage;

/**
 * All elements matching a selector.
 *
 * @param selector - CSS selector
 */
function all(selector: string): HTMLElement[] {
    return [...page.container.querySelectorAll<HTMLElement>(selector)];
}

/**
 * The first element matching a selector.
 *
 * @param selector - CSS selector
 */
function one(selector: string): HTMLElement {
    const found = page.container.querySelector<HTMLElement>(selector);
    if (found === null) {
        throw new Error(`nothing matches ${selector}`);
    }
    return found;
}

/**
 * The toggle chip with a label.
 *
 * @param label - its text
 */
function chip(label: string): HTMLButtonElement {
    const found = all('.toggle-chip').find((button) => button.textContent === label);
    if (found === undefined) {
        throw new Error(`no chip ${label}`);
    }
    return found as HTMLButtonElement;
}

/**
 * Clicks an element and waits for React.
 *
 * @param element - what to click
 */
async function click(element: HTMLElement): Promise<void> {
    await page.act(() => element.click());
}

beforeEach(async () => {
    resetDocument('/en/');
    page = await mountPage('en');
});

afterEach(async () => {
    await page.unmount();
});

describe('picking a word', () => {
    it('shows a hint until a word is picked', () => {
        expect(one('.details-hint').textContent).toBe(DICTIONARIES.en.triangle.hint);
        expect(page.container.querySelector('.word-details')).toBeNull();
    });

    it('shows the word, its line and its place in the commandment when a word of the text is pressed', async () => {
        const words = all('.piyut-word');
        expect(words).toHaveLength(114);
        await click(words[5] as HTMLElement);
        const word = PIYUT_MODEL.words[5];
        expect(one('.details-word').textContent).toBe(word?.text);
        expect(one('.details-line').textContent).toBe(PIYUT_HEBREW[word?.line ?? 0]);
        expect(one('.details-meta').textContent).toContain(`${(word?.line ?? 0) + 1}`);
        expect(one('.details-source').textContent).toContain('Shemot');
        expect(one('.details-translation').textContent?.length).toBeGreaterThan(0);
        expect(words[5]?.getAttribute('aria-pressed')).toBe('true');
        expect(all('.triangle-word[data-selected="true"]').length).toBeGreaterThan(0);
    });

    it('names the Devarim wording for a word of the second part', async () => {
        await click(all('.piyut-word')[100] as HTMLElement);
        expect(one('.details-source').textContent).toContain('Devarim');
    });

    it('drops the pick when the same word is pressed again, or on clear', async () => {
        const words = all('.piyut-word');
        await click(words[7] as HTMLElement);
        await click(words[7] as HTMLElement);
        expect(page.container.querySelector('.word-details')).toBeNull();
        await click(words[8] as HTMLElement);
        await click(one('.clear-button'));
        expect(page.container.querySelector('.word-details')).toBeNull();
        expect(one('.details-hint')).toBeTruthy();
    });

    it('picks the word of a triangle letter', async () => {
        const letter = all('.triangle-letter')[0] as HTMLElement;
        await click(letter);
        expect(one('.details-word').textContent).toBe(PIYUT_MODEL.words[PIYUT_MODEL.letters[0]?.word ?? 0]?.text);
    });

    it('shows no translation on the Hebrew page', async () => {
        await page.act(() => {
            one('.locale-link[hreflang="he"]').click();
        });
        await click(all('.piyut-word')[3] as HTMLElement);
        expect(page.container.querySelector('.details-translation')).toBeNull();
        expect(one('.details-word')).toBeTruthy();
    });
});

describe('triangle switches', () => {
    const labels = DICTIONARIES.en.triangle;

    it('start with the part colours on and the rest off', () => {
        expect(chip(labels.parts).getAttribute('aria-pressed')).toBe('true');
        expect(chip(labels.acrostic).getAttribute('aria-pressed')).toBe('false');
        expect(chip(labels.nikud).getAttribute('aria-pressed')).toBe('false');
        expect(chip(labels.flipped).getAttribute('aria-pressed')).toBe('false');
        expect(all('.triangle-letter')).toHaveLength(465);
    });

    it('light the opening letters when the acrostic is on', async () => {
        await click(chip(labels.acrostic));
        expect(chip(labels.acrostic).getAttribute('aria-pressed')).toBe('true');
        expect(all('.triangle-letter[data-mark="acrostic"]')).toHaveLength(114);
        expect(all('.word-initial[data-mark="acrostic"]')).toHaveLength(114);
    });

    it('colour the two wordings apart, and stop when parts are switched off', async () => {
        const shmot = all('.triangle-letter[data-mark="shmot"]').length;
        const dvarim = all('.triangle-letter[data-mark="dvarim"]').length;
        expect([shmot, dvarim]).toEqual([224, 241]);
        await click(chip(labels.parts));
        expect(all('.triangle-letter[data-mark]')).toHaveLength(0);
    });

    it('show the letters with nikud on request', async () => {
        const bare = all('.triangle-letter').map((cell) => cell.textContent).join('');
        await click(chip(labels.nikud));
        const marked = all('.triangle-letter').map((cell) => cell.textContent).join('');
        expect(marked.length).toBeGreaterThan(bare.length);
        expect(marked.normalize('NFC')).not.toBe(bare);
    });

    it('turn the apex down', async () => {
        const rows = (): number[] => all('.triangle-row').map((row) => row.querySelectorAll('.triangle-letter').length);
        expect(rows()[0]).toBe(1);
        await click(chip(labels.flipped));
        expect(rows()[0]).toBe(30);
        expect(rows().at(-1)).toBe(1);
    });
});
