import {ScopedAntiHookComponent} from '@react-carburetor/core';
import {VerseCard} from '@/components/piyut/commandment/VerseCard';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localeToken} from '@/stores/locale/localeToken';

/** Both wordings of the tenth commandment, each letter linked to its piyut word. */
export class CommandmentSection extends ScopedAntiHookComponent {
    /** Renders the section. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const labels = DICTIONARIES[locale].commandment;
        return (
            <section id="commandment" className="page-section">
                <header className="section-header">
                    <h2 className="section-title">{labels.title}</h2>
                    <p className="section-lead">{labels.lead}</p>
                </header>
                <div className="verse-grid">
                    <VerseCard verse={0} />
                    <VerseCard verse={1} />
                </div>
            </section>
        );
    }
}
