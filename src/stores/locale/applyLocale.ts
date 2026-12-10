import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {LOCALE_INFO} from '@/i18n/locale/LOCALE_INFO';
import type {TLocale} from '@/i18n/locale/TLocale';

/**
 * Mirrors the language onto the document: `<html lang dir>`, the title and the description.
 *
 * @param locale - current language
 */
export function applyLocale(locale: TLocale): void {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = LOCALE_INFO[locale].dir;
    const {title, description} = DICTIONARIES[locale].meta;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
}
