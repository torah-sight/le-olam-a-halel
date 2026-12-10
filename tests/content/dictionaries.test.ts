import {existsSync} from 'node:fs';
import {describe, expect, it} from '@rstest/core';
import {CHANNEL} from '@/content/channel/CHANNEL';
import {PIYUT_GLOSSES} from '@/content/piyut/PIYUT_GLOSSES';
import {PIYUT_HEBREW} from '@/content/piyut/PIYUT_HEBREW';
import {SONG_FILE} from '@/content/song/SONG_FILE';
import {COMMANDMENT_VERSES} from '@/content/torah/COMMANDMENT_VERSES';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {LOCALE_INFO} from '@/i18n/locale/LOCALE_INFO';
import {LOCALES} from '@/i18n/locale/LOCALES';

/** Dictionary paths where a language may legitimately have no value. */
const OPTIONAL = new Set(['channel.heartCaption']);

/**
 * The leaf paths of a nested object, with arrays counted by length.
 *
 * @param value - the object
 * @param path - the path so far
 */
function paths(value: unknown, path = ''): string[] {
    if (OPTIONAL.has(path)) {
        return [`${path}?`];
    }
    if (Array.isArray(value)) {
        return [`${path}[${value.length > 0 ? 'n' : '0'}]`];
    }
    if (value !== null && typeof value === 'object') {
        return Object.entries(value).flatMap(([key, child]) => paths(child, path === '' ? key : `${path}.${key}`));
    }
    return [path];
}

/**
 * Every string in a nested object.
 *
 * @param value - the object
 */
function strings(value: unknown): string[] {
    if (typeof value === 'string') {
        return [value];
    }
    if (Array.isArray(value)) {
        return value.flatMap(strings);
    }
    if (value !== null && typeof value === 'object') {
        return Object.values(value).flatMap(strings);
    }
    return [];
}

describe('dictionaries', () => {
    it('have the same entries in every language', () => {
        const base = paths(DICTIONARIES.en).sort();
        for (const locale of LOCALES) {
            expect(paths(DICTIONARIES[locale]).sort()).toEqual(base);
        }
    });

    it('have no empty strings', () => {
        for (const locale of LOCALES) {
            for (const text of strings(DICTIONARIES[locale])) {
                expect(text.trim().length).toBeGreaterThan(0);
            }
        }
    });

    it('give every page its own title and description', () => {
        const titles = LOCALES.map((locale) => DICTIONARIES[locale].meta.title);
        expect(new Set(titles).size).toBe(LOCALES.length);
        LOCALES.forEach((locale) => expect(DICTIONARIES[locale].meta.description.length).toBeGreaterThan(20));
    });

    it('write the caption of the heart on the Russian and English pages only', () => {
        expect(DICTIONARIES.ru.channel.heartCaption).toEqual({title: 'Не возжелай', translit: 'Ло Тахмод'});
        expect(DICTIONARIES.en.channel.heartCaption?.translit).toBe('Lo Tachmod');
        expect(DICTIONARIES.he.channel.heartCaption).toBeNull();
    });

    it('describe the language of each page and the direction of Hebrew', () => {
        expect(LOCALE_INFO.he.dir).toBe('rtl');
        expect(LOCALE_INFO.en.dir).toBe('ltr');
        expect(LOCALE_INFO.ru.dir).toBe('ltr');
    });
});

describe('content', () => {
    it('keeps the piyut in 22 lines, with a transliteration and a translation of each', () => {
        expect(PIYUT_HEBREW).toHaveLength(22);
        for (const locale of ['en', 'ru'] as const) {
            expect(PIYUT_GLOSSES[locale]?.translit).toHaveLength(22);
            expect(PIYUT_GLOSSES[locale]?.translation).toHaveLength(22);
        }
        expect(PIYUT_GLOSSES.he).toBeNull();
    });

    it('keeps both commandment verses with matching glosses per line', () => {
        expect(COMMANDMENT_VERSES).toHaveLength(2);
        for (const verse of COMMANDMENT_VERSES) {
            for (const locale of ['en', 'ru'] as const) {
                expect(verse.gloss[locale]?.translit).toHaveLength(verse.hebrew.length);
                expect(verse.gloss[locale]?.translation).toHaveLength(verse.hebrew.length);
            }
            expect(verse.gloss.he).toBeNull();
        }
    });

    it('points only at files that exist in public/', () => {
        const files = [CHANNEL.image, CHANNEL.heart, ...LOCALES.map((locale) => LOCALE_INFO[locale].flag)];
        if (SONG_FILE !== null) {
            files.push(SONG_FILE);
        }
        for (const file of files) {
            expect(existsSync(`public/${file}`)).toBe(true);
        }
    });

    it('links the channel to Telegram', () => {
        expect(CHANNEL.url.startsWith('https://t.me/')).toBe(true);
    });
});
