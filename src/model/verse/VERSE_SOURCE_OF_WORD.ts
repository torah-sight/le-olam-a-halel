import type {IVerseModel} from '@/model/verse/IVerseModel';
import type {IVerseSource} from '@/model/verse/IVerseSource';
import {VERSE_MODELS} from '@/model/verse/VERSE_MODELS';

/**
 * Lists the commandment letter behind every piyut word, indexed by word.
 *
 * @param models - linked verse models
 */
function verseSources(models: readonly IVerseModel[]): IVerseSource[] {
    const sources: IVerseSource[] = [];
    models.forEach((model, verse) => {
        for (const line of model.lines) {
            for (const word of line) {
                for (const letter of word.letters) {
                    sources[letter.word] = {cluster: letter.cluster, verse};
                }
            }
        }
    });
    return sources;
}

/** The commandment letter each piyut word opens with, by word index. */
export const VERSE_SOURCE_OF_WORD: readonly IVerseSource[] = verseSources(VERSE_MODELS);
