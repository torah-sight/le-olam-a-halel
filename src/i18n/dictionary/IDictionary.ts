import type {TFactStrength} from '@/content/facts/IFactGroup';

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
    /** Opening block. */
    readonly hero: {
        /** Small word above the title: the genre. */
        readonly kicker: string;
        /** Name of the piyut in the page language. */
        readonly title: string;
        /** Meaning of the opening words. */
        readonly subtitle: string;
        /** Introduction, one paragraph per entry. */
        readonly intro: readonly string[];
    };
    /** Song player. */
    readonly player: {
        /** Player heading. */
        readonly title: string;
        /** Play button label. */
        readonly play: string;
        /** Pause button label. */
        readonly pause: string;
        /** Seek slider label. */
        readonly seek: string;
        /** Volume slider label. */
        readonly volume: string;
        /** Shown while the file loads before playback, followed by a percentage. */
        readonly loading: string;
        /** Shown while there is no recording yet. */
        readonly soon: string;
        /** Label of the link that saves the recording as an MP3 file. */
        readonly download: string;
    };
    /** The text section. */
    readonly text: {
        /** Section heading. */
        readonly title: string;
        /** Section lead. */
        readonly lead: string;
        /** Label of the part built on Shemot. */
        readonly partShmot: string;
        /** Label of the part built on Devarim. */
        readonly partDvarim: string;
    };
    /** The triangle section. */
    readonly triangle: {
        /** Section heading. */
        readonly title: string;
        /** Section lead. */
        readonly lead: string;
        /** Accessible name of the option group. */
        readonly options: string;
        /** Acrostic switch. */
        readonly acrostic: string;
        /** Part colours switch. */
        readonly parts: string;
        /** Nikud switch. */
        readonly nikud: string;
        /** Apex down switch. */
        readonly flipped: string;
        /** Hint while nothing is picked. */
        readonly hint: string;
    };
    /** The picked-word panel. */
    readonly details: {
        /** "Line" label before the line number. */
        readonly line: string;
        /** "Word" label before the word number. */
        readonly word: string;
        /** Text before the commandment letter the word carries. */
        readonly carries: string;
        /** Button that drops the pick. */
        readonly clear: string;
    };
    /** The commandment section. */
    readonly commandment: {
        /** Section heading. */
        readonly title: string;
        /** Section lead. */
        readonly lead: string;
    };
    /** The section on echoes of Tehillim. */
    readonly echoes: {
        /** Section heading. */
        readonly title: string;
        /** Section lead. */
        readonly lead: string;
        /** "Line" label before the line number. */
        readonly line: string;
    };
    /** The facts section. */
    readonly facts: {
        /** Section heading. */
        readonly title: string;
        /** Section lead. */
        readonly lead: string;
        /** Badge per strength. */
        readonly strength: Readonly<Record<TFactStrength, string>>;
        /** Label before a finding's source. */
        readonly source: string;
    };
    /** Invitation to the Telegram channel. */
    readonly channel: {
        /** Small word above the channel name. */
        readonly kicker: string;
        /** Invitation text. */
        readonly text: string;
        /** Button label. */
        readonly open: string;
        /** Description of the heart picture. */
        readonly heartAlt: string;
        /** Caption above the picture; null on the Hebrew page, where the picture speaks for itself. */
        readonly heartCaption: {
            /** The words of the picture in the page language. */
            readonly title: string;
            /** Their transliteration. */
            readonly translit: string;
        } | null;
    };
    /** The verses about the Torah on the heart, under the picture. */
    readonly heart: {
        /** Heading. */
        readonly title: string;
        /** One line under the heading. */
        readonly lead: string;
    };
    /** Footer note. */
    readonly footer: string;
    /** The licence line of the footer. */
    readonly legal: {
        /** What may be done with the text of the piyut; followed by the licence link. */
        readonly text: string;
        /** Label before the licence of the code. */
        readonly code: string;
        /** Link to the full terms. */
        readonly terms: string;
    };
}
