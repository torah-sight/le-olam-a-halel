import {ScopedAntiHookComponent} from '@react-carburetor/core';
import {LOCALE_INFO} from '@/i18n/locale/LOCALE_INFO';
import {localePath} from '@/i18n/locale/localePath';
import type {TLocale} from '@/i18n/locale/TLocale';
import {fromSiteRoot} from '@/routing/fromSiteRoot';
import {localeToken} from '@/stores/locale/localeToken';

/** Props of {@link LocaleLink}. */
export interface ILocaleLinkProps {
    /** Language the link leads to. */
    readonly locale: TLocale;
}

/** A flag link to one language version of the page; marks the current one. */
export class LocaleLink extends ScopedAntiHookComponent<ILocaleLinkProps> {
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
                aria-current={locale === current ? 'page' : undefined}
            >
                <img className="locale-flag" src={fromSiteRoot(info.flag)} alt="" width={24} height={16} />
                <span className="locale-code">{info.short}</span>
            </a>
        );
    }
}
