import type {TReadonly} from '@react-carburetor/core';
import type {IPiyutLetter} from '@/model/piyut/IPiyutModel';
import type {TLetterMark} from '@/model/view/TLetterMark';
import type {IPiyutViewState} from '@/stores/view/IPiyutViewState';

/**
 * Decides how a triangle letter is painted. The picked word wins; with the acrostic on, opening
 * letters shine and the rest fade, keeping their part colour when part colours are on.
 *
 * @param letter - the letter
 * @param view - reader's switches and pick
 */
export function letterMark(letter: IPiyutLetter, view: TReadonly<IPiyutViewState>): TLetterMark | undefined {
    if (view.selectedWord === letter.word) {
        return 'selected';
    }
    if (view.acrostic) {
        if (letter.initial) {
            return 'acrostic';
        }
        return view.parts ? `${letter.part}-muted` : 'muted';
    }
    return view.parts ? letter.part : undefined;
}
