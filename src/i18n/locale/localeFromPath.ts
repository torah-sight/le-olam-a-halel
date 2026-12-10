import {DEFAULT_LOCALE} from '@/i18n/locale/DEFAULT_LOCALE';
import {isLocale} from '@/i18n/locale/isLocale';
import type {TLocale} from '@/i18n/locale/TLocale';

/**
 * Finds the locale folder in a URL path, falling back to the default. The nearest folder wins,
 * so it works for `/ru/`, `/<repo>/ru/` and `file:///…/site/ru/index.html` alike.
 *
 * @param pathname - URL path
 */
export function localeFromPath(pathname: string): TLocale {
    const slug = pathname.split('/').reverse().find(isLocale);
    return slug ?? DEFAULT_LOCALE;
}
