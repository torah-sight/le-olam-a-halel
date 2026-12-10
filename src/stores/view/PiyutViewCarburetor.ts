import {Carburetor, bind} from '@react-carburetor/core';
import type {IPiyutViewState} from '@/stores/view/IPiyutViewState';

/** Switches the reader can flip. */
type TViewSwitch = 'acrostic' | 'parts' | 'nikud' | 'flipped';

/**
 * Flips one switch.
 *
 * @param draft - store draft
 * @param key - switch to flip
 */
function flip(draft: IPiyutViewState, key: TViewSwitch): void {
    draft[key] = !draft[key];
}

/**
 * Picks a word, or drops the pick when the same word is picked again.
 *
 * @param draft - store draft
 * @param word - word index
 */
function pick(draft: IPiyutViewState, word: number | null): void {
    draft.selectedWord = draft.selectedWord === word ? null : word;
}

/** Reader's view of the piyut: highlights, triangle options and the picked word. */
export class PiyutViewCarburetor extends Carburetor<IPiyutViewState> {
    /** Turns the acrostic highlight on or off. */
    @bind
    public toggleAcrostic(): void {
        this.update(flip, 'acrostic');
    }

    /** Turns the part colours on or off. */
    @bind
    public toggleParts(): void {
        this.update(flip, 'parts');
    }

    /** Shows or hides nikud in the triangle. */
    @bind
    public toggleNikud(): void {
        this.update(flip, 'nikud');
    }

    /** Turns the triangle apex up or down. */
    @bind
    public toggleFlipped(): void {
        this.update(flip, 'flipped');
    }

    /**
     * Picks a word, or drops the pick when it is picked again.
     *
     * @param word - word index
     */
    public selectWord(word: number): void {
        this.update(pick, word);
    }

    /** Drops the picked word. */
    @bind
    public clearSelection(): void {
        this.update(pick, null);
    }
}
