import type {TReadonly} from '@react-carburetor/core';
import type {IThemeState} from '@/stores/theme/IThemeState';
import type {TTheme} from '@/stores/theme/TTheme';

/**
 * Selects the active theme.
 *
 * @param state - theme store data
 */
export function selectTheme(state: TReadonly<IThemeState>): TTheme | null {
    return state.theme;
}
