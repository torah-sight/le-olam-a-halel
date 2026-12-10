import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {EchoCard} from '@/components/piyut/echoes/EchoCard';
import type {IEcho} from '@/content/echoes/IEcho';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {ECHOES} from '@/model/echoes/ECHOES';
import {localeToken} from '@/stores/locale/localeToken';

/**
 * Renders one echo.
 *
 * @param echo - the echo
 */
function renderEcho(echo: IEcho): JSX.Element {
    return <EchoCard key={`${echo.line}:${echo.piyut.join('|')}`} echo={echo} />;
}

/** Where the words of the piyut meet the verses of Tehillim about the Torah. */
export class EchoesSection extends ScopedAntiHookComponent {
    /** Renders the section. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const labels = DICTIONARIES[locale].echoes;
        return (
            <section id="echoes" className="page-section">
                <header className="section-header">
                    <h2 className="section-title">{labels.title}</h2>
                    <p className="section-lead">{labels.lead}</p>
                </header>
                <div className="echo-grid">{ECHOES.map(renderEcho)}</div>
            </section>
        );
    }
}
