import {Carburetor} from '@react-carburetor/core';
import type {TLocale} from '@/i18n/locale/TLocale';
import type {ILocaleState} from '@/stores/locale/ILocaleState';

/**
 * Writes the page language.
 *
 * @param draft - store draft
 * @param locale - language to set
 */
function assignLocale(draft: ILocaleState, locale: TLocale): void {
    draft.locale = locale;
}

/** Holds the language of the page; changing it re-renders the page in place. */
export class LocaleCarburetor extends Carburetor<ILocaleState> {
    /**
     * Sets the language.
     *
     * @param locale - language to set
     */
    public setLocale(locale: TLocale): void {
        this.update(assignLocale, locale);
    }
}
