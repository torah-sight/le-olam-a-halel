import {Carburetor, bind} from '@react-carburetor/core';
import type {IThemeState} from '@/stores/theme/IThemeState';
import type {TTheme} from '@/stores/theme/TTheme';

/**
 * Writes the active theme.
 *
 * @param draft - store draft
 * @param theme - theme to set
 */
function assignTheme(draft: IThemeState, theme: TTheme): void {
    draft.theme = theme;
}

/**
 * Flips light and dark; an undetected theme counts as light.
 *
 * @param draft - store draft
 */
function flipTheme(draft: IThemeState): void {
    draft.theme = draft.theme === 'dark' ? 'light' : 'dark';
}

/** Holds the colour theme of the page. */
export class ThemeCarburetor extends Carburetor<IThemeState> {
    /**
     * Sets the theme.
     *
     * @param theme - theme to set
     */
    public setTheme(theme: TTheme): void {
        this.update(assignTheme, theme);
    }

    /** Flips the theme; bound, so it can be passed as an event handler. */
    @bind
    public toggle(): void {
        this.update(flipTheme);
    }
}
