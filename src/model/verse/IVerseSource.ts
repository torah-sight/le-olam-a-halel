/** Where a piyut word's opening letter comes from in the commandment. */
export interface IVerseSource {
    /** The commandment letter with nikud. */
    readonly cluster: string;
    /** Which verse: 0 Shemot, 1 Devarim. */
    readonly verse: number;
}
