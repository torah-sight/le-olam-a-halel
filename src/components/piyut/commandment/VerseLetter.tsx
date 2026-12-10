import {ScopedAntiHookComponent, bind} from '@react-carburetor/core';
import {piyutViewToken} from '@/stores/view/piyutViewToken';

/** Props of {@link VerseLetter}. */
export interface IVerseLetterProps {
    /** The letter with nikud. */
    readonly cluster: string;
    /** The piyut word it opens. */
    readonly word: number;
}

/** A commandment letter as a button that picks the piyut word it opens. */
export class VerseLetter extends ScopedAntiHookComponent<IVerseLetterProps> {
    /** Picks the linked word, or drops the pick. */
    @bind
    protected select(): void {
        this.scoped(piyutViewToken).selectWord(this.props.word);
    }

    /** Renders the letter. */
    public override render() {
        const {selectedWord} = this.useCarburetor(this.scoped(piyutViewToken));
        const {cluster, word} = this.props;
        return (
            <button type="button" className="verse-letter" aria-pressed={selectedWord === word} onClick={this.select}>
                {cluster}
            </button>
        );
    }
}
