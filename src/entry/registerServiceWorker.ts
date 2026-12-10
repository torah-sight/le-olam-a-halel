import {fromSiteRoot} from '@/routing/fromSiteRoot';

/** Without the worker the song still plays; it is just not kept between visits. */
function ignoreFailure(): void {}

/**
 * Registers the service worker that keeps recordings in the browser cache, so a song is downloaded
 * once. Only over http(s): file:// pages have no service workers and read the file from disk anyway.
 */
export function registerServiceWorker(): void {
    if (!('serviceWorker' in navigator) || !window.location.protocol.startsWith('http')) {
        return;
    }
    navigator.serviceWorker.register(fromSiteRoot('sw.js')).catch(ignoreFailure);
}
