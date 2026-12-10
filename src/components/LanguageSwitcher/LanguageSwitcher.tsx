import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {LocaleLink} from '@/components/LanguageSwitcher/LocaleLink';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {LOCALES} from '@/i18n/locale/LOCALES';
import type {TLocale} from '@/i18n/locale/TLocale';
import {localeToken} from '@/stores/locale/localeToken';

/**
 * Renders one switcher entry.
 *
 * @param locale - language of the entry
 */
function renderLocaleLink(locale: TLocale): JSX.Element {
    return <LocaleLink key={locale} locale={locale} />;
}

/** Links to every language version of the page: /en/, /ru/, /he/. */
export class LanguageSwitcher extends ScopedAntiHookComponent {
    /** Renders the switcher. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        return (
            <nav className="locale-nav" aria-label={DICTIONARIES[locale].languageNav}>
                {LOCALES.map(renderLocaleLink)}
            </nav>
        );
    }
}
