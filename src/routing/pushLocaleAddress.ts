import type {TLocale} from '@/i18n/locale/TLocale';
import {localePath} from '@/i18n/locale/localePath';

/**
 * Puts a language into the address bar through the History API, without loading anything. Over
 * http(s) the address becomes `/ru/`; over file:// pages may only change their fragment, so `#ru`.
 *
 * @param locale - language to show in the address
 */
export function pushLocaleAddress(locale: TLocale): void {
    const address = window.location.protocol === 'file:' ? `#${locale}` : localePath(locale);
    window.history.pushState(null, '', address);
}
