/** The maqaf (U+05BE) joins words in writing without merging them. */
const MAQAF = String.fromCodePoint(0x05be);

/** Any run of whitespace. */
const WHITESPACE_RE = /\s+/u;

/**
 * Splits one space-separated chunk at its maqafs.
 *
 * @param chunk - text between spaces
 */
function splitAtMaqaf(chunk: string): string[] {
    return chunk.split(MAQAF);
}

/**
 * Splits a line of Hebrew into words, at spaces and maqafs.
 *
 * @param line - text line
 */
export function splitWords(line: string): string[] {
    return line.split(WHITESPACE_RE).flatMap(splitAtMaqaf).filter(Boolean);
}
