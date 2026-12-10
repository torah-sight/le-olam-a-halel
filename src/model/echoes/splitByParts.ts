/** A piece of a text, marked when it is one of the parts looked for. */
export interface IMarkedPiece {
    /** The text of the piece. */
    readonly text: string;
    /** Whether it is one of the parts. */
    readonly marked: boolean;
}

/**
 * Cuts a text into pieces, marking each of the parts found in it, in order; letter case and Unicode
 * composition are ignored. Null when a part is not in the text after the previous one.
 *
 * @param text - the whole text
 * @param parts - the parts to mark, in the order they stand in the text
 */
export function splitByParts(text: string, parts: readonly string[]): readonly IMarkedPiece[] | null {
    const whole = text.normalize('NFC');
    const lower = whole.toLowerCase();
    const pieces: IMarkedPiece[] = [];
    let from = 0;
    for (const part of parts) {
        const needle = part.normalize('NFC');
        const at = lower.indexOf(needle.toLowerCase(), from);
        if (at < 0) {
            return null;
        }
        if (at > from) {
            pieces.push({text: whole.slice(from, at), marked: false});
        }
        pieces.push({text: whole.slice(at, at + needle.length), marked: true});
        from = at + needle.length;
    }
    if (from < whole.length) {
        pieces.push({text: whole.slice(from), marked: false});
    }
    return pieces;
}
