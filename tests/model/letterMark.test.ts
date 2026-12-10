import {describe, expect, it} from '@rstest/core';
import type {IPiyutLetter} from '@/model/piyut/IPiyutModel';
import {letterMark} from '@/model/view/letterMark';
import type {IPiyutViewState} from '@/stores/view/IPiyutViewState';

const VIEW: IPiyutViewState = {acrostic: false, parts: false, nikud: false, flipped: false, selectedWord: null};

/**
 * A letter for the marking tests.
 *
 * @param extra - fields to change
 */
function letter(extra: Partial<IPiyutLetter> = {}): IPiyutLetter {
    return {index: 0, word: 3, cluster: 'א', base: 'א', initial: false, part: 'dvarim', ...extra};
}

describe('letterMark', () => {
    it('paints nothing by default', () => {
        expect(letterMark(letter(), VIEW)).toBeUndefined();
    });

    it('paints the part colour when parts are on', () => {
        expect(letterMark(letter(), {...VIEW, parts: true})).toBe('dvarim');
        expect(letterMark(letter({part: 'shmot'}), {...VIEW, parts: true})).toBe('shmot');
    });

    it('lets the picked word win over everything', () => {
        const view = {...VIEW, acrostic: true, parts: true, selectedWord: 3};
        expect(letterMark(letter({initial: true}), view)).toBe('selected');
        expect(letterMark(letter({word: 4}), view)).not.toBe('selected');
    });

    it('lights the opening letters and fades the rest when the acrostic is on', () => {
        const view = {...VIEW, acrostic: true};
        expect(letterMark(letter({initial: true}), view)).toBe('acrostic');
        expect(letterMark(letter(), view)).toBe('muted');
    });

    it('keeps the part colour of faded letters when parts are on too', () => {
        const view = {...VIEW, acrostic: true, parts: true};
        expect(letterMark(letter(), view)).toBe('dvarim-muted');
        expect(letterMark(letter({part: 'shmot'}), view)).toBe('shmot-muted');
        expect(letterMark(letter({initial: true}), view)).toBe('acrostic');
    });
});
