/** Reading aids for one language: one entry per line of the piyut, in the same order. */
export interface IPiyutGloss {
    /** Transliteration in the language's script. */
    readonly translit: readonly string[];
    /** Translation. */
    readonly translation: readonly string[];
}
