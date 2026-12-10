import {ScopedAntiHookComponent} from '@react-carburetor/core';
import {renderMarked} from '@/components/piyut/echoes/renderMarked';
import type {IEcho} from '@/content/echoes/IEcho';
import {PIYUT_GLOSSES} from '@/content/piyut/PIYUT_GLOSSES';
import {PIYUT_HEBREW} from '@/content/piyut/PIYUT_HEBREW';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localeToken} from '@/stores/locale/localeToken';

/** Props of {@link EchoCard}. */
export interface IEchoCardProps {
    /** The echo. */
    readonly echo: IEcho;
}

/**
 * A whole line of the piyut, the echoing words in red, above the verse of Tehillim it echoes; the
 * line and the verse are translated on non-Hebrew pages.
 */
export class EchoCard extends ScopedAntiHookComponent<IEchoCardProps> {
    /** Renders the card. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {echo} = this.props;
        const gloss = echo.gloss[locale];
        const translation = PIYUT_GLOSSES[locale]?.translation[echo.line - 1];
        return (
            <article className="echo-card">
                <p className="echo-label">{DICTIONARIES[locale].echoes.line} {echo.line}</p>
                <p className="echo-piyut" lang="he" dir="rtl">
                    {renderMarked(PIYUT_HEBREW[echo.line - 1] ?? '', echo.piyut)}
                </p>
                {gloss === null || translation === undefined ? null : (
                    <p className="echo-translation">{renderMarked(translation, gloss.piyut)}</p>
                )}
                <p className="echo-verse" lang="he" dir="rtl">{echo.verse}</p>
                {gloss === null ? null : <p className="echo-translation">{gloss.verse}</p>}
                <p className="echo-reference">{echo.reference[locale]}</p>
            </article>
        );
    }
}
