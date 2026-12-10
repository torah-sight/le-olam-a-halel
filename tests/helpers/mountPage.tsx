import type {CarburetorScope} from '@react-carburetor/core';
import {act} from 'react';
import {createRoot} from 'react-dom/client';
import type {Root} from 'react-dom/client';
import {createPageScope} from '@/app/createPageScope';
import {renderPageTree} from '@/app/renderPageTree';
import type {TLocale} from '@/i18n/locale/TLocale';

/** A page mounted into the jsdom document. */
export interface IMountedPage {
    /** The element the page is in. */
    readonly container: HTMLElement;
    /** The stores of this render. */
    readonly scope: CarburetorScope;
    /** Runs `work`, then lets React finish its updates. */
    readonly act: (work: () => void | Promise<void>) => Promise<void>;
    /** Removes the page and releases its stores. */
    readonly unmount: () => Promise<void>;
}

/**
 * Renders the whole page for a language into the jsdom document, the way the browser entry does.
 *
 * @param locale - language of the page
 */
export async function mountPage(locale: TLocale): Promise<IMountedPage> {
    (globalThis as {IS_REACT_ACT_ENVIRONMENT?: boolean}).IS_REACT_ACT_ENVIRONMENT = true;
    const container = document.createElement('div');
    document.body.appendChild(container);
    const scope = createPageScope(locale);
    const root: Root = createRoot(container);
    await act(async () => {
        root.render(renderPageTree(scope));
    });
    return {
        container,
        scope,
        act: async (work) => {
            await act(async () => {
                await work();
            });
        },
        unmount: async () => {
            await act(async () => {
                root.unmount();
            });
            scope.dispose();
            container.remove();
        },
    };
}

/** Puts the document back as a fresh page at the given path: address, attributes, storage, body. */
export function resetDocument(path: string): void {
    window.history.replaceState(null, '', path);
    document.body.innerHTML = '';
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.lang = '';
    document.documentElement.dir = '';
    document.title = '';
    window.localStorage.clear();
}
