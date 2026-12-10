import {carburetorToken} from '@react-carburetor/core';
import {DEFAULT_LOCALE} from '@/i18n/locale/DEFAULT_LOCALE';
import {LocaleCarburetor} from '@/stores/locale/LocaleCarburetor';

/** Creates a locale store on the default language; pages replace it via `createPageScope`. */
function createLocaleStore(): LocaleCarburetor {
    return new LocaleCarburetor({locale: DEFAULT_LOCALE});
}

/** Scope token of the locale store. */
export const localeToken = carburetorToken(createLocaleStore, 'locale');
