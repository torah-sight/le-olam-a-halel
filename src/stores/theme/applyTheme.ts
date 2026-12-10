import {THEME_STORAGE_KEY} from '@/stores/theme/THEME_STORAGE_KEY';
import type {TTheme} from '@/stores/theme/TTheme';

/**
 * Mirrors the theme onto `<html data-theme>` and remembers a user's change.
 * The first detection is not stored, so the system preference keeps applying until the user picks.
 *
 * @param theme - current theme
 * @param previous - theme before the change
 */
export function applyTheme(theme: TTheme | null, previous: TTheme | null | undefined): void {
    if (theme === null) {
        return;
    }
    document.documentElement.dataset['theme'] = theme;
    if (previous !== null && previous !== undefined) {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
    }
}
