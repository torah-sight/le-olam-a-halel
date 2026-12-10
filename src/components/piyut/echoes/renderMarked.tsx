import type {JSX} from 'react';
import {splitByParts} from '@/model/echoes/splitByParts';
import type {IMarkedPiece} from '@/model/echoes/splitByParts';

/**
 * Renders one piece of a text: the marked ones in red.
 *
 * @param piece - the piece
 * @param index - its position
 */
function renderPiece(piece: IMarkedPiece, index: number): JSX.Element {
    return piece.marked ? (
        <span key={index} className="echo-hit">{piece.text}</span>
    ) : (
        <span key={index}>{piece.text}</span>
    );
}

/**
 * A text with some parts of it in red; the text alone when a part is not in it.
 *
 * @param text - the whole text
 * @param parts - the parts to mark, in order
 */
export function renderMarked(text: string, parts: readonly string[]): JSX.Element {
    const pieces = splitByParts(text, parts);
    return <>{pieces === null ? text : pieces.map(renderPiece)}</>;
}
