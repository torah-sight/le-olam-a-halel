import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {VerseLetter} from '@/components/piyut/commandment/VerseLetter';
import type {IVerseGloss} from '@/content/torah/ICommandmentVerse';
import type {IVerseLetter, IVerseWord} from '@/model/verse/IVerseModel';
import {VERSE_MODELS} from '@/model/verse/VERSE_MODELS';
import {localeToken} from '@/stores/locale/localeToken';

/**
 * Renders one commandment letter.
 *
 * @param letter - letter linked to a piyut word
 */
function renderLetter(letter: IVerseLetter): JSX.Element {
    return <VerseLetter key={letter.word} cluster={letter.cluster} word={letter.word} />;
}

/**
 * Renders one word of the verse.
 *
 * @param word - verse word
 */
function renderWord(word: IVerseWord): JSX.Element {
    return <span key={word.index} className="verse-word">{word.letters.map(renderLetter)}</span>;
}

/**
 * Renders one Hebrew line of the verse.
 *
 * @param words - words of the line
 * @param index - line index
 */
function renderLine(words: readonly IVerseWord[], index: number): JSX.Element {
    return <p key={index} className="verse-line">{words.map(renderWord)}</p>;
}

/**
 * Renders transliteration and translation, line by line.
 *
 * @param gloss - reading aids of the verse
 */
function renderGloss(gloss: IVerseGloss): JSX.Element {
    return (
        <div className="verse-gloss">
            <p className="verse-translit">{gloss.translit.join(' ')}</p>
            <p className="verse-translation">{gloss.translation.join(' ')}</p>
        </div>
    );
}

/** Props of {@link VerseCard}. */
export interface IVerseCardProps {
    /** 0 Shemot, 1 Devarim. */
    readonly verse: number;
}

/** One wording of the commandment, letter by letter. */
export class VerseCard extends ScopedAntiHookComponent<IVerseCardProps> {
    /** Renders the card. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const model = VERSE_MODELS[this.props.verse];
        if (model === undefined) {
            return null;
        }
        const gloss = model.verse.gloss[locale];
        return (
            <article className="verse-card">
                <h3 className="verse-reference" data-part={this.props.verse === 0 ? 'shmot' : 'dvarim'}>
                    {model.verse.reference[locale]}
                </h3>
                <div className="verse-hebrew" lang="he" dir="rtl">{model.lines.map(renderLine)}</div>
                {gloss === null ? null : renderGloss(gloss)}
            </article>
        );
    }
}
