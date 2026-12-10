import {Carburetor} from '@react-carburetor/core';
import type {IPlayerState} from '@/stores/player/IPlayerState';

/** Fields of the player state that hold a number. */
type TPlayerNumber = 'current' | 'duration' | 'buffered' | 'volume';

/** Fields of the player state that hold a flag. */
type TPlayerFlag = 'playing' | 'loading' | 'downloading';

/**
 * Records a number.
 *
 * @param draft - store draft
 * @param key - field to set
 * @param value - new value
 */
function assignNumber(draft: IPlayerState, key: TPlayerNumber, value: number): void {
    draft[key] = Number.isFinite(value) ? value : 0;
}

/**
 * Records a flag.
 *
 * @param draft - store draft
 * @param key - field to set
 * @param value - new value
 */
function assignFlag(draft: IPlayerState, key: TPlayerFlag, value: boolean): void {
    draft[key] = value;
}

/**
 * Records the downloaded share of the file, or forgets it.
 *
 * @param draft - store draft
 * @param share - share 0–1, or null when unknown
 */
function assignFileShare(draft: IPlayerState, share: number | null): void {
    draft.fileKnown = share !== null;
    draft.fileShare = share !== null && Number.isFinite(share) ? Math.min(1, Math.max(0, share)) : 0;
}

/** Mirrors the `<audio>` element so the player UI renders from store data. */
export class PlayerCarburetor extends Carburetor<IPlayerState> {
    /**
     * Records whether the song plays.
     *
     * @param playing - playing or not
     */
    public setPlaying(playing: boolean): void {
        this.update(assignFlag, 'playing', playing);
    }

    /**
     * Records whether the file is loading before playback.
     *
     * @param loading - loading or not
     */
    public setLoading(loading: boolean): void {
        this.update(assignFlag, 'loading', loading);
    }

    /**
     * Records whether the first download of the file is still going on.
     *
     * @param downloading - going on or not
     */
    public setDownloading(downloading: boolean): void {
        this.update(assignFlag, 'downloading', downloading);
    }

    /**
     * Records the position.
     *
     * @param current - position, seconds
     */
    public setCurrent(current: number): void {
        this.update(assignNumber, 'current', current);
    }

    /**
     * Records the length.
     *
     * @param duration - length, seconds
     */
    public setDuration(duration: number): void {
        this.update(assignNumber, 'duration', duration);
    }

    /**
     * Records how much of the file has downloaded.
     *
     * @param buffered - downloaded audio, seconds
     */
    public setBuffered(buffered: number): void {
        this.update(assignNumber, 'buffered', buffered);
    }

    /**
     * Records the volume slider position.
     *
     * @param volume - position, 0–1
     */
    public setVolume(volume: number): void {
        this.update(assignNumber, 'volume', volume);
    }

    /**
     * Records the downloaded share of the file reported by the service worker; null forgets it.
     *
     * @param share - share 0–1, or null
     */
    public setFileShare(share: number | null): void {
        this.update(assignFileShare, share);
    }
}
