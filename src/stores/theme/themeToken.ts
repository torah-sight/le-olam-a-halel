import {carburetorToken} from '@react-carburetor/core';
import {ThemeCarburetor} from '@/stores/theme/ThemeCarburetor';

/** Creates a theme store with the theme not yet detected. */
function createThemeStore(): ThemeCarburetor {
    return new ThemeCarburetor({theme: null});
}

/** Scope token of the theme store. */
export const themeToken = carburetorToken(createThemeStore, 'theme');
