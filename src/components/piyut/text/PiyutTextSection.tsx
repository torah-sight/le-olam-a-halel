import {ScopedAntiHookComponent} from '@react-carburetor/core';
import {ToggleChip} from '@/components/controls/ToggleChip';
import {PiyutPart} from '@/components/piyut/text/PiyutPart';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localeToken} from '@/stores/locale/localeToken';
import {piyutViewToken} from '@/stores/view/piyutViewToken';

/** The full text, part by part, with the acrostic switch. */
export class PiyutTextSection extends ScopedAntiHookComponent {
    /** Renders the section. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const view = this.scoped(piyutViewToken);
        const {acrostic} = this.useCarburetor(view);
        const labels = DICTIONARIES[locale];
        return (
            <section id="text" className="page-section">
                <header className="section-header">
                    <h2 className="section-title">{labels.text.title}</h2>
                    <p className="section-lead">{labels.text.lead}</p>
                </header>
                <div className="section-tools">
                    <ToggleChip label={labels.triangle.acrostic} pressed={acrostic} onToggle={view.toggleAcrostic} />
                </div>
                <PiyutPart part="shmot" />
                <PiyutPart part="dvarim" />
            </section>
        );
    }
}
