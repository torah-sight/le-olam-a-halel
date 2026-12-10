import {renderToString} from 'react-dom/server';
import {createPageScope} from '@/app/createPageScope';
import {renderPageTree} from '@/app/renderPageTree';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {LOCALE_INFO} from '@/i18n/locale/LOCALE_INFO';
import {LOCALES} from '@/i18n/locale/LOCALES';
import {localePath} from '@/i18n/locale/localePath';
import type {TLocale} from '@/i18n/locale/TLocale';

/** One prerendered language version, consumed by `scripts/prerender.mjs`. */
export interface IRenderedPage {
    /** Language slug. */
    readonly locale: TLocale;
    /** Relative URL of the page from any language page, e.g. `../ru/`. */
    readonly path: string;
    /** Text direction. */
    readonly dir: 'ltr' | 'rtl';
    /** The `<title>` text. */
    readonly title: string;
    /** The meta description. */
    readonly description: string;
    /** Markup of `#root`. */
    readonly html: string;
}

/**
 * Renders one language version with its own scope.
 *
 * @param locale - language of the page
 */
function renderPage(locale: TLocale): IRenderedPage {
    const scope = createPageScope(locale);
    try {
        const {title, description} = DICTIONARIES[locale].meta;
        const html = renderToString(renderPageTree(scope));
        return {locale, path: localePath(locale), dir: LOCALE_INFO[locale].dir, title, description, html};
    } finally {
        scope.dispose();
    }
}

/** Renders every language version of the page. */
export function renderPages(): IRenderedPage[] {
    return LOCALES.map(renderPage);
}
