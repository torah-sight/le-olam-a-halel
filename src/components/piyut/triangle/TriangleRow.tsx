import {AntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {TriangleWord} from '@/components/piyut/triangle/TriangleWord';
import type {ITriangleSegment} from '@/model/piyut/IPiyutModel';

/**
 * Renders one word segment.
 *
 * @param segment - letters of one word in this row
 */
function renderSegment(segment: ITriangleSegment): JSX.Element {
    return <TriangleWord key={segment.letters[0]} word={segment.word} letters={segment.letters} />;
}

/** Props of {@link TriangleRow}. */
export interface ITriangleRowProps {
    /** Word segments of the row, in reading order. */
    readonly segments: readonly ITriangleSegment[];
}

/** One row of the triangle. */
export class TriangleRow extends AntiHookComponent<ITriangleRowProps> {
    /** Renders the row. */
    public override render() {
        return <div className="triangle-row">{this.props.segments.map(renderSegment)}</div>;
    }
}
