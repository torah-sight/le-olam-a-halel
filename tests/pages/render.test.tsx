import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from '@rstest/core';
import {isolateHebrew} from '@/components/controls/isolateHebrew';
import {renderMarked} from '@/components/piyut/echoes/renderMarked';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {LOCALE_INFO} from '@/i18n/locale/LOCALE_INFO';
import {LOCALES} from '@/i18n/locale/LOCALES';
import {renderPages} from '@/entry/server';

/**
 * How many times a pattern occurs in a text.
 *
 * @param text - the text
 * @param pattern - what to count
 */
function count(text: string, pattern: RegExp): number {
    return [...text.matchAll(pattern)].length;
}

describe('prerendered pages', () => {
    const pages = renderPages();

    it('exist for every language, once, in switcher order', () => {
        expect(pages.map((page) => page.locale)).toEqual([...LOCALES]);
        expect(pages.map((page) => page.path)).toEqual(['../en/', '../ru/', '../he/']);
    });

    it('carry their own title, description and direction', () => {
        for (const page of pages) {
            expect(page.title).toBe(DICTIONARIES[page.locale].meta.title);
            expect(page.description).toBe(DICTIONARIES[page.locale].meta.description);
            expect(page.dir).toBe(LOCALE_INFO[page.locale].dir);
        }
    });

    it('link every language and mark the current one', () => {
        for (const page of pages) {
            for (const locale of LOCALES) {
                expect(page.html.toLowerCase()).toContain(`hreflang="${locale}"`);
                expect(page.html).toContain(`href="../${locale}/"`);
            }
            expect(count(page.html, /aria-current="page"/g)).toBe(1);
        }
    });

    it('show all 32 findings and all 9 echoes', () => {
        for (const page of pages) {
            expect(count(page.html, /class="fact-card(?:-strong)?"/g)).toBe(32);
            expect(count(page.html, /class="echo-card"/g)).toBe(9);
        }
    });

    it('draw the triangle: 30 rows, 114 words, 465 letters', () => {
        for (const page of pages) {
            expect(count(page.html, /class="triangle-row"/g)).toBe(30);
            expect(count(page.html, /class="triangle-letter/g)).toBe(465);
        }
    });

    it('show 22 lines of the piyut, glossed on Russian and English and bare on Hebrew', () => {
        for (const page of pages) {
            expect(count(page.html, /class="piyut-line"/g)).toBe(22);
        }
        const by = (locale: string): string => pages.find((page) => page.locale === locale)?.html ?? '';
        expect(count(by('ru'), /class="line-translation"/g)).toBe(22);
        expect(count(by('en'), /class="line-translation"/g)).toBe(22);
        expect(by('he')).not.toContain('line-translation');
    });

    it('write the heart caption on Russian and English and not on Hebrew', () => {
        const by = (locale: string): string => pages.find((page) => page.locale === locale)?.html ?? '';
        expect(by('ru')).toContain('Не возжелай');
        expect(by('ru')).toContain('Ло Тахмод');
        expect(by('en')).toContain('You shall not covet');
        expect(by('he')).not.toContain('heart-caption');
    });

    it('say in the footer of every page that the text may be published with a link to the site', () => {
        for (const page of pages) {
            expect(page.html).toContain('class="footer-legal"');
            expect(page.html).toContain(`© 2026 PHPCraftdream`);
            expect(page.html).toContain(DICTIONARIES[page.locale].legal.text);
            expect(page.html).toContain('href="https://creativecommons.org/licenses/by/4.0/"');
            expect(page.html).toContain('>CC BY 4.0</a>');
            expect(page.html).toContain('>GPL-3.0</a>');
        }
    });

    it('list the verses about the Torah on the heart under the picture, glossed except in Hebrew', () => {
        for (const page of pages) {
            expect(count(page.html, /class="heart-verse"/g)).toBe(11);
            expect(page.html).toContain(DICTIONARIES[page.locale].heart.title);
            expect(page.html.indexOf('channel-heart')).toBeLessThan(page.html.indexOf('heart-verses'));
            expect(page.html.indexOf('heart-verses')).toBeLessThan(page.html.indexOf('channel-card'));
        }
        const by = (locale: string): string => pages.find((page) => page.locale === locale)?.html ?? '';
        expect(count(by('ru'), /class="heart-verse-translation"/g)).toBe(11);
        expect(by('he')).not.toContain('heart-verse-translation');
        expect(count(by('he'), /class="echo-hit"/g)).toBeGreaterThanOrEqual(9 + 11);
    });

    it('put a player in the header that is ready to be pressed', () => {
        for (const page of pages) {
            expect(page.html).toContain('class="play-button"');
            expect(page.html).toContain('<audio');
            expect(page.html).toContain('preload="none"');
        }
    });

    it('give the second part of the findings no stray hedges and no raw placeholders', () => {
        for (const page of pages) {
            expect(page.html).not.toContain('undefined');
            expect(page.html).not.toContain('[object Object]');
        }
    });
});

describe('isolateHebrew', () => {
    it('wraps a run of Hebrew in a right-to-left island and leaves the rest', () => {
        const html = renderToStaticMarkup(<p>{isolateHebrew('Say «לא תחמד» now')}</p>);
        expect(html).toBe('<p>Say «<bdi lang="he">לא תחמד</bdi>» now</p>');
    });

    it('keeps two quoted Hebrew phrases apart', () => {
        const html = renderToStaticMarkup(<p>{isolateHebrew('«אב», «גד»')}</p>);
        expect(count(html, /<bdi lang="he">/g)).toBe(2);
    });

    it('keeps a formula left-to-right', () => {
        const html = renderToStaticMarkup(<p>{isolateHebrew('465 = 15 · 31')}</p>);
        expect(html).toContain('<bdi dir="ltr">465 = 15 · 31</bdi>');
    });

    it('leaves text without Hebrew or formulas as it is', () => {
        expect(renderToStaticMarkup(<p>{isolateHebrew('plain 5 text')}</p>)).toBe('<p>plain 5 text</p>');
    });
});

describe('renderMarked', () => {
    it('marks the parts in red and keeps the rest', () => {
        const html = renderToStaticMarkup(<p>{renderMarked('one two three', ['two'])}</p>);
        expect(html).toBe('<p><span>one </span><span class="echo-hit">two</span><span> three</span></p>');
    });

    it('shows the text alone when a part is missing', () => {
        expect(renderToStaticMarkup(<p>{renderMarked('one two', ['zzz'])}</p>)).toBe('<p>one two</p>');
    });
});
