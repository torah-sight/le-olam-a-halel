import type {TLocale} from '@/i18n/locale/TLocale';
import {withBase} from '@/routing/withBase';

/**
 * The URL path of a locale's page, including the base path.
 *
 * @param locale - target language
 */
export function localePath(locale: TLocale): string {
    return withBase(`${locale}/`);
}
