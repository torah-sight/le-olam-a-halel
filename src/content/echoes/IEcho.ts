import type {TLocale} from '@/i18n/locale/TLocale';

/** Translations of one echo in one page language. */
export interface IEchoGloss {
    /** The parts of the line's translation that match the marked Hebrew, in order, as they stand there (case aside). */
    readonly piyut: readonly string[];
    /** The verse, translated. */
    readonly verse: string;
}

/** A line of the piyut next to the verse whose words it shares. */
export interface IEcho {
    /** Line of the piyut, 1–22. */
    readonly line: number;
    /** The parts of that line that echo the verse, in order, exactly as they stand there; shown in red. */
    readonly piyut: readonly string[];
    /** The verse with nikud. */
    readonly verse: string;
    /** Where the verse stands, per page language. */
    readonly reference: Readonly<Record<TLocale, string>>;
    /** Translations per page language; none on the Hebrew page. */
    readonly gloss: Readonly<Record<TLocale, IEchoGloss | null>>;
}
