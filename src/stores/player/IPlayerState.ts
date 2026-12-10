/** Playback state of the song. */
export interface IPlayerState {
    /** Whether the song is playing now. */
    playing: boolean;
    /** Whether the file is loading before playback starts. */
    loading: boolean;
    /** Position, seconds. */
    current: number;
    /** Length, seconds; 0 until the file's metadata has loaded. */
    duration: number;
    /** How far the file has downloaded, seconds of audio. */
    buffered: number;
    /** Whether the first download of the file is still going on; the download bar shows only then. */
    downloading: boolean;
    /** Volume slider position, 0–1; the audio volume follows it on a decibel scale. */
    volume: number;
    /** Downloaded share of the file, 0–1, as reported by the service worker. */
    fileShare: number;
    /** Whether {@link IPlayerState.fileShare} is known; without a service worker it is not. */
    fileKnown: boolean;
}
