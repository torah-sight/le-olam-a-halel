import type {TLocale} from '@/i18n/locale/TLocale';

/** Translations of one echo in one page language. */
export interface IEchoGloss {
    /** The piyut fragment, translated. */
    readonly piyut: string;
    /** The verse, translated. */
    readonly verse: string;
}

/** A piyut fragment next to the verse whose words it shares. */
export interface IEcho {
    /** Line of the piyut, 1–22. */
    readonly line: number;
    /** The fragment, exactly as it stands in that line. */
    readonly piyut: string;
    /** The verse with nikud. */
    readonly verse: string;
    /** Where the verse stands, per page language. */
    readonly reference: Readonly<Record<TLocale, string>>;
    /** Translations per page language; none on the Hebrew page. */
    readonly gloss: Readonly<Record<TLocale, IEchoGloss | null>>;
}
