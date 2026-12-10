import {ScopedAntiHookComponent} from '@react-carburetor/core';
import {LanguageSwitcher} from '@/components/LanguageSwitcher/LanguageSwitcher';
import {ThemeToggle} from '@/components/ThemeToggle/ThemeToggle';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localePath} from '@/i18n/locale/localePath';
import {localeToken} from '@/stores/locale/localeToken';

/** Top bar: site name, language switcher, theme toggle. */
export class SiteHeader extends ScopedAntiHookComponent {
    /** Renders the header. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        return (
            <header className="site-header">
                <a className="site-brand" href={localePath(locale)}>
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
