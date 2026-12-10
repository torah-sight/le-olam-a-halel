import type {ReactNode} from 'react';

/** Hebrew block letters and marks, U+0590–U+05FF. */
const HEBREW = `${String.fromCodePoint(0x0590)}-${String.fromCodePoint(0x05ff)}`;

/**
 * A run of Hebrew (letters with spaces, maqafs and gershayim between them, so «לא תחמד» stays one run
 * while «…», «…» stays two), or a numeric expression such as `465 = 15 · 31` or `42² + 172²`.
 */
const RUN_RE = new RegExp(
    `(?<hebrew>[${HEBREW}](?:[${HEBREW}\\s"'.]*[${HEBREW}])?)|(?<math>\\d[\\d²]*(?:\\s*[=+·×−]\\s*\\d[\\d²]*)+)`,
    'gu',
);

/**
 * Isolates the runs of a mixed-language text: Hebrew runs right-to-left, numeric expressions
 * left-to-right. Quoted Hebrew next to commas keeps its own place, and `465 = 15 · 31` reads
 * the same on the Hebrew page as everywhere else.
 *
 * @param text - text that may contain Hebrew and formulas
 */
export function isolateHebrew(text: string): ReactNode[] {
    const parts: ReactNode[] = [];
    let last = 0;
    for (const match of text.matchAll(RUN_RE)) {
        if (match.index > last) {
            parts.push(text.slice(last, match.index));
        }
        parts.push(match.groups?.['math'] === undefined
            ? <bdi key={match.index} lang="he">{match[0]}</bdi>
            : <bdi key={match.index} dir="ltr">{match[0]}</bdi>);
        last = match.index + match[0].length;
    }
    if (last < text.length) {
        parts.push(text.slice(last));
    }
    return parts;
}
