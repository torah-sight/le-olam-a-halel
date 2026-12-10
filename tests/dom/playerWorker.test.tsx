/** @rstest-environment jsdom */
import {afterEach, describe, expect, it, rs} from '@rstest/core';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import type {IMountedPage} from '../helpers/mountPage';
import {mountPage, resetDocument} from '../helpers/mountPage';

const LABELS = DICTIONARIES.en.player;

let page: IMountedPage;

/** Message listeners the page attached to the service worker container. */
const listeners = new Set<(event: {data: unknown}) => void>();

/**
 * Gives the page a service worker container and a cache.
 *
 * @param cached - whether the song is already in the cache
 */
function installWorker(cached: boolean): void {
    listeners.clear();
    Object.defineProperty(navigator, 'serviceWorker', {
        configurable: true,
        value: {
            addEventListener: (_type: string, fn: (event: {data: unknown}) => void) => listeners.add(fn),
            removeEventListener: (_type: string, fn: (event: {data: unknown}) => void) => listeners.delete(fn),
        },
    });
    const caches = {match: () => Promise.resolve(cached ? {} : undefined)};
    Object.defineProperty(window, 'caches', {configurable: true, value: caches});
    rs.stubGlobal('caches', caches);
}

/**
 * The worker tells the pages how much of the song has arrived.
 *
 * @param share - share 0–1, or -1 for a failed download
 */
async function report(share: number): Promise<void> {
    const url = new URL('../audio/le-olam-ahalel.mp3', window.location.href).href;
    await page.act(() => {
        listeners.forEach((fn) => fn({data: {type: 'recording-progress', url, share}}));
    });
}

/** The class of the download bar. */
function bar(): string {
    return page.container.querySelector('.player-buffer, .player-buffer-done')?.className ?? '';
}

/** The width of the download bar's fill. */
function fill(): string {
    return page.container.querySelector<HTMLElement>('.player-buffer-fill')?.style.width ?? '';
}

/**
 * Presses play and gives the audio element a duration, as the browser would after a while.
 */
async function startDownload(): Promise<void> {
    rs.spyOn(HTMLMediaElement.prototype, 'load').mockImplementation(() => undefined);
    await page.act(() => page.container.querySelector<HTMLButtonElement>('.play-button')?.click());
}

afterEach(async () => {
    await page.unmount();
    rs.restoreAllMocks();
    rs.unstubAllGlobals();
    Reflect.deleteProperty(navigator, 'serviceWorker');
    Reflect.deleteProperty(window, 'caches');
});

describe('with a service worker', () => {
    it('shows the real share of the download and hides the bar at 100%', async () => {
        installWorker(false);
        resetDocument('/en/');
        page = await mountPage('en');
        await startDownload();
        await report(0.4);
        expect(bar()).toBe('player-buffer');
        expect(fill()).toBe('40%');
        expect(page.container.querySelector('.player-time')?.textContent).toBe(`${LABELS.loading} 40%`);
        await report(1);
        expect(bar()).toBe('player-buffer-done');
    });

    it('goes on showing the download when the browser pauses its own reading', async () => {
        installWorker(false);
        resetDocument('/en/');
        page = await mountPage('en');
        await startDownload();
        await report(0.3);
        await page.act(() => {
            page.container.querySelector('audio')?.dispatchEvent(new Event('suspend'));
        });
        expect(bar()).toBe('player-buffer');
    });

    it('stops showing the download when the worker reports a failure', async () => {
        installWorker(false);
        resetDocument('/en/');
        page = await mountPage('en');
        await startDownload();
        await report(0.3);
        await report(-1);
        await page.act(() => {
            page.container.querySelector('audio')?.dispatchEvent(new Event('suspend'));
        });
        expect(bar()).toBe('player-buffer-done');
    });

    it('never shows the bar for a song that is already in the cache', async () => {
        installWorker(true);
        resetDocument('/en/');
        page = await mountPage('en');
        await page.act(() => new Promise((resolve) => setTimeout(resolve, 10)));
        await startDownload();
        expect(bar()).toBe('player-buffer-done');
    });

    it('shows a download that began on an earlier visit', async () => {
        installWorker(false);
        resetDocument('/en/');
        page = await mountPage('en');
        await report(0.2);
        expect(bar()).toBe('player-buffer');
        expect(fill()).toBe('20%');
    });
});
