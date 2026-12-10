import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {HeartVerse} from '@/components/piyut/heart/HeartVerse';
import {HEART_VERSES} from '@/content/heart/HEART_VERSES';
import type {IHeartVerse} from '@/content/heart/IHeartVerse';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localeToken} from '@/stores/locale/localeToken';

/**
 * Renders one verse.
 *
 * @param verse - the verse
 */
function renderVerse(verse: IHeartVerse): JSX.Element {
    return <HeartVerse key={verse.reference.en} verse={verse} />;
}

/** The verses of the Tanakh about the Torah written on the heart, under the picture of the heart. */
export class HeartVerses extends ScopedAntiHookComponent {
    /** Renders the list. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const labels = DICTIONARIES[locale].heart;
        return (
            <div className="heart-verses">
                <h3 className="heart-verses-title">{labels.title}</h3>
                <p className="heart-verses-lead">{labels.lead}</p>
                <ol className="heart-verse-list">{HEART_VERSES.map(renderVerse)}</ol>
            </div>
        );
    }
}
