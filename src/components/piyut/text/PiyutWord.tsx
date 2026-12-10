import {ScopedAntiHookComponent, bind} from '@react-carburetor/core';
import {PIYUT_MODEL} from '@/model/piyut/PIYUT_MODEL';
import {piyutViewToken} from '@/stores/view/piyutViewToken';

/** Props of {@link PiyutWord}. */
export interface IPiyutWordProps {
    /** Word index, 0–113. */
    readonly index: number;
}

/** A word of the text as a button: picks the word, shows its acrostic letter when asked. */
export class PiyutWord extends ScopedAntiHookComponent<IPiyutWordProps> {
    /** Picks this word, or drops the pick. */
    @bind
    protected select(): void {
        this.scoped(piyutViewToken).selectWord(this.props.index);
    }

    /** Renders the word. */
    public override render() {
        const {acrostic, selectedWord} = this.useCarburetor(this.scoped(piyutViewToken));
        const word = PIYUT_MODEL.words[this.props.index];
        if (word === undefined) {
            return null;
        }
        return (
            <button
                type="button"
                className="piyut-word"
                aria-pressed={selectedWord === word.index}
                onClick={this.select}
            >
                <span className="word-initial" data-mark={acrostic ? 'acrostic' : undefined}>{word.initial}</span>
                {word.rest}
            </button>
        );
    }
}
