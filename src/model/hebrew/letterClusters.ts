/**
 * Turns code points into regex class members.
 *
 * @param codes - single code points, or `[from, to]` ranges
 */
function classMembers(codes: readonly (number | readonly [number, number])[]): string {
    return codes.map(classMember).join('');
}

/**
 * One regex class member: a character or a range.
 *
 * @param code - a code point, or a `[from, to]` range
 */
function classMember(code: number | readonly [number, number]): string {
    return typeof code === 'number'
        ? String.fromCodePoint(code)
        : `${String.fromCodePoint(code[0])}-${String.fromCodePoint(code[1])}`;
}

/** Hebrew letters alef–tav, U+05D0–U+05EA. */
const LETTERS = classMembers([[0x05d0, 0x05ea]]);

/**
 * Marks that belong to the letter before them: cantillation, nikud, dagesh, shin/sin dots.
 * Punctuation of the same block is left out: maqaf 05BE, paseq 05C0, sof pasuq 05C3, nun hafukha 05C6.
 */
const MARKS = classMembers([[0x0591, 0x05bd], 0x05bf, 0x05c1, 0x05c2, 0x05c4, 0x05c5, 0x05c7]);

/** A Hebrew letter with the marks that follow it. */
const LETTER_CLUSTER_RE = new RegExp(`[${LETTERS}][${MARKS}]*`, 'gu');

/**
 * Splits a Hebrew word into letters, each with its marks.
 *
 * @param word - word with or without nikud
 */
export function letterClusters(word: string): string[] {
    return word.match(LETTER_CLUSTER_RE) ?? [];
}
