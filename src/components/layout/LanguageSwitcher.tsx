import {ScopedAntiHookComponent, bind} from '@react-carburetor/core';
import type {JSX} from 'react';
import {LocaleLink} from '@/components/layout/LocaleLink';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {LOCALES} from '@/i18n/locale/LOCALES';
import type {TLocale} from '@/i18n/locale/TLocale';
import {addressLocale} from '@/routing/addressLocale';
import {applyLocale} from '@/stores/locale/applyLocale';
import {localeToken} from '@/stores/locale/localeToken';
import {selectLocale} from '@/stores/locale/selectLocale';

/**
 * Renders one switcher entry.
 *
 * @param locale - language of the entry
 */
function renderLocaleLink(locale: TLocale): JSX.Element {
    return <LocaleLink key={locale} locale={locale} />;
}

/**
 * Links to every language version of the page: /en/, /ru/, /he/. Also keeps the document in step
 * with the language (`lang`, `dir`, title) and follows the back and forward buttons.
 */
export class LanguageSwitcher extends ScopedAntiHookComponent {
    /** Mirrors the language onto the document and listens to history navigation. */
    protected override useEffects(): void {
        this.useStoreEffect('applyLocale', this.scoped(localeToken), selectLocale, applyLocale);
        this.useEffect('history', this.followHistory, []);
    }

    /** Adopts the language of the address, follows the back and forward buttons; returns the cleanup. */
    @bind
    protected followHistory(): () => void {
        this.applyAddress();
        window.addEventListener('popstate', this.applyAddress);
        return this.stopFollowingHistory;
    }

    /** Stops following the back and forward buttons. */
    @bind
    protected stopFollowingHistory(): void {
        window.removeEventListener('popstate', this.applyAddress);
    }

    /** Sets the language the address bar shows. */
    @bind
    protected applyAddress(): void {
        this.scoped(localeToken).setLocale(addressLocale());
    }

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
