/** What the reader has switched on and picked; shared by the text, the triangle and the commandment. */
export interface IPiyutViewState {
    /** Highlight the first letter of every word. */
    acrostic: boolean;
    /** Colour the Shemot and Devarim parts apart (triangle). */
    parts: boolean;
    /** Show letters with nikud (triangle). */
    nikud: boolean;
    /** Draw the triangle apex down. */
    flipped: boolean;
    /** Picked word, 0–113, or none. */
    selectedWord: number | null;
}
