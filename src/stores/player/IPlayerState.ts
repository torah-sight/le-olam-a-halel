/** Playback state of the song. */
export interface IPlayerState {
    /** Whether the song is playing now. */
    playing: boolean;
    /** Position, seconds. */
    current: number;
    /** Length, seconds; 0 until the file's metadata has loaded. */
    duration: number;
}
