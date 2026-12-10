import {ScopedAntiHookComponent, bind} from '@react-carburetor/core';
import type {ChangeEvent, JSX, SyntheticEvent} from 'react';
import {formatTime} from '@/components/piyut/player/formatTime';
import {SONG_FILE} from '@/content/song/SONG_FILE';
import type {IDictionary} from '@/i18n/dictionary/IDictionary';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {fromSiteRoot} from '@/routing/fromSiteRoot';
import {localeToken} from '@/stores/locale/localeToken';
import {playerToken} from '@/stores/player/playerToken';

/** Play triangle. */
const PLAY_ICON = (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
        <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
    </svg>
);

/** Pause bars. */
const PAUSE_ICON = (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
        <rect x="6" y="5" width="4" height="14" rx="1.2" />
        <rect x="14" y="5" width="4" height="14" rx="1.2" />
    </svg>
);

/** Where the recording is served from, or null while there is none. */
const SONG_URL = SONG_FILE === null ? null : fromSiteRoot(SONG_FILE);

/**
 * The song player: a round play button, a seek bar and the time. Until the recording is added
 * (see `SONG_FILE`) it shows "coming soon" with its controls disabled.
 */
export class SongPlayer extends ScopedAntiHookComponent {
    /** The `<audio>` element, once mounted. */
    private audio: HTMLAudioElement | null = null;

    /**
     * Keeps the `<audio>` element for the controls.
     *
     * @param element - mounted element, or null on unmount
     */
    @bind
    protected attachAudio(element: HTMLAudioElement | null): void {
        this.audio = element;
    }

    /** Starts or pauses the song. */
    @bind
    protected togglePlay(): void {
        const {audio} = this;
        if (audio === null) {
            return;
        }
        if (audio.paused) {
            void audio.play();
        } else {
            audio.pause();
        }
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
     * @param event - metadata load of the audio element
     */
    @bind
    protected onLoadedMetadata(event: SyntheticEvent<HTMLAudioElement>): void {
        this.scoped(playerToken).setDuration(event.currentTarget.duration);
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

    /** Renders the hidden audio element when there is a recording. */
    protected renderAudio(): JSX.Element | null {
        if (SONG_URL === null) {
            return null;
        }
        return (
            <audio
                ref={this.attachAudio}
                src={SONG_URL}
                preload="metadata"
                onPlay={this.onPlay}
                onPause={this.onPause}
                onEnded={this.onPause}
                onTimeUpdate={this.onTimeUpdate}
                onLoadedMetadata={this.onLoadedMetadata}
            />
        );
    }

    /**
     * Renders the title, seek bar and time.
     *
     * @param labels - player strings
     * @param current - position, seconds
     * @param duration - length, seconds
     */
    protected renderBody(labels: IDictionary['player'], current: number, duration: number): JSX.Element {
        const ready = SONG_URL !== null;
        return (
            <div className="player-body">
                <p className="player-title">{labels.title}</p>
                <input
                    type="range"
                    className="player-seek"
                    min={0}
                    max={duration}
                    step={0.1}
                    value={current}
                    disabled={!ready}
                    aria-label={labels.seek}
                    onChange={this.onSeek}
                />
                <p className="player-time">
                    {ready ? `${formatTime(current)} / ${formatTime(duration)}` : labels.soon}
                </p>
            </div>
        );
    }

    /** Renders the player. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {playing, current, duration} = this.useCarburetor(this.scoped(playerToken));
        const labels = DICTIONARIES[locale].player;
        return (
            <section className="song-player" aria-label={labels.title}>
                {this.renderAudio()}
                <button
                    type="button"
                    className="play-button"
                    aria-label={playing ? labels.pause : labels.play}
                    disabled={SONG_URL === null}
                    onClick={this.togglePlay}
                >
                    {playing ? PAUSE_ICON : PLAY_ICON}
                </button>
                {this.renderBody(labels, current, duration)}
            </section>
        );
    }
}
