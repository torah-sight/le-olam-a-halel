import {bind} from '@react-carburetor/core';
import {bufferedEnd} from '@/components/piyut/player/bufferedEnd';

/** Extra share of the estimated download time kept in reserve. */
const SAFETY_FACTOR = 1.15;

/** Seconds of reserve on top of the estimate. */
const SAFETY_SECONDS = 2;

/** Audio that must already be downloaded ahead of the playback position, seconds. */
const MIN_AHEAD_SECONDS = 2;

/** How often the estimate is refreshed, milliseconds. */
const CHECK_INTERVAL_MS = 250;

/** Wall time needed before the speed estimate is trusted, seconds. */
const MIN_SAMPLE_SECONDS = 0.5;

/**
 * Audio a browser may add to the buffer in one step, seconds. Subtracted from the measured gain, so
 * the first burst after the metadata is not mistaken for download speed.
 */
const BURST_SECONDS = 1.5;

/** How long the download must stand still before it counts as paused by the browser, milliseconds. */
const SUSPEND_MS = 1500;

/** Audio needed ahead of the position to start while the browser holds the download, seconds. */
const SUSPEND_AHEAD_SECONDS = 10;

/**
 * How long after a `suspend` event, with no new data, playback starts anyway, milliseconds. Mobile Chrome
 * fetches only the start of the file until playback begins, so waiting longer would wait forever.
 */
const SUSPENDED_START_MS = 1000;

/**
 * How long nothing may arrive, counted from the press or from the last data, before playback starts anyway,
 * milliseconds. Some browsers (mobile Chrome with data saving) fetch nothing at all until play() is called.
 */
const STILL_START_MS = 2500;

/** Growth after a `suspend` that means the browser resumed the download, seconds of audio. */
const RESUME_SECONDS = 0.5;

/** Audio element events after which the estimate is refreshed. */
const EVENTS = ['progress', 'loadedmetadata', 'canplaythrough'] as const;

/**
 * Starts playback while the file is still downloading, as soon as the rest of it will arrive before
 * the music reaches it: download speed is measured in seconds of audio per second of wall time, and
 * playback waits until the time left to download (with a reserve) fits into the time left to play.
 */
export class ComfortableStart {
    /** The audio element being watched. */
    private readonly audio: HTMLAudioElement;

    /** Called once, when playback can start without stalling. */
    private readonly onReady: () => void;

    /** Interval timer of the periodic check. */
    private readonly timer: number;

    /** Wall time the watch began, milliseconds. */
    private readonly watchedSince: number;

    /** Most audio downloaded so far, seconds. */
    private grownTo = 0;

    /** Wall time the download last grew, milliseconds; 0 until it has. */
    private grownAt = 0;

    /** Wall time data first arrived, milliseconds; 0 until then. */
    private startedAt = 0;

    /** Downloaded audio when data first arrived, seconds. */
    private bufferedAtStart = 0;

    /** Downloaded audio at the last growth, seconds. */
    private lastBuffered = 0;

    /** Wall time of the last growth of the download, milliseconds. */
    private lastGrowthAt = 0;

    /** Wall time of the browser's last `suspend`, milliseconds; 0 while it is downloading. */
    private suspendedAt = 0;

    /** Downloaded audio at that `suspend`, seconds. */
    private bufferedAtSuspend = 0;

    /** Set once playback has been allowed or the wait cancelled. */
    private done = false;

    /**
     * Begins watching the download.
     *
     * @param audio - audio element whose source is loading
     * @param onReady - starts playback
     */
    public constructor(audio: HTMLAudioElement, onReady: () => void) {
        this.audio = audio;
        this.onReady = onReady;
        this.watchedSince = performance.now();
        for (const name of EVENTS) {
            audio.addEventListener(name, this.check);
        }
        audio.addEventListener('suspend', this.suspended);
        this.timer = window.setInterval(this.check, CHECK_INTERVAL_MS);
    }

    /** Stops watching without starting playback. */
    @bind
    public cancel(): void {
        this.done = true;
        for (const name of EVENTS) {
            this.audio.removeEventListener(name, this.check);
        }
        this.audio.removeEventListener('suspend', this.suspended);
        window.clearInterval(this.timer);
    }

    /** Notes that the browser stopped downloading by itself, and looks again. */
    @bind
    protected suspended(): void {
        this.suspendedAt = performance.now();
        this.bufferedAtSuspend = bufferedEnd(this.audio);
        this.check();
    }

    /** Starts playback if the rest of the file will arrive in time. */
    @bind
    protected check(): void {
        if (this.done) {
            return;
        }
        const now = performance.now();
        const buffered = bufferedEnd(this.audio);
        if (buffered > this.grownTo) {
            this.grownTo = buffered;
            this.grownAt = now;
        }
        if (this.suspendedAt !== 0 && buffered > this.bufferedAtSuspend + RESUME_SECONDS) {
            this.suspendedAt = 0;
        }
        const suspended = this.suspendedAt !== 0 && now - this.suspendedAt >= SUSPENDED_START_MS;
        if (suspended || now - Math.max(this.watchedSince, this.grownAt) >= STILL_START_MS) {
            this.ready();
            return;
        }
        const {duration, currentTime} = this.audio;
        if (!Number.isFinite(duration) || duration <= 0 || buffered <= 0) {
            return;
        }
        if (this.startedAt === 0) {
            this.startedAt = now;
            this.bufferedAtStart = buffered;
        }
        if (buffered >= duration - 0.25 || this.heldWithEnough(buffered, currentTime, now)) {
            this.ready();
            return;
        }
        const elapsed = (now - this.startedAt) / 1000;
        const gain = buffered - this.bufferedAtStart - BURST_SECONDS;
        const speed = elapsed >= MIN_SAMPLE_SECONDS ? gain / elapsed : 0;
        if (speed <= 0 || buffered - currentTime < MIN_AHEAD_SECONDS) {
            return;
        }
        const downloadLeft = ((duration - buffered) / speed) * SAFETY_FACTOR + SAFETY_SECONDS;
        if (downloadLeft <= duration - currentTime) {
            this.ready();
        }
    }

    /**
     * Whether the browser itself holds the download with plenty buffered: it loads no more until playback starts.
     *
     * @param buffered - downloaded audio, seconds
     * @param currentTime - playback position, seconds
     * @param now - wall time, milliseconds
     */
    private heldWithEnough(buffered: number, currentTime: number, now: number): boolean {
        if (buffered > this.lastBuffered || this.lastGrowthAt === 0) {
            this.lastBuffered = buffered;
            this.lastGrowthAt = now;
            return false;
        }
        return (
            this.audio.networkState === HTMLMediaElement.NETWORK_IDLE &&
            now - this.lastGrowthAt >= SUSPEND_MS &&
            buffered - currentTime >= SUSPEND_AHEAD_SECONDS
        );
    }

    /** Ends the wait and starts playback. */
    private ready(): void {
        this.cancel();
        this.onReady();
    }
}
