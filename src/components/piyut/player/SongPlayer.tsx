import {ScopedAntiHookComponent, bind} from '@react-carburetor/core';
import type {ChangeEvent, JSX, SyntheticEvent} from 'react';
import {bufferedEnd} from '@/components/piyut/player/bufferedEnd';
import {ComfortableStart} from '@/components/piyut/player/ComfortableStart';
import {formatTime} from '@/components/piyut/player/formatTime';
import {positionToVolume} from '@/components/piyut/player/positionToVolume';
import {watchFileShare} from '@/components/piyut/player/watchFileShare';
import {SONG_FILE} from '@/content/song/SONG_FILE';
import type {IDictionary} from '@/i18n/dictionary/IDictionary';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {fromSiteRoot} from '@/routing/fromSiteRoot';
import {localeToken} from '@/stores/locale/localeToken';
import type {IPlayerState} from '@/stores/player/IPlayerState';
import {playerToken} from '@/stores/player/playerToken';

/** Play triangle. */
const PLAY_ICON = (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor">
        <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
    </svg>
);

/** Pause bars. */
const PAUSE_ICON = (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor">
        <rect x="6" y="5" width="4" height="14" rx="1.2" />
        <rect x="14" y="5" width="4" height="14" rx="1.2" />
    </svg>
);

/** Spinning arc shown while the file loads before playback. */
const LOADING_ICON = (
    <svg className="player-spinner" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none">
        <path d="M12 3a9 9 0 1 0 9 9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
);

/** Speaker drawn next to the volume slider. */
const VOLUME_ICON = (
    <svg className="player-volume-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor">
        <path d="M4 9.5v5h3.5l4.5 3.8V5.7L7.5 9.5H4Zm11.2-1.4a1 1 0 0 0-1.4 1.4 3.8 3.8 0 0 1 0 5 1 1 0 1 0 1.4 1.4 5.8 5.8 0 0 0 0-7.8Z" />
    </svg>
);

/** Arrow into a tray, for the download link. */
const DOWNLOAD_ICON = (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none">
        <path
            d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19.5h14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

/** Where the recording is served from, or null while there is none. */
const SONG_URL = SONG_FILE === null ? null : fromSiteRoot(SONG_FILE);

/** The file name a download is saved under. */
const SONG_NAME = SONG_FILE?.split('/').pop() ?? '';

/** The values the player renders from. */
type TPlayerView = Pick<
    IPlayerState,
    'playing' | 'loading' | 'current' | 'duration' | 'buffered' | 'downloading' | 'volume' | 'fileShare' | 'fileKnown'
>;

/**
 * How much of the file is downloaded, 0–1: the service worker's count when there is one, otherwise
 * what the audio element has buffered.
 *
 * @param view - player state
 */
function downloadShare(view: TPlayerView): number {
    if (view.fileKnown) {
        return view.fileShare;
    }
    return view.duration > 0 ? Math.min(1, view.buffered / view.duration) : 0;
}

/**
 * The time, the loading share, or "soon" without a recording.
 *
 * @param labels - player strings
 * @param view - player state
 */
function timeLabel(labels: IDictionary['player'], view: TPlayerView): string {
    if (SONG_URL === null) {
        return labels.soon;
    }
    if (view.loading) {
        return `${labels.loading} ${Math.round(downloadShare(view) * 100)}%`;
    }
    return view.duration > 0 ? `${formatTime(view.current)} / ${formatTime(view.duration)}` : formatTime(0);
}

/**
 * The link that saves the recording as a file; nothing while there is none.
 *
 * @param labels - player strings
 */
function downloadLink(labels: IDictionary['player']): JSX.Element | null {
    if (SONG_URL === null) {
        return null;
    }
    return (
        <a
            className="player-download"
            href={SONG_URL}
            download={SONG_NAME}
            aria-label={labels.download}
            title={labels.download}
        >
            {DOWNLOAD_ICON}
        </a>
    );
}

/**
 * Whether the download bar shows: only during the first download, from the first press until the
 * file is in, or the browser stops loading. Later buffering (a loop, a seek) never brings it back.
 *
 * @param view - player state
 */
function isDownloading(view: TPlayerView): boolean {
    if (!view.downloading) {
        return false;
    }
    return view.fileKnown ? view.fileShare < 1 : !(view.duration > 0 && view.buffered >= view.duration - 0.25);
}

/**
 * The song player, compact enough for the header: a round play button, a seek bar with the download
 * bar under it, and the time. Nothing is downloaded until the first press; playback then starts as soon
 * as the rest of the file will arrive in time, and the song repeats until it is stopped.
 */
export class SongPlayer extends ScopedAntiHookComponent {
    /** The `<audio>` element, once mounted. */
    private audio: HTMLAudioElement | null = null;

    /** The pending start while the file loads, if any. */
    private pendingStart: ComfortableStart | null = null;

    /** Whether the service worker reports the download, so the audio element's pauses do not end it. */
    private shareKnown = false;

    /**
     * Keeps the `<audio>` element for the controls.
     *
     * @param element - mounted element, or null on unmount
     */
    @bind
    protected attachAudio(element: HTMLAudioElement | null): void {
        this.audio = element;
    }

    /** Registers the cleanup that drops a pending start when the player unmounts. */
    protected override useEffects(): void {
        this.useEffect('pendingStart', this.cancelOnUnmount, []);
        this.useEffect('fileShare', this.followFile, []);
    }

    /** Starts following the download share reported by the service worker; returns the cleanup. */
    @bind
    protected followFile(): () => void {
        return watchFileShare(SONG_URL ?? '', this.recordFileShare);
    }

    /**
     * Records the downloaded share of the file.
     *
     * @param share - share 0–1, or null when unknown
     */
    @bind
    protected recordFileShare(share: number | null): void {
        const store = this.scoped(playerToken);
        this.shareKnown = share !== null;
        store.setFileShare(share);
        if (share !== null) {
            store.setDownloading(share < 1);
        }
    }

    /** Ends the first download: the bar is gone for good, whatever the browser loads later. */
    @bind
    protected settleDownload(): void {
        this.scoped(playerToken).setDownloading(false);
    }

    /** The browser stopped loading by itself; with a service worker the download goes on without it. */
    @bind
    protected onSuspend(): void {
        if (!this.shareKnown) {
            this.settleDownload();
        }
    }

    /** Returns the cleanup for {@link useEffects}. */
    @bind
    protected cancelOnUnmount(): () => void {
        return this.cancelPendingStart;
    }

    /** Drops a pending start, if any. */
    @bind
    protected cancelPendingStart(): void {
        this.pendingStart?.cancel();
        this.pendingStart = null;
        this.scoped(playerToken).setLoading(false);
    }

    /** First press downloads the file; later presses play or pause; a press while loading cancels. */
    @bind
    protected togglePlay(): void {
        const {audio} = this;
        if (audio === null || SONG_URL === null) {
            return;
        }
        if (this.pendingStart !== null) {
            this.cancelPendingStart();
        } else if (audio.currentSrc === '') {
            this.startLoading(audio, SONG_URL);
        } else if (audio.paused) {
            audio.play().catch(this.onPlayRefused);
        } else {
            audio.pause();
        }
    }

    /**
     * Sets the source for the first time and waits for a comfortable moment to start.
     *
     * @param audio - the audio element
     * @param url - the recording
     */
    protected startLoading(audio: HTMLAudioElement, url: string): void {
        // The user asked for the song: let the browser buffer eagerly.
        audio.preload = 'auto';
        // Setting the source starts the load; an extra load() would restart the request.
        audio.src = url;
        this.scoped(playerToken).setLoading(true);
        this.scoped(playerToken).setDownloading(true);
        this.pendingStart = new ComfortableStart(audio, this.playWhenReady);
    }

    /** Starts playback once enough is downloaded. */
    @bind
    protected playWhenReady(): void {
        this.pendingStart = null;
        this.scoped(playerToken).setLoading(false);
        this.audio?.play().catch(this.onPlayRefused);
    }

    /** The browser refused to start (autoplay rules): the next press starts it from its own gesture. */
    @bind
    protected onPlayRefused(): void {
        this.scoped(playerToken).setPlaying(false);
    }

    /** Records that the song plays. */
    @bind
    protected onPlay(): void {
        this.scoped(playerToken).setPlaying(true);
    }

    /** Records that the song stopped. */
    @bind
    protected onPause(): void {
        this.scoped(playerToken).setPlaying(false);
    }

    /**
     * Records the position.
     *
     * @param event - time update of the audio element
     */
    @bind
    protected onTimeUpdate(event: SyntheticEvent<HTMLAudioElement>): void {
        this.scoped(playerToken).setCurrent(event.currentTarget.currentTime);
    }

    /**
     * Records the length once known.
     *
     * @param event - metadata or length change of the audio element
     */
    @bind
    protected onDuration(event: SyntheticEvent<HTMLAudioElement>): void {
        this.scoped(playerToken).setDuration(event.currentTarget.duration);
    }

    /**
     * Records how much is downloaded.
     *
     * @param event - download progress of the audio element
     */
    @bind
    protected onProgress(event: SyntheticEvent<HTMLAudioElement>): void {
        const audio = event.currentTarget;
        this.scoped(playerToken).setBuffered(bufferedEnd(audio));
        if (audio.duration > 0 && bufferedEnd(audio) >= audio.duration - 0.25 && !this.shareKnown) {
            this.settleDownload();
        }
    }

    /**
     * Drops a failed download, so the spinner stops and the next press tries again.
     *
     * @param event - error of the audio element
     */
    @bind
    protected onError(event: SyntheticEvent<HTMLAudioElement>): void {
        const audio = event.currentTarget;
        this.cancelPendingStart();
        this.settleDownload();
        audio.removeAttribute('src');
        audio.load();
        this.scoped(playerToken).setBuffered(0);
    }

    /**
     * Sets the volume from the slider; the position maps to the volume on a decibel scale.
     *
     * @param event - slider change
     */
    @bind
    protected onVolume(event: ChangeEvent<HTMLInputElement>): void {
        const position = Number(event.currentTarget.value);
        if (this.audio !== null) {
            this.audio.volume = positionToVolume(position);
        }
        this.scoped(playerToken).setVolume(position);
    }

    /**
     * Moves playback to the slider position.
     *
     * @param event - slider change
     */
    @bind
    protected onSeek(event: ChangeEvent<HTMLInputElement>): void {
        if (this.audio !== null) {
            this.audio.currentTime = Number(event.currentTarget.value);
        }
    }

    /** Renders the audio element: no source until the first press, repeating playback. */
    protected renderAudio(): JSX.Element | null {
        if (SONG_URL === null) {
            return null;
        }
        return (
            <audio
                ref={this.attachAudio}
                preload="none"
                loop
                onPlay={this.onPlay}
                onPause={this.onPause}
                onTimeUpdate={this.onTimeUpdate}
                onLoadedMetadata={this.onDuration}
                onDurationChange={this.onDuration}
                onProgress={this.onProgress}
                onSuspend={this.onSuspend}
                onError={this.onError}
            />
        );
    }

    /**
     * Renders the seek bar, the download bar and the time.
     *
     * @param labels - player strings
     * @param view - player state
     */
    protected renderBody(labels: IDictionary['player'], view: TPlayerView): JSX.Element {
        const share = downloadShare(view) * 100;
        return (
            <div className="player-body">
                <div className="player-track">
                    <input
                        type="range"
                        className="player-seek"
                        min={0}
                        max={view.duration}
                        step={0.1}
                        value={view.current}
                        disabled={view.duration <= 0}
                        aria-label={labels.seek}
                        onChange={this.onSeek}
                    />
                    <div className={isDownloading(view) ? 'player-buffer' : 'player-buffer-done'} aria-hidden="true">
                        <div className="player-buffer-fill" style={{width: `${share}%`}} />
                    </div>
                </div>
                <p className="player-time">{timeLabel(labels, view)}</p>
            </div>
        );
    }

    /**
     * Renders the volume slider, shown from small tablets up; phones use their own volume keys.
     *
     * @param labels - player strings
     * @param volume - slider position, 0–1
     */
    protected renderVolume(labels: IDictionary['player'], volume: number): JSX.Element {
        return (
            <div className="player-volume">
                {VOLUME_ICON}
                <input
                    type="range"
                    className="player-volume-seek"
                    min={0}
                    max={1}
                    step={0.01}
                    value={volume}
                    aria-label={labels.volume}
                    onChange={this.onVolume}
                />
            </div>
        );
    }

    /** Renders the player. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const view = this.useCarburetor(this.scoped(playerToken));
        const {playing, loading} = view;
        const labels = DICTIONARIES[locale].player;
        const icon = loading ? LOADING_ICON : playing ? PAUSE_ICON : PLAY_ICON;
        return (
            <section className="song-player" aria-label={labels.title}>
                {this.renderAudio()}
                <button
                    type="button"
                    className="play-button"
                    aria-label={playing || loading ? labels.pause : labels.play}
                    disabled={SONG_URL === null}
                    onClick={this.togglePlay}
                >
                    {icon}
                </button>
                {this.renderBody(labels, view)}
                {this.renderVolume(labels, view.volume)}
                {downloadLink(labels)}
            </section>
        );
    }
}
