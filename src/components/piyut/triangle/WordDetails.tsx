import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {PIYUT_GLOSSES} from '@/content/piyut/PIYUT_GLOSSES';
import {PIYUT_HEBREW} from '@/content/piyut/PIYUT_HEBREW';
import {COMMANDMENT_VERSES} from '@/content/torah/COMMANDMENT_VERSES';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import type {TLocale} from '@/i18n/locale/TLocale';
import type {IPiyutWord} from '@/model/piyut/IPiyutModel';
import {PIYUT_MODEL} from '@/model/piyut/PIYUT_MODEL';
import {VERSE_SOURCE_OF_WORD} from '@/model/verse/VERSE_SOURCE_OF_WORD';
import {localeToken} from '@/stores/locale/localeToken';
import {piyutViewToken} from '@/stores/view/piyutViewToken';

/**
 * Renders transliteration and translation of the word's line, if the page has them.
 *
 * @param locale - page language
 * @param line - line index
 */
function renderGloss(locale: TLocale, line: number): JSX.Element | null {
    const gloss = PIYUT_GLOSSES[locale];
    if (gloss === null) {
        return null;
    }
    return (
        <>
            <p className="details-translit">{gloss.translit[line]}</p>
            <p className="details-translation">{gloss.translation[line]}</p>
        </>
    );
}

/**
 * Renders the commandment letter the word opens with.
 *
 * @param locale - page language
 * @param word - the picked word
 */
function renderSource(locale: TLocale, word: IPiyutWord): JSX.Element | null {
    const source = VERSE_SOURCE_OF_WORD[word.index];
    const verse = source === undefined ? undefined : COMMANDMENT_VERSES[source.verse];
    if (source === undefined || verse === undefined) {
        return null;
    }
    return (
        <p className="details-source">
            {DICTIONARIES[locale].details.carries}{' '}
            <span className="details-letter" lang="he">{source.cluster}</span>
            {' · '}{verse.reference[locale]}
        </p>
    );
}

/** The picked word: its line, reading aids and the commandment letter it carries. */
export class WordDetails extends ScopedAntiHookComponent {
    /** Renders the panel. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const view = this.scoped(piyutViewToken);
        const {selectedWord} = this.useCarburetor(view);
        const labels = DICTIONARIES[locale];
        const word = selectedWord === null ? undefined : PIYUT_MODEL.words[selectedWord];
        if (word === undefined) {
            return <p className="details-hint">{labels.triangle.hint}</p>;
        }
        return (
            <div className="word-details" aria-live="polite">
                <p className="details-word" lang="he" dir="rtl">{word.text}</p>
                <p className="details-meta">
                    {labels.details.line} {word.line + 1} · {labels.details.word} {word.index + 1}
                </p>
                <p className="details-line" lang="he" dir="rtl">{PIYUT_HEBREW[word.line]}</p>
                {renderGloss(locale, word.line)}
                {renderSource(locale, word)}
                <button type="button" className="clear-button" onClick={view.clearSelection}>
                    {labels.details.clear}
                </button>
            </div>
        );
    }
}
