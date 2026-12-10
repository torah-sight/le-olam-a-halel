import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {PIYUT_TITLE_HEBREW} from '@/content/piyut/PIYUT_TITLE_HEBREW';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localeToken} from '@/stores/locale/localeToken';

/**
 * Renders one paragraph of the introduction.
 *
 * @param text - paragraph text
 */
function renderParagraph(text: string): JSX.Element {
    return <p key={text} className="hero-paragraph">{text}</p>;
}

/** Opening block: the Hebrew title, its name and meaning, and a short introduction. */
export class PiyutHero extends ScopedAntiHookComponent {
    /** Renders the block. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {hero} = DICTIONARIES[locale];
        return (
            <section className="hero-section">
                <p className="hero-kicker">{hero.kicker}</p>
                <h1 className="hero-title" lang="he" dir="rtl">{PIYUT_TITLE_HEBREW}</h1>
                {locale === 'he' ? null : <p className="hero-name">{hero.title}</p>}
                <p className="hero-subtitle">{hero.subtitle}</p>
                <div className="hero-intro">{hero.intro.map(renderParagraph)}</div>
            </section>
        );
    }
}
