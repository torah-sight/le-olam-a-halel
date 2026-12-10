import {afterEach, beforeEach, describe, expect, it, rs} from '@rstest/core';
import {ComfortableStart} from '@/components/piyut/player/ComfortableStart';

/** The browser events the watcher listens to. */
const EVENTS = ['progress', 'loadedmetadata', 'canplaythrough', 'suspend'];

/** A scripted audio element and the clock that drives the watcher. */
interface IRig {
    /** The element handed to the watcher. */
    audio: HTMLAudioElement;
    /** Seconds of audio downloaded from the start, contiguous. */
    set: (state: {duration?: number; buffered?: number; currentTime?: number; networkState?: number}) => void;
    /** Moves the wall clock by `ms` and runs the periodic check once. */
    tick: (ms: number) => void;
    /** Fires a media event. */
    fire: (name: string) => void;
    /** Listeners currently attached. */
    listeners: Map<string, () => void>;
    /** Whether the interval was cleared. */
    cleared: () => boolean;
}

/**
 * Builds the rig: stubs the clock and the interval, and returns a scriptable element.
 */
function rig(): IRig {
    let now = 1000;
    let check: (() => void) | null = null;
    let cleared = false;
    const state = {duration: Number.NaN, buffered: 0, currentTime: 0, networkState: 2};
    const listeners = new Map<string, () => void>();
    rs.stubGlobal('performance', {now: () => now});
    rs.stubGlobal('HTMLMediaElement', {NETWORK_IDLE: 1, NETWORK_LOADING: 2});
    rs.stubGlobal('window', {
        setInterval: (fn: () => void) => {
            check = fn;
            return 7;
        },
        clearInterval: () => {
            cleared = true;
        },
    });
    const audio = {
        get duration() {
            return state.duration;
        },
        get currentTime() {
            return state.currentTime;
        },
        get networkState() {
            return state.networkState;
        },
        get buffered() {
            const end = state.buffered;
            return {length: end > 0 ? 1 : 0, start: () => 0, end: () => end};
        },
        addEventListener: (name: string, fn: () => void) => listeners.set(name, fn),
        removeEventListener: (name: string) => listeners.delete(name),
    } as unknown as HTMLAudioElement;
    return {
        audio,
        set: (next) => Object.assign(state, next),
        tick: (ms) => {
            now += ms;
            check?.();
        },
        fire: (name) => listeners.get(name)?.(),
        listeners,
        cleared: () => cleared,
    };
}

beforeEach(() => {
    rs.restoreAllMocks();
});

afterEach(() => {
    rs.unstubAllGlobals();
});

describe('ComfortableStart', () => {
    it('listens to the media events and checks on a timer', () => {
        const r = rig();
        new ComfortableStart(r.audio, rs.fn());
        expect([...r.listeners.keys()].sort()).toEqual([...EVENTS].sort());
    });

    it('waits until the length is known', () => {
        const r = rig();
        const ready = rs.fn();
        new ComfortableStart(r.audio, ready);
        r.set({buffered: 50});
        r.tick(250);
        expect(ready).not.toHaveBeenCalled();
    });

    it('waits a little while nothing has been buffered yet', () => {
        const r = rig();
        const ready = rs.fn();
        new ComfortableStart(r.audio, ready);
        r.set({duration: 188, buffered: 0});
        r.tick(250);
        r.tick(2000);
        expect(ready).not.toHaveBeenCalled();
    });

    it('starts anyway when nothing at all arrives, as in a browser that loads only on play()', () => {
        const r = rig();
        const ready = rs.fn();
        new ComfortableStart(r.audio, ready);
        r.tick(2000);
        expect(ready).not.toHaveBeenCalled();
        r.tick(600);
        expect(ready).toHaveBeenCalledTimes(1);
    });

    it('starts anyway when the download stands still after the start of the file', () => {
        const r = rig();
        const ready = rs.fn();
        new ComfortableStart(r.audio, ready);
        r.set({duration: 188, buffered: 3});
        r.tick(250);
        r.tick(2000);
        expect(ready).not.toHaveBeenCalled();
        r.tick(500);
        expect(ready).toHaveBeenCalledTimes(1);
    });

    it('starts at once when the whole file is in', () => {
        const r = rig();
        const ready = rs.fn();
        new ComfortableStart(r.audio, ready);
        r.set({duration: 188, buffered: 188});
        r.tick(250);
        expect(ready).toHaveBeenCalledTimes(1);
        expect(r.cleared()).toBe(true);
        expect(r.listeners.size).toBe(0);
        r.tick(250);
        expect(ready).toHaveBeenCalledTimes(1);
    });

    it('starts early on a fast connection', () => {
        const r = rig();
        const ready = rs.fn();
        new ComfortableStart(r.audio, ready);
        r.set({duration: 188, buffered: 1.3});
        r.tick(250);
        expect(ready).not.toHaveBeenCalled();
        r.set({buffered: 12});
        r.tick(1000);
        expect(ready).toHaveBeenCalledTimes(1);
    });

    it('does not take the first burst for speed on a connection slower than the song', () => {
        const r = rig();
        const ready = rs.fn();
        new ComfortableStart(r.audio, ready);
        r.set({duration: 188, buffered: 1.27});
        r.tick(250);
        let seconds = 0;
        while (seconds < 70) {
            seconds += 0.25;
            r.set({buffered: 1.27 + seconds * 0.78});
            r.tick(250);
        }
        expect(ready).not.toHaveBeenCalled();
    });

    it('starts on that slow connection once the rest will arrive before the music reaches it', () => {
        const r = rig();
        const ready = rs.fn();
        new ComfortableStart(r.audio, ready);
        r.set({duration: 188, buffered: 1.27});
        r.tick(250);
        let seconds = 0;
        while (seconds < 120 && ready.mock.calls.length === 0) {
            seconds += 0.25;
            r.set({buffered: 1.27 + seconds * 0.78});
            r.tick(250);
        }
        expect(ready).toHaveBeenCalledTimes(1);
        expect(seconds).toBeGreaterThan(70);
        expect(seconds).toBeLessThan(95);
    });

    it('starts when the browser holds the download with plenty buffered', () => {
        const r = rig();
        const ready = rs.fn();
        new ComfortableStart(r.audio, ready);
        r.set({duration: 188, buffered: 20, networkState: 1});
        r.tick(250);
        expect(ready).not.toHaveBeenCalled();
        r.tick(1600);
        expect(ready).toHaveBeenCalledTimes(1);
    });

    it('does not take a short hold for readiness while there is little buffered ahead', () => {
        const r = rig();
        const ready = rs.fn();
        new ComfortableStart(r.audio, ready);
        r.set({duration: 188, buffered: 4, networkState: 1});
        r.tick(250);
        r.tick(1600);
        expect(ready).not.toHaveBeenCalled();
    });

    it('starts soon after the browser suspends the download by itself, as mobile Chrome does', () => {
        const r = rig();
        const ready = rs.fn();
        new ComfortableStart(r.audio, ready);
        r.set({duration: 188, buffered: 1.2, networkState: 1});
        r.fire('suspend');
        r.tick(500);
        expect(ready).not.toHaveBeenCalled();
        r.tick(600);
        expect(ready).toHaveBeenCalledTimes(1);
    });

    it('starts a second after a suspend even before the length is known (preload none)', () => {
        const r = rig();
        const ready = rs.fn();
        new ComfortableStart(r.audio, ready);
        r.fire('suspend');
        r.tick(500);
        expect(ready).not.toHaveBeenCalled();
        r.tick(600);
        expect(ready).toHaveBeenCalledTimes(1);
    });

    it('keeps measuring when the download resumes after a suspend', () => {
        const r = rig();
        const ready = rs.fn();
        new ComfortableStart(r.audio, ready);
        r.set({duration: 188, buffered: 1.2, networkState: 2});
        r.fire('suspend');
        r.set({buffered: 2.4});
        r.tick(1500);
        r.set({buffered: 2.9});
        r.tick(1500);
        expect(ready).not.toHaveBeenCalled();
    });

    it('checks again on every media event', () => {
        const r = rig();
        const ready = rs.fn();
        new ComfortableStart(r.audio, ready);
        r.set({duration: 188, buffered: 188});
        r.fire('canplaythrough');
        expect(ready).toHaveBeenCalledTimes(1);
    });

    it('can be cancelled, and then never starts', () => {
        const r = rig();
        const ready = rs.fn();
        const watcher = new ComfortableStart(r.audio, ready);
        watcher.cancel();
        expect(r.cleared()).toBe(true);
        expect(r.listeners.size).toBe(0);
        r.set({duration: 188, buffered: 188});
        r.tick(250);
        expect(ready).not.toHaveBeenCalled();
    });
});
