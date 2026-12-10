/** @rstest-environment jsdom */
import {afterEach, beforeEach, describe, expect, it, rs} from '@rstest/core';
import {glossRu} from '@/content/piyut/glossRu';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import type {IMountedPage} from '../helpers/mountPage';
import {mountPage, resetDocument} from '../helpers/mountPage';

let page: IMountedPage;

/**
 * The switcher link of a language.
 *
 * @param locale - language
 */
function link(locale: string): HTMLAnchorElement {
    const found = page.container.querySelector<HTMLAnchorElement>(`.locale-link[hreflang="${locale}"]`);
    if (found === null) {
        throw new Error(`no link for ${locale}`);
    }
    return found;
}

/**
 * Clicks a link and tells whether the page left the click to the browser.
 *
 * @param target - link to click
 * @param init - mouse event options
 */
async function click(target: HTMLElement, init: MouseEventInit = {}): Promise<boolean> {
    let leftToBrowser = false;
    const spy = (event: Event): void => {
        leftToBrowser = !event.defaultPrevented;
        event.preventDefault();
    };
    document.addEventListener('click', spy);
    await page.act(() => {
        target.dispatchEvent(new MouseEvent('click', {bubbles: true, cancelable: true, button: 0, ...init}));
    });
    document.removeEventListener('click', spy);
    return leftToBrowser;
}

/** Lets the History API deliver its popstate. */
function settle(): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 30));
}

beforeEach(async () => {
    resetDocument('/en/');
    page = await mountPage('en');
});

afterEach(async () => {
    await page.unmount();
    rs.restoreAllMocks();
});

describe('switching the language in place', () => {
    it('changes the text, the document and the address without leaving the page', async () => {
        const marker = document.createElement('i');
        document.body.appendChild(marker);
        expect(await click(link('ru'))).toBe(false);
        expect(page.container.querySelector('.line-translation')?.textContent).toBe(glossRu.translation[0]);
        expect(document.documentElement.lang).toBe('ru');
        expect(document.documentElement.dir).toBe('ltr');
        expect(document.title).toBe(DICTIONARIES.ru.meta.title);
        expect(window.location.pathname).toBe('/ru/');
        expect(link('ru').getAttribute('aria-current')).toBe('page');
        expect(link('en').getAttribute('aria-current')).toBeNull();
        expect(marker.isConnected).toBe(true);
    });

    it('turns the page right-to-left for Hebrew and drops the translation', async () => {
        await click(link('he'));
        expect(document.documentElement.dir).toBe('rtl');
        expect(window.location.pathname).toBe('/he/');
        expect(page.container.querySelector('.line-translation')).toBeNull();
        expect(page.container.querySelector('.heart-caption')).toBeNull();
    });

    it('does nothing for a click on the language already shown', async () => {
        const length = window.history.length;
        expect(await click(link('en'))).toBe(false);
        expect(window.history.length).toBe(length);
        expect(window.location.pathname).toBe('/en/');
    });

    it('leaves a click with a modifier key to the browser', async () => {
        expect(await click(link('ru'), {ctrlKey: true})).toBe(true);
        expect(document.documentElement.lang).toBe('en');
        expect(window.location.pathname).toBe('/en/');
    });

    it('follows the back and forward buttons', async () => {
        await click(link('ru'));
        await click(link('he'));
        await page.act(async () => {
            window.history.back();
            await settle();
        });
        expect(document.documentElement.lang).toBe('ru');
        await page.act(async () => {
            window.history.back();
            await settle();
        });
        expect(document.documentElement.lang).toBe('en');
        await page.act(async () => {
            window.history.forward();
            await settle();
        });
        expect(document.documentElement.lang).toBe('ru');
    });
});

describe('opening a page', () => {
    it('adopts the language of the address when it differs from the one rendered', async () => {
        await page.unmount();
        resetDocument('/he/');
        page = await mountPage('en');
        expect(document.documentElement.lang).toBe('he');
        expect(document.documentElement.dir).toBe('rtl');
        expect(link('he').getAttribute('aria-current')).toBe('page');
    });
});
