/** Every interface string of the page; each locale must provide all of them. */
export interface IDictionary {
    /** Document head. */
    readonly meta: {
        /** The `<title>` text. */
        readonly title: string;
        /** The meta description. */
        readonly description: string;
    };
    /** Site name shown in the header. */
    readonly siteName: string;
    /** Accessible name of the language switcher. */
    readonly languageNav: string;
    /** Theme toggle labels. */
    readonly theme: {
        /** Label when the light theme is on. */
        readonly toDark: string;
        /** Label when the dark theme is on. */
        readonly toLight: string;
    };
    /** Main section. */
    readonly hero: {
        /** Page heading. */
        readonly title: string;
        /** Lead paragraph. */
        readonly lead: string;
    };
    /** Footer note. */
    readonly footer: string;
}
