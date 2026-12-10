import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {isolateHebrew} from '@/components/controls/isolateHebrew';
import type {IFact} from '@/content/facts/IFactGroup';
import type {TFactText} from '@/content/facts/TFactText';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localeToken} from '@/stores/locale/localeToken';

/** Props of {@link FactCard}. */
export interface IFactCardProps {
    /** The finding. */
    readonly fact: IFact;
}

/**
 * The blocks of a fact's text in order.
 *
 * @param text - paragraph or blocks
 */
function blocksOf(text: TFactText): readonly (string | readonly string[])[] {
    return typeof text === 'string' ? [text] : text;
}

/**
 * Renders one line of a list.
 *
 * @param line - the line
 */
function renderLine(line: string): JSX.Element {
    return <li key={line} className="fact-line">{isolateHebrew(line)}</li>;
}

/**
 * Renders one block of a fact's text: a paragraph, or a list of short lines.
 *
 * @param block - paragraph or lines
 */
function renderBlock(block: string | readonly string[]): JSX.Element {
    if (typeof block === 'string') {
        return <p key={block} className="fact-text">{isolateHebrew(block)}</p>;
    }
    return <ul key={block.join('|')} className="fact-lines">{block.map(renderLine)}</ul>;
}

/** One numbered finding with its strength badge; strong ones span the row in a warm tint. */
export class FactCard extends ScopedAntiHookComponent<IFactCardProps> {
    /** Renders the card. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {fact} = this.props;
        return (
            <article className={fact.strength === 'strong' ? 'fact-card-strong' : 'fact-card'}>
                <div className="fact-head">
                    <span className="fact-number">{fact.id}</span>
                    <span className="fact-badge" data-strength={fact.strength}>
                        {DICTIONARIES[locale].facts.strength[fact.strength]}
                    </span>
                </div>
                <h4 className="fact-title">{isolateHebrew(fact.title)}</h4>
                {blocksOf(fact.text).map(renderBlock)}
                {fact.source === undefined ? null : (
                    <p className="fact-source">
                        {DICTIONARIES[locale].facts.source}: {isolateHebrew(fact.source)}
                    </p>
                )}
            </article>
        );
    }
}
