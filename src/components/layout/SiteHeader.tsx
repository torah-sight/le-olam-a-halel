import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {ReactNode} from 'react';
import {LanguageSwitcher} from '@/components/layout/LanguageSwitcher';
import {ThemeToggle} from '@/components/layout/ThemeToggle';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localePath} from '@/i18n/locale/localePath';
import {localeToken} from '@/stores/locale/localeToken';

/** Props of {@link SiteHeader}. */
export interface ISiteHeaderProps {
    /** Page-specific content centred on the page between the site name and the controls, e.g. a player. */
    readonly children?: ReactNode;
}

/**
 * Top bar, always visible over the page as frosted glass: site name, an optional page slot,
 * language switcher, theme toggle. Its layout stays left-to-right on every page, so switching
 * to Hebrew does not mirror it; Hebrew text inside still reads right-to-left.
 */
export class SiteHeader extends ScopedAntiHookComponent<ISiteHeaderProps> {
    /** Renders the header. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        return (
            <header className="site-header" dir="ltr">
                <a className="site-brand" href={localePath(locale)} dir="auto">
                    {DICTIONARIES[locale].siteName}
                </a>
                <div className="header-slot">{this.props.children}</div>
                <div className="header-controls">
                    <LanguageSwitcher />
                    <ThemeToggle />
                </div>
            </header>
        );
    }
}
