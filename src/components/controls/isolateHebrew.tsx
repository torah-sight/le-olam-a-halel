import type {ReactNode} from 'react';

/** Hebrew block letters and marks, U+0590–U+05FF. */
const HEBREW = `${String.fromCodePoint(0x0590)}-${String.fromCodePoint(0x05ff)}`;

/**
 * A run of Hebrew: Hebrew characters, with spaces, maqafs and gershayim allowed between them,
 * so «לא תחמד» stays one run while «…», «…» stays two.
 */
const HEBREW_RUN_RE = new RegExp(`[${HEBREW}](?:[${HEBREW}\\s"'.]*[${HEBREW}])?`, 'gu');

/**
 * Wraps every Hebrew run of a mixed-language text in `<bdi>`, so quoted Hebrew next to commas
 * and quotes keeps its own place instead of being reordered into one right-to-left run.
 *
 * @param text - text that may contain Hebrew
 */
export function isolateHebrew(text: string): ReactNode[] {
    const parts: ReactNode[] = [];
    let last = 0;
    for (const match of text.matchAll(HEBREW_RUN_RE)) {
        if (match.index > last) {
            parts.push(text.slice(last, match.index));
        }
        parts.push(<bdi key={match.index} lang="he">{match[0]}</bdi>);
        last = match.index + match[0].length;
    }
    if (last < text.length) {
        parts.push(text.slice(last));
    }
    return parts;
}
