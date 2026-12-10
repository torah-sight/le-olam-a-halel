/** @rstest-environment jsdom */
import {afterEach, beforeEach, describe, expect, it} from '@rstest/core';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import type {IMountedPage} from '../helpers/mountPage';
import {mountPage, resetDocument} from '../helpers/mountPage';

let page: IMountedPage;

/** The theme button. */
function toggle(): HTMLButtonElement {
    const button = page.container.querySelector<HTMLButtonElement>('.theme-toggle');
    if (button === null) {
        throw new Error('no theme button');
    }
    return button;
}

/** Presses the theme button. */
async function press(): Promise<void> {
    await page.act(() => toggle().click());
}

afterEach(async () => {
    await page.unmount();
});

describe('theme toggle', () => {
    beforeEach(async () => {
        resetDocument('/en/');
        page = await mountPage('en');
    });

    it('starts light and offers the dark theme', () => {
        expect(document.documentElement.dataset['theme']).toBe('light');
        expect(toggle().getAttribute('aria-label')).toBe(DICTIONARIES.en.theme.toDark);
    });

    it('flips the theme of the document and remembers the choice', async () => {
        await press();
        expect(document.documentElement.dataset['theme']).toBe('dark');
        expect(window.localStorage.getItem('theme')).toBe('dark');
        expect(toggle().getAttribute('aria-label')).toBe(DICTIONARIES.en.theme.toLight);
        await press();
        expect(document.documentElement.dataset['theme']).toBe('light');
        expect(window.localStorage.getItem('theme')).toBe('light');
    });

    it('speaks the language of the page', async () => {
        await page.act(() => {
            page.container.querySelector<HTMLAnchorElement>('.locale-link[hreflang="ru"]')?.click();
        });
        expect(toggle().getAttribute('aria-label')).toBe(DICTIONARIES.ru.theme.toDark);
    });
});

describe('theme chosen before the page loaded', () => {
    it('takes the one the head script put on the document, and does not store it', async () => {
        resetDocument('/en/');
        document.documentElement.dataset['theme'] = 'dark';
        page = await mountPage('en');
        expect(document.documentElement.dataset['theme']).toBe('dark');
        expect(window.localStorage.getItem('theme')).toBeNull();
        expect(toggle().getAttribute('aria-label')).toBe(DICTIONARIES.en.theme.toLight);
    });
});
