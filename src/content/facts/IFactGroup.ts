import type {TFactText} from '@/content/facts/TFactText';

/** How firmly a fact stands: a property of the text, or a numeric coincidence of some weight. */
export type TFactStrength = 'fact' | 'strong' | 'match' | 'weak' | 'context';

/** One numbered finding. */
export interface IFact {
    /** Number in the list. */
    readonly id: number;
    /** Short heading. */
    readonly title: string;
    /** Explanation: a paragraph, or paragraphs and lists. */
    readonly text: TFactText;
    /** How firmly it stands. */
    readonly strength: TFactStrength;
    /** Where a tradition or a verse says it, if anywhere. */
    readonly source?: string;
}

/** Findings of one kind. */
export interface IFactGroup {
    /** Group heading. */
    readonly title: string;
    /** Findings in the group. */
    readonly facts: readonly IFact[];
}

/** Everything the facts section shows in one language. */
export interface IFactsContent {
    /** Groups in display order. */
    readonly groups: readonly IFactGroup[];
}
