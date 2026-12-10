import {Carburetor} from '@react-carburetor/core';
import type {IPlayerState} from '@/stores/player/IPlayerState';

/**
 * Records whether the song plays.
 *
 * @param draft - store draft
 * @param playing - playing or not
 */
function assignPlaying(draft: IPlayerState, playing: boolean): void {
    draft.playing = playing;
}

/**
 * Records the position.
 *
 * @param draft - store draft
 * @param current - position, seconds
 */
function assignCurrent(draft: IPlayerState, current: number): void {
    draft.current = current;
}

/**
 * Records the length.
 *
 * @param draft - store draft
 * @param duration - length, seconds
 */
function assignDuration(draft: IPlayerState, duration: number): void {
    draft.duration = duration;
}

/** Mirrors the `<audio>` element so the player UI renders from store data. */
export class PlayerCarburetor extends Carburetor<IPlayerState> {
    /**
     * Records whether the song plays.
     *
     * @param playing - playing or not
     */
    public setPlaying(playing: boolean): void {
        this.update(assignPlaying, playing);
    }

    /**
     * Records the position.
     *
     * @param current - position, seconds
     */
    public setCurrent(current: number): void {
        this.update(assignCurrent, current);
    }

    /**
     * Records the length.
     *
     * @param duration - length, seconds
     */
    public setDuration(duration: number): void {
        this.update(assignDuration, duration);
    }
}
