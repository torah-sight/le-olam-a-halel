import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {TriangleRow} from '@/components/piyut/triangle/TriangleRow';
import {PIYUT_MODEL} from '@/model/piyut/PIYUT_MODEL';
import {piyutViewToken} from '@/stores/view/piyutViewToken';

/** Rows apex up: one letter on top, thirty at the base. */
const ROWS_APEX_UP = PIYUT_MODEL.rows;

/** Rows apex down: the widest row on top. */
const ROWS_APEX_DOWN = [...PIYUT_MODEL.rows].reverse();

/**
 * Renders one row.
 *
 * @param letters - letter indices of the row
 */
function renderRow(letters: readonly number[]): JSX.Element {
    return <TriangleRow key={letters[0]} letters={letters} />;
}

/**
 * The 465 letters as a triangle of 30 rows, read right to left. Hidden from screen readers:
 * the same words are reachable in the text section.
 */
export class TriangleGrid extends ScopedAntiHookComponent {
    /** Renders the grid. */
    public override render() {
        const {flipped} = this.useCarburetor(this.scoped(piyutViewToken));
        return (
            <div className="triangle-grid" dir="rtl" lang="he" aria-hidden="true">
                {(flipped ? ROWS_APEX_DOWN : ROWS_APEX_UP).map(renderRow)}
            </div>
        );
    }
}
