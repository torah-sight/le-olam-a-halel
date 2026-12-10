import type {TTheme} from '@/stores/theme/TTheme';

/** Reads the theme the inline head script put on `<html data-theme>`. */
export function readDocumentTheme(): TTheme {
    return document.documentElement.dataset['theme'] === 'dark' ? 'dark' : 'light';
}
