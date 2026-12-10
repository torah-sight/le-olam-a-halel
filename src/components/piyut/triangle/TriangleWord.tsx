import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {TriangleLetter} from '@/components/piyut/triangle/TriangleLetter';
import {piyutViewToken} from '@/stores/view/piyutViewToken';

/**
 * Renders one cell.
 *
 * @param index - letter index
 */
function renderLetter(index: number): JSX.Element {
    return <TriangleLetter key={index} index={index} />;
}

/** Props of {@link TriangleWord}. */
export interface ITriangleWordProps {
    /** Word the segment belongs to. */
    readonly word: number;
    /** Letter indices of the segment. */
    readonly letters: readonly number[];
}

/** The letters of one word inside a triangle row, in a thin frame; the frame lights up when the word is picked. */
export class TriangleWord extends ScopedAntiHookComponent<ITriangleWordProps> {
    /** Renders the segment. */
    public override render() {
        const {selectedWord} = this.useCarburetor(this.scoped(piyutViewToken));
        const {word, letters} = this.props;
        return (
            <span className="triangle-word" data-selected={selectedWord === word ? 'true' : undefined}>
                {letters.map(renderLetter)}
            </span>
        );
    }
}
