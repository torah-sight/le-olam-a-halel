import {AntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {TriangleLetter} from '@/components/piyut/triangle/TriangleLetter';

/**
 * Renders one cell.
 *
 * @param index - letter index
 */
function renderLetter(index: number): JSX.Element {
    return <TriangleLetter key={index} index={index} />;
}

/** Props of {@link TriangleRow}. */
export interface ITriangleRowProps {
    /** Letter indices of the row, in reading order. */
    readonly letters: readonly number[];
}

/** One row of the triangle. */
export class TriangleRow extends AntiHookComponent<ITriangleRowProps> {
    /** Renders the row. */
    public override render() {
        return <div className="triangle-row">{this.props.letters.map(renderLetter)}</div>;
    }
}
