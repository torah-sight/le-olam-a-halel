import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {PiyutWord} from '@/components/piyut/text/PiyutWord';
import {PIYUT_GLOSSES} from '@/content/piyut/PIYUT_GLOSSES';
import {PIYUT_MODEL} from '@/model/piyut/PIYUT_MODEL';
import {localeToken} from '@/stores/locale/localeToken';

/** Props of {@link PiyutLine}. */
export interface IPiyutLineProps {
    /** Line index, 0–21. */
    readonly line: number;
}

/**
 * Renders one word button.
 *
 * @param word - word index
 */
function renderWord(word: number): JSX.Element {
    return <PiyutWord key={word} index={word} />;
}

/** One line: its number, the Hebrew words, and on non-Hebrew pages transliteration and translation. */
export class PiyutLine extends ScopedAntiHookComponent<IPiyutLineProps> {
    /** Renders the line. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {line} = this.props;
        const gloss = PIYUT_GLOSSES[locale];
        return (
            <li className="piyut-line">
                <span className="line-number">{line + 1}</span>
                <div className={gloss === null ? 'line-body-solo' : 'line-body'}>
                    <p className={gloss === null ? 'line-hebrew-solo' : 'line-hebrew'} lang="he" dir="rtl">
                        {(PIYUT_MODEL.lines[line] ?? []).map(renderWord)}
                    </p>
                    {gloss === null ? null : (
                        <div className="line-gloss">
                            <p className="line-translit">{gloss.translit[line]}</p>
                            <p className="line-translation">{gloss.translation[line]}</p>
                        </div>
                    )}
                </div>
            </li>
        );
    }
}
