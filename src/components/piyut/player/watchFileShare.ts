/** What the service worker sends while a recording downloads. */
interface IShareMessage {
    /** Always `recording-progress`. */
    readonly type: string;
    /** Absolute address of the recording. */
    readonly url: string;
    /** Downloaded share 0–1, or -1 when the download failed. */
    readonly share: number;
}

/**
 * Whether a message from the service worker reports a recording's progress.
 *
 * @param data - message payload
 */
function isShareMessage(data: unknown): data is IShareMessage {
    return typeof data === 'object' && data !== null && 'type' in data && data.type === 'recording-progress';
}

/** Does nothing; the stop function when there is no worker to listen to. */
function stopNothing(): void {}

/**
 * Follows how much of the recording the service worker has downloaded, and learns at once when it is
 * already in the cache. Without a worker (file://, old browsers) it reports nothing.
 *
 * @param url - the recording, relative to the page
 * @param onShare - receives the downloaded share 0–1, or null when it is no longer known
 * @returns stops the watching
 */
export function watchFileShare(url: string, onShare: (share: number | null) => void): () => void {
    if (!('serviceWorker' in navigator) || !('caches' in window) || !window.location.protocol.startsWith('http')) {
        return stopNothing;
    }
    const absolute = new URL(url, window.location.href).href;
    const listener = (event: MessageEvent<unknown>): void => {
        if (isShareMessage(event.data) && event.data.url === absolute) {
            onShare(event.data.share < 0 ? null : event.data.share);
        }
    };
    navigator.serviceWorker.addEventListener('message', listener);
    void caches
        .match(absolute)
        .then((hit) => (hit === undefined ? undefined : onShare(1)))
        .catch(stopNothing);
    return () => navigator.serviceWorker.removeEventListener('message', listener);
}
