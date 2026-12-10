import '@fontsource-variable/inter';
import '@fontsource-variable/frank-ruhl-libre';
import '@/styles/index.css';
import {createRoot, hydrateRoot} from 'react-dom/client';
import {createPageScope} from '@/app/createPageScope';
import {renderPageTree} from '@/app/renderPageTree';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {LOCALE_INFO} from '@/i18n/locale/LOCALE_INFO';
import {localeFromPath} from '@/i18n/locale/localeFromPath';
import {registerServiceWorker} from '@/entry/registerServiceWorker';
import {openFolderLinksAsIndex} from '@/routing/openFolderLinksAsIndex';

/** Hydrates a prerendered page, or renders from scratch in the dev server. */
function mount(): void {
    openFolderLinksAsIndex();
    const locale = localeFromPath(window.location.pathname);
    const root = document.documentElement;
    root.lang = locale;
    root.dir = LOCALE_INFO[locale].dir;
    document.title = DICTIONARIES[locale].meta.title;

    const container = document.getElementById('root');
    if (container === null) {
        throw new Error('#root is missing from the page');
    }
    const tree = renderPageTree(createPageScope(locale));
    if (container.hasChildNodes()) {
        hydrateRoot(container, tree);
    } else {
        createRoot(container).render(tree);
    }
}

mount();
registerServiceWorker();
