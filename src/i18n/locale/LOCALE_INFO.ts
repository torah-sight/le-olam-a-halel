import type {ILocaleInfo} from '@/i18n/locale/ILocaleInfo';
import type {TLocale} from '@/i18n/locale/TLocale';

/** Presentation data per locale: American English, Russian, Israeli Hebrew. */
export const LOCALE_INFO: Readonly<Record<TLocale, ILocaleInfo>> = {
    en: {name: 'English', short: 'EN', flag: 'flags/us.svg', dir: 'ltr'},
    ru: {name: 'Русский', short: 'RU', flag: 'flags/ru.svg', dir: 'ltr'},
    he: {name: 'עברית', short: 'HE', flag: 'flags/il.svg', dir: 'rtl'},
};
