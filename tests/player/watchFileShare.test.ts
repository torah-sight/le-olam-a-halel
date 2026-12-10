import {afterEach, describe, expect, it, rs} from '@rstest/core';
import {watchFileShare} from '@/components/piyut/player/watchFileShare';

/** The page, the worker and the cache as the watcher sees them. */
interface IRig {
    /** Delivers a message from the worker. */
    send: (data: unknown) => void;
    /** Number of message listeners attached. */
    attached: () => number;
}

/**
 * Stubs a browser with a service worker.
 *
 * @param options - the scheme and whether the file is already cached
 */
function rig(options: {protocol?: string; cached?: boolean; failCache?: boolean} = {}): IRig {
    const listeners = new Set<(event: {data: unknown}) => void>();
    const cache = {
        match: () =>
            options.failCache === true
                ? Promise.reject(new Error('no cache'))
                : Promise.resolve(options.cached === true ? {} : undefined),
    };
    rs.stubGlobal('window', {
        location: {protocol: options.protocol ?? 'https:', href: 'https://example.org/le-olam-a-halel/ru/'},
        caches: cache,
    });
    rs.stubGlobal('caches', cache);
    rs.stubGlobal('navigator', {
        serviceWorker: {
            addEventListener: (_type: string, fn: (event: {data: unknown}) => void) => listeners.add(fn),
            removeEventListener: (_type: string, fn: (event: {data: unknown}) => void) => listeners.delete(fn),
        },
    });
    return {
        send: (data) => listeners.forEach((fn) => fn({data})),
        attached: () => listeners.size,
    };
}

const URL_OF_SONG = 'https://example.org/le-olam-a-halel/audio/song.mp3';

/** Waits for the cache lookup, which resolves in a microtask. */
function settle(): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 0));
}

afterEach(() => {
    rs.unstubAllGlobals();
});

describe('watchFileShare', () => {
    it('reports nothing and attaches nothing without a service worker', () => {
        rs.stubGlobal('navigator', {});
        rs.stubGlobal('window', {location: {protocol: 'https:'}, caches: {}});
        const onShare = rs.fn();
        const stop = watchFileShare('../audio/song.mp3', onShare);
        stop();
        expect(onShare).not.toHaveBeenCalled();
    });

    it('does not use a worker over file://', () => {
        const r = rig({protocol: 'file:'});
        const onShare = rs.fn();
        watchFileShare('../audio/song.mp3', onShare);
        expect(r.attached()).toBe(0);
    });

    it('passes on the share the worker reports for this recording', () => {
        const r = rig();
        const onShare = rs.fn();
        watchFileShare('../audio/song.mp3', onShare);
        r.send({type: 'recording-progress', url: URL_OF_SONG, share: 0.25});
        r.send({type: 'recording-progress', url: URL_OF_SONG, share: 1});
        expect(onShare.mock.calls).toEqual([[0.25], [1]]);
    });

    it('ignores other recordings and other messages', () => {
        const r = rig();
        const onShare = rs.fn();
        watchFileShare('../audio/song.mp3', onShare);
        r.send({type: 'recording-progress', url: 'https://example.org/other.mp3', share: 0.5});
        r.send({type: 'something-else', url: URL_OF_SONG, share: 0.5});
        r.send('text');
        r.send(null);
        expect(onShare).not.toHaveBeenCalled();
    });

    it('forgets the share when the download failed', () => {
        const r = rig();
        const onShare = rs.fn();
        watchFileShare('../audio/song.mp3', onShare);
        r.send({type: 'recording-progress', url: URL_OF_SONG, share: -1});
        expect(onShare).toHaveBeenCalledWith(null);
    });

    it('knows at once that a cached recording is whole', async () => {
        rig({cached: true});
        const onShare = rs.fn();
        watchFileShare('../audio/song.mp3', onShare);
        await settle();
        expect(onShare).toHaveBeenCalledWith(1);
    });

    it('says nothing when the recording is not cached, or the cache cannot be read', async () => {
        rig({cached: false});
        const none = rs.fn();
        watchFileShare('../audio/song.mp3', none);
        await settle();
        expect(none).not.toHaveBeenCalled();
        rig({failCache: true});
        const broken = rs.fn();
        watchFileShare('../audio/song.mp3', broken);
        await settle();
        expect(broken).not.toHaveBeenCalled();
    });

    it('stops listening when told to', () => {
        const r = rig();
        const stop = watchFileShare('../audio/song.mp3', rs.fn());
        expect(r.attached()).toBe(1);
        stop();
        expect(r.attached()).toBe(0);
    });
});
