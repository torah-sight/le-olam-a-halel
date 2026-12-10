import {AntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {FactCard} from '@/components/piyut/facts/FactCard';
import type {IFact, IFactGroup} from '@/content/facts/IFactGroup';

/**
 * Renders one finding.
 *
 * @param fact - the finding
 */
function renderFact(fact: IFact): JSX.Element {
    return <FactCard key={fact.id} fact={fact} />;
}

/** Props of {@link FactGroup}. */
export interface IFactGroupProps {
    /** Findings of one kind. */
    readonly group: IFactGroup;
}

/** A heading and the findings under it. */
export class FactGroup extends AntiHookComponent<IFactGroupProps> {
    /** Renders the group. */
    public override render() {
        const {group} = this.props;
        return (
            <div className="fact-group">
                <h3 className="group-title">{group.title}</h3>
                <div className="fact-grid">{group.facts.map(renderFact)}</div>
            </div>
        );
    }
}
