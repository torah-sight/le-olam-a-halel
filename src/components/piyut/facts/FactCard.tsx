import {ScopedAntiHookComponent} from '@react-carburetor/core';
import {isolateHebrew} from '@/components/controls/isolateHebrew';
import type {IFact} from '@/content/facts/IFactGroup';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localeToken} from '@/stores/locale/localeToken';

/** Props of {@link FactCard}. */
export interface IFactCardProps {
    /** The finding. */
    readonly fact: IFact;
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
                <p className="fact-text">{isolateHebrew(fact.text)}</p>
                {fact.source === undefined ? null : (
                    <p className="fact-source">
                        {DICTIONARIES[locale].facts.source}: {isolateHebrew(fact.source)}
                    </p>
                )}
            </article>
        );
    }
}
