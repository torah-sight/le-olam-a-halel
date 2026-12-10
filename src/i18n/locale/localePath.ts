import type {TLocale} from '@/i18n/locale/TLocale';
import {fromSiteRoot} from '@/routing/fromSiteRoot';

/**
 * The relative URL of a locale's page.
 *
 * @param locale - target language
 */
export function localePath(locale: TLocale): string {
    return fromSiteRoot(`${locale}/`);
}
