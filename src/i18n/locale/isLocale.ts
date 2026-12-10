import {LOCALES} from '@/i18n/locale/LOCALES';
import type {TLocale} from '@/i18n/locale/TLocale';

/**
 * Tells whether a string is a supported locale slug.
 *
 * @param value - candidate slug
 */
export function isLocale(value: string): value is TLocale {
    return LOCALES.some((locale) => locale === value);
}
