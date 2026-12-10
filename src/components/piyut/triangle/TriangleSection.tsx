import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {ToggleChip} from '@/components/controls/ToggleChip';
import {TriangleGrid} from '@/components/piyut/triangle/TriangleGrid';
import {WordDetails} from '@/components/piyut/triangle/WordDetails';
import type {IDictionary} from '@/i18n/dictionary/IDictionary';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localeToken} from '@/stores/locale/localeToken';
import type {IPiyutViewState} from '@/stores/view/IPiyutViewState';
import {piyutViewToken} from '@/stores/view/piyutViewToken';

/** Which switches are on, read in render. */
type TSwitches = Pick<IPiyutViewState, 'acrostic' | 'parts' | 'nikud' | 'flipped'>;

/** The triangle with its switches and the picked-word panel. */
export class TriangleSection extends ScopedAntiHookComponent {
    /**
     * Renders the four view switches.
     *
     * @param labels - page strings
     * @param on - which switches are on
     */
    protected renderTools(labels: IDictionary['triangle'], on: TSwitches): JSX.Element {
        const view = this.scoped(piyutViewToken);
        return (
            <div className="section-tools" role="group" aria-label={labels.options}>
                <ToggleChip label={labels.acrostic} pressed={on.acrostic} onToggle={view.toggleAcrostic} />
                <ToggleChip label={labels.parts} pressed={on.parts} onToggle={view.toggleParts} />
                <ToggleChip label={labels.nikud} pressed={on.nikud} onToggle={view.toggleNikud} />
                <ToggleChip label={labels.flipped} pressed={on.flipped} onToggle={view.toggleFlipped} />
            </div>
        );
    }

    /** Renders the section. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {acrostic, parts, nikud, flipped} = this.useCarburetor(this.scoped(piyutViewToken));
        const labels = DICTIONARIES[locale].triangle;
        return (
            <section id="triangle" className="page-section">
                <header className="section-header">
                    <h2 className="section-title">{labels.title}</h2>
                    <p className="section-lead">{labels.lead}</p>
                </header>
                {this.renderTools(labels, {acrostic, parts, nikud, flipped})}
                <div className="triangle-board">
                    <TriangleGrid />
                </div>
                <WordDetails />
            </section>
        );
    }
}
