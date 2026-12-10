import {DEFAULT_LOCALE} from '@/i18n/locale/DEFAULT_LOCALE';
import {isLocale} from '@/i18n/locale/isLocale';
import type {TLocale} from '@/i18n/locale/TLocale';
import {stripBase} from '@/routing/stripBase';

/**
 * Reads the locale from the first URL segment after the base path, falling back to the default.
 *
 * @param pathname - URL path such as `/ru/` or `/<repo>/ru/`
 */
export function localeFromPath(pathname: string): TLocale {
    const slug = stripBase(pathname).split('/')[1] ?? '';
    return isLocale(slug) ? slug : DEFAULT_LOCALE;
}
