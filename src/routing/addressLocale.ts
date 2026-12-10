import {isLocale} from '@/i18n/locale/isLocale';
import {localeFromPath} from '@/i18n/locale/localeFromPath';
import type {TLocale} from '@/i18n/locale/TLocale';

/**
 * The language the address bar shows: `/ru/` over http(s); over file:// the path cannot be changed
 * without a reload, so the language is the fragment (`#ru`) when there is one, else the folder.
 */
export function addressLocale(): TLocale {
    const {protocol, hash, pathname} = window.location;
    const fragment = hash.slice(1);
    return protocol === 'file:' && isLocale(fragment) ? fragment : localeFromPath(pathname);
}
