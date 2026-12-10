import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {renderMarked} from '@/components/piyut/echoes/renderMarked';
import type {IHeartVerse, IHeartVerseGloss} from '@/content/heart/IHeartVerse';
import {localeToken} from '@/stores/locale/localeToken';

/** Props of {@link HeartVerse}. */
export interface IHeartVerseProps {
    /** The verse. */
    readonly verse: IHeartVerse;
}

/**
 * Renders the transliteration and the translation, the words about the heart in red.
 *
 * @param gloss - reading aids of the page language
 */
function renderGloss(gloss: IHeartVerseGloss): JSX.Element {
    return (
        <>
            <p className="heart-verse-translit">{gloss.translit}</p>
            <p className="heart-verse-translation">{renderMarked(gloss.translation, gloss.mark)}</p>
        </>
    );
}

/** One verse set like a line of the piyut: where it stands, the Hebrew, and on other pages its reading aids. */
export class HeartVerse extends ScopedAntiHookComponent<IHeartVerseProps> {
    /** Renders the verse. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {verse} = this.props;
        const gloss = verse.gloss[locale];
        return (
            <li className="heart-verse">
                <p className="heart-verse-reference">{verse.reference[locale]}</p>
                <p className="heart-verse-hebrew" lang="he" dir="rtl">
                    {renderMarked(verse.hebrew, verse.mark)}
                </p>
                {gloss === null ? null : renderGloss(gloss)}
            </li>
        );
    }
}
