import {PIYUT_HEBREW} from '@/content/piyut/PIYUT_HEBREW';
import {splitWords} from '@/model/hebrew/splitWords';

/** The piyut is named by its opening words: לְעוֹלָם אֲהַלֵּל. */
export const PIYUT_TITLE_HEBREW = splitWords(PIYUT_HEBREW[0] ?? '').slice(0, 2).join(' ');
