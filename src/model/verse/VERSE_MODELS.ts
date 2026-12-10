import {COMMANDMENT_VERSES} from '@/content/torah/COMMANDMENT_VERSES';
import {PIYUT_MODEL} from '@/model/piyut/PIYUT_MODEL';
import {buildVerseModels} from '@/model/verse/buildVerseModels';

/** Both commandment verses, letter by letter, linked to the piyut words; built and checked once. */
export const VERSE_MODELS = buildVerseModels(COMMANDMENT_VERSES, PIYUT_MODEL);
