import {glossEn} from '@/content/piyut/glossEn';
import {glossRu} from '@/content/piyut/glossRu';
import type {IPiyutGloss} from '@/content/piyut/IPiyutGloss';
import type {TLocale} from '@/i18n/locale/TLocale';

/** Reading aids per page language; the Hebrew page shows the original alone. */
export const PIYUT_GLOSSES: Readonly<Record<TLocale, IPiyutGloss | null>> = {
    en: glossEn,
    ru: glossRu,
    he: null,
};
