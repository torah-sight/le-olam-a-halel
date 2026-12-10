import {ScopedAntiHookComponent} from '@react-carburetor/core';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localeToken} from '@/stores/locale/localeToken';

/** Main block: page heading and lead paragraph. */
export class HeroSection extends ScopedAntiHookComponent {
    /** Renders the section. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {hero} = DICTIONARIES[locale];
        return (
            <section className="hero-section">
                <h1 className="hero-title">{hero.title}</h1>
                <p className="hero-lead">{hero.lead}</p>
            </section>
        );
    }
}
