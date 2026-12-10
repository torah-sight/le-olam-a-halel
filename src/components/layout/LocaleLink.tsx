import {ScopedAntiHookComponent, bind} from '@react-carburetor/core';
import type {MouseEvent} from 'react';
import {LOCALE_INFO} from '@/i18n/locale/LOCALE_INFO';
import {localePath} from '@/i18n/locale/localePath';
import type {TLocale} from '@/i18n/locale/TLocale';
import {addressLocale} from '@/routing/addressLocale';
import {fromSiteRoot} from '@/routing/fromSiteRoot';
import {isPlainClick} from '@/routing/isPlainClick';
import {pushLocaleAddress} from '@/routing/pushLocaleAddress';
import {localeToken} from '@/stores/locale/localeToken';

/** Props of {@link LocaleLink}. */
export interface ILocaleLinkProps {
    /** Language the link leads to. */
    readonly locale: TLocale;
}

/**
 * A flag link to one language version of the page; marks the current one. A plain click switches
 * the language in place through the locale store and the History API — the song keeps playing,
 * nothing reloads. Modified clicks ("open in a new tab") work as an ordinary link.
 */
export class LocaleLink extends ScopedAntiHookComponent<ILocaleLinkProps> {
    /**
     * Switches the language without reloading.
     *
     * @param event - click on the link
     */
    @bind
    protected switchLanguage(event: MouseEvent<HTMLAnchorElement>): void {
        if (!isPlainClick(event)) {
            return;
        }
        event.preventDefault();
        const {locale} = this.props;
        if (addressLocale() !== locale) {
            pushLocaleAddress(locale);
            this.scoped(localeToken).setLocale(locale);
        }
    }

    /** Renders the link. */
    public override render() {
        const {locale: current} = this.useCarburetor(this.scoped(localeToken));
        const {locale} = this.props;
        const info = LOCALE_INFO[locale];
        return (
            <a
                className="locale-link"
                href={localePath(locale)}
                hrefLang={locale}
                lang={locale}
                title={info.name}
                onClick={this.switchLanguage}
                aria-current={locale === current ? 'page' : undefined}
            >
                <img className="locale-flag" src={fromSiteRoot(info.flag)} alt="" width={24} height={16} />
                <span className="locale-code">{info.short}</span>
            </a>
        );
    }
}
