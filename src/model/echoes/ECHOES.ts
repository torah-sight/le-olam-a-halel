import {ECHO_DATA} from '@/content/echoes/ECHO_DATA';
import {PIYUT_HEBREW} from '@/content/piyut/PIYUT_HEBREW';
import {checkEchoes} from '@/model/echoes/checkEchoes';

/** Echoes of Tehillim, checked against the piyut text once. */
export const ECHOES = checkEchoes(ECHO_DATA, PIYUT_HEBREW);
