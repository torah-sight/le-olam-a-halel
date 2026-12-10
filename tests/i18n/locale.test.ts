import {describe, expect, it} from '@rstest/core';
import {DEFAULT_LOCALE} from '@/i18n/locale/DEFAULT_LOCALE';
import {isLocale} from '@/i18n/locale/isLocale';
import {LOCALE_INFO} from '@/i18n/locale/LOCALE_INFO';
import {localeFromPath} from '@/i18n/locale/localeFromPath';
import {localePath} from '@/i18n/locale/localePath';
import {LOCALES} from '@/i18n/locale/LOCALES';
import {fromSiteRoot} from '@/routing/fromSiteRoot';

describe('locales', () => {
    it('are English, Russian and Hebrew, in the switcher order', () => {
        expect(LOCALES).toEqual(['en', 'ru', 'he']);
        expect(DEFAULT_LOCALE).toBe('en');
    });

    it('have a flag, a short label and a name each', () => {
        for (const locale of LOCALES) {
            const info = LOCALE_INFO[locale];
            expect(info.short).toBe(locale.toUpperCase());
            expect(info.flag.startsWith('flags/')).toBe(true);
            expect(info.name.length).toBeGreaterThan(0);
        }
    });
});

describe('isLocale', () => {
    it('accepts the slugs and nothing else', () => {
        expect(LOCALES.every(isLocale)).toBe(true);
        for (const other of ['', 'EN', 'fr', 'ru/', 'index.html', 'iw']) {
            expect(isLocale(other)).toBe(false);
        }
    });
});

describe('localeFromPath', () => {
    it('reads the folder of a page', () => {
        expect(localeFromPath('/en/')).toBe('en');
        expect(localeFromPath('/ru/')).toBe('ru');
        expect(localeFromPath('/he/')).toBe('he');
    });

    it('works under a sub-path and with a file name', () => {
        expect(localeFromPath('/le-olam-a-halel/he/')).toBe('he');
        expect(localeFromPath('/le-olam-a-halel/ru/index.html')).toBe('ru');
    });

    it('works for a page opened from disk', () => {
        expect(localeFromPath('/C:/sites/site/ru/index.html')).toBe('ru');
    });

    it('takes the nearest folder when several match', () => {
        expect(localeFromPath('/en/site/he/')).toBe('he');
    });

    it('falls back to the default for the root and unknown paths', () => {
        expect(localeFromPath('/')).toBe(DEFAULT_LOCALE);
        expect(localeFromPath('/fr/')).toBe(DEFAULT_LOCALE);
        expect(localeFromPath('')).toBe(DEFAULT_LOCALE);
    });
});

describe('addresses', () => {
    it('point every page at the folder of a language, one level up', () => {
        expect(LOCALES.map(localePath)).toEqual(['../en/', '../ru/', '../he/']);
    });

    it('reach files at the site root through the same level', () => {
        expect(fromSiteRoot('flags/us.svg')).toBe('../flags/us.svg');
        expect(fromSiteRoot('ru/')).toBe('../ru/');
    });
});
