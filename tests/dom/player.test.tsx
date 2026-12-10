/** @rstest-environment jsdom */
import {afterEach, beforeEach, describe, expect, it, rs} from '@rstest/core';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import type {IMountedPage} from '../helpers/mountPage';
import {mountPage, resetDocument} from '../helpers/mountPage';

const LABELS = DICTIONARIES.en.player;
const SONG = '../audio/le-olam-ahalel.mp3';

/** What the scripted audio element reports. */
interface IAudioState {
    duration: number;
    buffered: number;
    currentTime: number;
    networkState: number;
    paused: boolean;
}

let page: IMountedPage;
let state: IAudioState;
let play: ReturnType<typeof rs.fn>;
let pause: ReturnType<typeof rs.fn>;

/** The audio element of the player. */
function audio(): HTMLAudioElement {
    const found = page.container.querySelector('audio');
    if (found === null) {
        throw new Error('no audio element');
    }
    return found;
}

/**
 * The first element matching a selector.
 *
 * @param selector - CSS selector
 */
function one<T extends HTMLElement>(selector: string): T {
    const found = page.container.querySelector<T>(selector);
    if (found === null) {
        throw new Error(`nothing matches ${selector}`);
    }
    return found;
}

/** The play button. */
function button(): HTMLButtonElement {
    return one<HTMLButtonElement>('.play-button');
}

/** The class of the download bar: shown while downloading, hidden after. */
function bar(): string {
    return one('.player-buffer, .player-buffer-done').className;
}

/** The time label. */
function time(): string {
    return one('.player-time').textContent ?? '';
}

/**
 * Fires a media event on the audio element and lets React update.
 *
 * @param name - event name
 */
async function fire(name: string): Promise<void> {
    await page.act(() => {
        audio().dispatchEvent(new Event(name));
    });
}

/** Presses the play button. */
async function press(): Promise<void> {
    await page.act(() => button().click());
}

/**
 * Sets a range input the way a user drags it.
 *
 * @param input - the slider
 * @param value - new value
 */
async function slide(input: HTMLInputElement, value: number): Promise<void> {
    await page.act(() => {
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
        setter?.call(input, String(value));
        input.dispatchEvent(new Event('input', {bubbles: true}));
    });
}

/** Makes the audio element report the scripted state, as a real one would. */
function script(): void {
    const element = audio();
    Object.defineProperties(element, {
        duration: {get: () => state.duration, configurable: true},
        currentTime: {get: () => state.currentTime, set: (v: number) => void (state.currentTime = v), configurable: true},
        networkState: {get: () => state.networkState, configurable: true},
        paused: {get: () => state.paused, configurable: true},
        currentSrc: {get: () => element.getAttribute('src') ?? '', configurable: true},
        buffered: {
            get: () => ({length: state.buffered > 0 ? 1 : 0, start: () => 0, end: () => state.buffered}),
            configurable: true,
        },
    });
}

beforeEach(async () => {
    state = {duration: Number.NaN, buffered: 0, currentTime: 0, networkState: 0, paused: true};
    play = rs.fn(() => {
        state.paused = false;
        return Promise.resolve();
    });
    pause = rs.fn(() => {
        state.paused = true;
    });
    rs.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(play as never);
    rs.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(pause as never);
    rs.spyOn(HTMLMediaElement.prototype, 'load').mockImplementation(() => undefined);
    resetDocument('/en/');
    page = await mountPage('en');
    script();
});

afterEach(async () => {
    await page.unmount();
    rs.restoreAllMocks();
});

describe('before the first press', () => {
    it('has loaded nothing: no source, nothing preloaded, set to repeat', () => {
        expect(audio().hasAttribute('src')).toBe(false);
        expect(audio().getAttribute('preload')).toBe('none');
        expect(audio().loop).toBe(true);
        expect(button().getAttribute('aria-label')).toBe(LABELS.play);
        expect(button().disabled).toBe(false);
        expect(time()).toBe('0:00');
        expect(bar()).toBe('player-buffer-done');
    });
});

describe('download link', () => {
    it('saves the MP3 under its own name and leaves the player unloaded', async () => {
        const link = one<HTMLAnchorElement>('.player-download');
        expect(link.getAttribute('href')).toBe(SONG);
        expect(link.getAttribute('download')).toBe('le-olam-ahalel.mp3');
        expect(link.getAttribute('aria-label')).toBe(LABELS.download);
        expect(link.title).toBe(LABELS.download);
        expect(audio().hasAttribute('src')).toBe(false);
        expect(play).not.toHaveBeenCalled();
    });
});

describe('first press', () => {
    it('starts the download and shows it: spinner, percentage, download bar', async () => {
        await press();
        expect(audio().getAttribute('src')).toBe(SONG);
        expect(audio().getAttribute('preload')).toBe('auto');
        expect(button().getAttribute('aria-label')).toBe(LABELS.pause);
        expect(page.container.querySelector('.player-spinner')).not.toBeNull();
        expect(time()).toBe(`${LABELS.loading} 0%`);
        expect(bar()).toBe('player-buffer');
        expect(play).not.toHaveBeenCalled();
    });

    it('shows how much of the song has been downloaded while it waits', async () => {
        await press();
        state.duration = 188;
        state.buffered = 47;
        await fire('loadedmetadata');
        await fire('progress');
        expect(time()).toBe(`${LABELS.loading} 25%`);
        expect(one('.player-buffer-fill').style.width).toBe('25%');
    });

    it('starts playing once the rest will arrive in time, and hides the bar when the file is in', async () => {
        await press();
        state.duration = 188;
        state.buffered = 188;
        await fire('loadedmetadata');
        await fire('progress');
        expect(play).toHaveBeenCalledTimes(1);
        await fire('play');
        expect(button().getAttribute('aria-label')).toBe(LABELS.pause);
        expect(page.container.querySelector('.player-spinner')).toBeNull();
        expect(bar()).toBe('player-buffer-done');
        expect(time()).toBe('0:00 / 3:08');
    });

    it('can be cancelled while it waits, and then never starts', async () => {
        await press();
        await press();
        expect(button().getAttribute('aria-label')).toBe(LABELS.play);
        expect(page.container.querySelector('.player-spinner')).toBeNull();
        state.duration = 188;
        state.buffered = 188;
        await fire('progress');
        expect(play).not.toHaveBeenCalled();
    });

    it('stops showing the download when the browser stops loading by itself', async () => {
        await press();
        state.duration = 188;
        state.buffered = 40;
        state.networkState = 1;
        await fire('loadedmetadata');
        await fire('suspend');
        expect(bar()).toBe('player-buffer-done');
    });

    it('starts after the browser stops at the start of the file, as mobile Chrome does', async () => {
        await press();
        state.duration = 188;
        state.buffered = 1.5;
        state.networkState = 1;
        await fire('loadedmetadata');
        await fire('suspend');
        await page.act(() => new Promise((resolve) => setTimeout(resolve, 1300)));
        expect(play).toHaveBeenCalledTimes(1);
    });

    it('lets the next press start the song when the browser refused to start it', async () => {
        play.mockImplementationOnce(() => Promise.reject(new Error('NotAllowedError')));
        await press();
        state.duration = 188;
        state.buffered = 188;
        await fire('progress');
        await page.act(() => new Promise((resolve) => setTimeout(resolve, 0)));
        expect(button().getAttribute('aria-label')).toBe(LABELS.play);
        await press();
        expect(play).toHaveBeenCalledTimes(2);
    });

    it('goes back to the beginning after a failed download, ready to try again', async () => {
        await press();
        await fire('error');
        expect(audio().hasAttribute('src')).toBe(false);
        expect(button().getAttribute('aria-label')).toBe(LABELS.play);
        expect(bar()).toBe('player-buffer-done');
        await press();
        expect(audio().getAttribute('src')).toBe(SONG);
    });
});

describe('playing', () => {
    beforeEach(async () => {
        await press();
        state.duration = 188;
        state.buffered = 188;
        await fire('loadedmetadata');
        await fire('progress');
        await fire('play');
    });

    it('shows the position', async () => {
        state.currentTime = 72.4;
        await fire('timeupdate');
        expect(time()).toBe('1:12 / 3:08');
        expect(Number(one<HTMLInputElement>('.player-seek').value)).toBeCloseTo(72.4, 1);
    });

    it('pauses and plays again with the same button', async () => {
        await press();
        expect(pause).toHaveBeenCalledTimes(1);
        await fire('pause');
        expect(button().getAttribute('aria-label')).toBe(LABELS.play);
        await press();
        expect(play).toHaveBeenCalledTimes(2);
    });

    it('moves to the place of the seek slider', async () => {
        await slide(one<HTMLInputElement>('.player-seek'), 30);
        expect(state.currentTime).toBe(30);
    });

    it('sets the volume on a decibel scale', async () => {
        const slider = one<HTMLInputElement>('.player-volume-seek');
        expect(slider.getAttribute('aria-label')).toBe(LABELS.volume);
        await slide(slider, 0.4);
        expect(audio().volume).toBeCloseTo(0.0631, 3);
        expect(Number(slider.value)).toBeCloseTo(0.4, 5);
        await slide(slider, 0);
        expect(audio().volume).toBe(0);
        await slide(slider, 1);
        expect(audio().volume).toBe(1);
    });

    it('keeps the download bar away when the song starts over', async () => {
        state.currentTime = 187.9;
        await fire('timeupdate');
        state.currentTime = 0.2;
        state.buffered = 45;
        await fire('timeupdate');
        await fire('progress');
        expect(bar()).toBe('player-buffer-done');
    });
});
