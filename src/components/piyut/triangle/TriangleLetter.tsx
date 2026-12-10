import {ScopedAntiHookComponent, bind} from '@react-carburetor/core';
import {PIYUT_MODEL} from '@/model/piyut/PIYUT_MODEL';
import {letterMark} from '@/model/view/letterMark';
import {piyutViewToken} from '@/stores/view/piyutViewToken';

/** Props of {@link TriangleLetter}. */
export interface ITriangleLetterProps {
    /** Letter index, 0–464. */
    readonly index: number;
}

/** One cell of the triangle; a click picks the word the letter belongs to. */
export class TriangleLetter extends ScopedAntiHookComponent<ITriangleLetterProps> {
    /** Picks the letter's word, or drops the pick. */
    @bind
    protected select(): void {
        const letter = PIYUT_MODEL.letters[this.props.index];
        if (letter !== undefined) {
            this.scoped(piyutViewToken).selectWord(letter.word);
        }
    }

    /** Renders the cell. */
    public override render() {
        const view = this.useCarburetor(this.scoped(piyutViewToken));
        const letter = PIYUT_MODEL.letters[this.props.index];
        if (letter === undefined) {
            return null;
        }
        return (
            <span className="triangle-letter" data-mark={letterMark(letter, view)} onClick={this.select}>
                {view.nikud ? letter.cluster : letter.base}
            </span>
        );
    }
}
