import {factsEn} from '@/content/facts/factsEn';
import {factsHe} from '@/content/facts/factsHe';
import {factsRu} from '@/content/facts/factsRu';
import type {IFactsContent} from '@/content/facts/IFactGroup';
import type {TLocale} from '@/i18n/locale/TLocale';

/** Findings per page language. */
export const FACTS: Readonly<Record<TLocale, IFactsContent>> = {en: factsEn, ru: factsRu, he: factsHe};
