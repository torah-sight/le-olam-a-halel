import {en} from '@/i18n/dictionary/en';
import {he} from '@/i18n/dictionary/he';
import type {IDictionary} from '@/i18n/dictionary/IDictionary';
import {ru} from '@/i18n/dictionary/ru';
import type {TLocale} from '@/i18n/locale/TLocale';

/** Interface strings per locale. */
export const DICTIONARIES: Readonly<Record<TLocale, IDictionary>> = {en, ru, he};
