import {afterEach, describe, expect, it, rs} from '@rstest/core';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {applyLocale} from '@/stores/locale/applyLocale';

/** The parts of the page that the language touches. */
interface IFakePage {
    /** `<html>`. */
    root: {lang: string; dir: string};
    /** The document. */
    document: {title: string};
    /** The description tag, when the page has one. */
    description: {content: string} | null;
}

/**
 * Stubs a page with or without a description tag.
 *
 * @param withDescription - whether `<meta name="description">` exists
 */
function stubPage(withDescription: boolean): IFakePage {
    const root = {lang: '', dir: ''};
    const description = withDescription ? {content: ''} : null;
    const document = {
        title: '',
        documentElement: root,
        querySelector: (selector: string) =>
            selector === 'meta[name="description"]' && description !== null
                ? {setAttribute: (_name: string, value: string) => (description.content = value)}
                : null,
    };
    rs.stubGlobal('document', document);
    return {root, document, description};
}

afterEach(() => {
    rs.unstubAllGlobals();
});

describe('applyLocale', () => {
    it('puts the language, the direction, the title and the description on the page', () => {
        const page = stubPage(true);
        applyLocale('he');
        expect(page.root).toEqual({lang: 'he', dir: 'rtl'});
        expect(page.document.title).toBe(DICTIONARIES.he.meta.title);
        expect(page.description?.content).toBe(DICTIONARIES.he.meta.description);
    });

    it('turns the page back to left-to-right for Russian and English', () => {
        const page = stubPage(true);
        applyLocale('he');
        applyLocale('ru');
        expect(page.root).toEqual({lang: 'ru', dir: 'ltr'});
        applyLocale('en');
        expect(page.document.title).toBe(DICTIONARIES.en.meta.title);
    });

    it('works on a page without a description tag', () => {
        const page = stubPage(false);
        expect(() => applyLocale('en')).not.toThrow();
        expect(page.root.lang).toBe('en');
    });
});
