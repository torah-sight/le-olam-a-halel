import type {TTheme} from '@/stores/theme/TTheme';

/** Theme store data. */
export interface IThemeState {
    /** Active theme; `null` until the browser's choice is detected (always `null` on the server). */
    theme: TTheme | null;
}
