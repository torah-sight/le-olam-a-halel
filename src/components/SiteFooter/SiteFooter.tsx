import {ScopedAntiHookComponent} from '@react-carburetor/core';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localeToken} from '@/stores/locale/localeToken';

/** Bottom bar with a short note. */
export class SiteFooter extends ScopedAntiHookComponent {
    /** Renders the footer. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        return (
            <footer className="site-footer">
                <p>{DICTIONARIES[locale].footer}</p>
            </footer>
        );
    }
}
