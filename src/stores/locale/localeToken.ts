import {Carburetor, carburetorToken} from '@react-carburetor/core';
import {DEFAULT_LOCALE} from '@/i18n/locale/DEFAULT_LOCALE';
import type {ILocaleState} from '@/stores/locale/ILocaleState';

/** Creates a locale store on the default language; pages replace it via `createPageScope`. */
function createLocaleStore(): Carburetor<ILocaleState> {
    return new Carburetor<ILocaleState>({locale: DEFAULT_LOCALE});
}

/** Scope token of the locale store. */
export const localeToken = carburetorToken(createLocaleStore, 'locale');
