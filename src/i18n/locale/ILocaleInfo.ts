/** How a locale is presented and laid out. */
export interface ILocaleInfo {
    /** The language's own name, e.g. "Русский". */
    readonly name: string;
    /** Short switcher label, e.g. "RU". */
    readonly short: string;
    /** Flag image path inside `public/`, without a leading slash. */
    readonly flag: string;
    /** Text direction of the page. */
    readonly dir: 'ltr' | 'rtl';
}
