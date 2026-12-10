import {ScopedAntiHookComponent} from '@react-carburetor/core';
import {LanguageSwitcher} from '@/components/layout/LanguageSwitcher';
import {ThemeToggle} from '@/components/layout/ThemeToggle';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localePath} from '@/i18n/locale/localePath';
import {localeToken} from '@/stores/locale/localeToken';

/**
 * Top bar: site name, language switcher, theme toggle. Its layout stays left-to-right on every page,
 * so switching to Hebrew does not mirror it; Hebrew text inside still reads right-to-left.
 */
export class SiteHeader extends ScopedAntiHookComponent {
    /** Renders the header. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        return (
            <header className="site-header" dir="ltr">
                <a className="site-brand" href={localePath(locale)} dir="auto">
                    {DICTIONARIES[locale].siteName}
                </a>
                <div className="header-controls">
                    <LanguageSwitcher />
                    <ThemeToggle />
                </div>
            </header>
        );
    }
}
