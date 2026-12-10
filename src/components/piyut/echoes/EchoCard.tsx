import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {IEcho} from '@/content/echoes/IEcho';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localeToken} from '@/stores/locale/localeToken';

/** Props of {@link EchoCard}. */
export interface IEchoCardProps {
    /** The echo. */
    readonly echo: IEcho;
}

/** A piyut fragment above the verse of Tehillim it echoes, each with a translation on non-Hebrew pages. */
export class EchoCard extends ScopedAntiHookComponent<IEchoCardProps> {
    /** Renders the card. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {echo} = this.props;
        const gloss = echo.gloss[locale];
        return (
            <article className="echo-card">
                <p className="echo-label">{DICTIONARIES[locale].echoes.line} {echo.line}</p>
                <p className="echo-piyut" lang="he" dir="rtl">{echo.piyut}</p>
                {gloss === null ? null : <p className="echo-translation">{gloss.piyut}</p>}
                <p className="echo-verse" lang="he" dir="rtl">{echo.verse}</p>
                {gloss === null ? null : <p className="echo-translation">{gloss.verse}</p>}
                <p className="echo-reference">{echo.reference[locale]}</p>
            </article>
        );
    }
}
