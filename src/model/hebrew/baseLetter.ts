/** Final letter forms and their regular counterparts. */
const REGULAR_FORM: Readonly<Record<string, string>> = {'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ'};

/**
 * The bare letter of a cluster in its regular form, for comparing letters across words.
 *
 * @param cluster - letter with marks
 */
export function baseLetter(cluster: string): string {
    const letter = cluster.charAt(0);
    return REGULAR_FORM[letter] ?? letter;
}
