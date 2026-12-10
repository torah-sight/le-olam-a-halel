import type {TReadonly} from '@react-carburetor/core';
import type {TLocale} from '@/i18n/locale/TLocale';
import type {ILocaleState} from '@/stores/locale/ILocaleState';

/**
 * Selects the page language.
 *
 * @param state - locale store data
 */
export function selectLocale(state: TReadonly<ILocaleState>): TLocale {
    return state.locale;
}
