import {PIYUT_HEBREW} from '@/content/piyut/PIYUT_HEBREW';
import {buildPiyutModel} from '@/model/piyut/buildPiyutModel';

/** The piyut split into lines, words, letters and triangle rows; built once. */
export const PIYUT_MODEL = buildPiyutModel(PIYUT_HEBREW);
