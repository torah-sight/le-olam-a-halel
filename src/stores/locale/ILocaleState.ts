import type {TLocale} from '@/i18n/locale/TLocale';

/** Locale store data. */
export interface ILocaleState {
    /** Language of the page being rendered. */
    locale: TLocale;
}
