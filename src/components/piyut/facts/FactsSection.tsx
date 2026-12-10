import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {FactGroup} from '@/components/piyut/facts/FactGroup';
import {FACTS} from '@/content/facts/FACTS';
import type {IFactGroup} from '@/content/facts/IFactGroup';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localeToken} from '@/stores/locale/localeToken';

/**
 * Renders one group of findings.
 *
 * @param group - findings of one kind
 */
function renderGroup(group: IFactGroup): JSX.Element {
    return <FactGroup key={group.title} group={group} />;
}

/** All findings, grouped, with a note on how far to trust them. */
export class FactsSection extends ScopedAntiHookComponent {
    /** Renders the section. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const labels = DICTIONARIES[locale].facts;
        const content = FACTS[locale];
        return (
            <section id="facts" className="page-section">
                <header className="section-header">
                    <h2 className="section-title">{labels.title}</h2>
                    <p className="section-lead">{labels.lead}</p>
                </header>
                {content.groups.map(renderGroup)}
                <aside className="reliability-note">
                    <h3 className="reliability-title">{labels.reliability}</h3>
                    <p className="reliability-text">{content.reliability}</p>
                </aside>
            </section>
        );
    }
}
