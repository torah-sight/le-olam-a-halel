import {ScopedAntiHookComponent, bind} from '@react-carburetor/core';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localeToken} from '@/stores/locale/localeToken';
import {applyTheme} from '@/stores/theme/applyTheme';
import {readDocumentTheme} from '@/stores/theme/readDocumentTheme';
import {selectTheme} from '@/stores/theme/selectTheme';
import {themeToken} from '@/stores/theme/themeToken';

/** Icon shown while the dark theme is on. */
const SUN = '☀';

/** Icon shown while the light theme is on. */
const MOON = '☾';

/**
 * Switches light and dark themes. The server renders it undetected; after mount it reads
 * the theme the head script chose, so hydration always matches.
 */
export class ThemeToggle extends ScopedAntiHookComponent {
    /** Detects the theme once and mirrors every change onto the document. */
    protected override useEffects(): void {
        this.useEffect('detectTheme', this.detectTheme, []);
        this.useStoreEffect('applyTheme', this.scoped(themeToken), selectTheme, applyTheme);
    }

    /** Loads the theme chosen by the head script into the store. */
    @bind
    protected detectTheme(): void {
        this.scoped(themeToken).setTheme(readDocumentTheme());
    }

    /** Renders the toggle button. */
    public override render() {
        const store = this.scoped(themeToken);
        const {theme} = this.useCarburetor(store);
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const labels = DICTIONARIES[locale].theme;
        const label = theme === 'dark' ? labels.toLight : labels.toDark;
        return (
            <button type="button" className="theme-toggle" aria-label={label} title={label} onClick={store.toggle}>
                {theme === 'dark' ? SUN : MOON}
            </button>
        );
    }
}
