import {ECHO_DATA} from '@/content/echoes/ECHO_DATA';
import {PIYUT_GLOSSES} from '@/content/piyut/PIYUT_GLOSSES';
import {PIYUT_HEBREW} from '@/content/piyut/PIYUT_HEBREW';
import {checkEchoes} from '@/model/echoes/checkEchoes';

/** Echoes of Tehillim, checked against the piyut text and its translations once. */
export const ECHOES = checkEchoes(ECHO_DATA, PIYUT_HEBREW, {
    en: PIYUT_GLOSSES.en?.translation ?? null,
    ru: PIYUT_GLOSSES.ru?.translation ?? null,
    he: null,
});
