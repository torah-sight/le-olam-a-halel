/**
 * How far audio is downloaded without a gap from the playback position, seconds.
 *
 * @param audio - the audio element
 */
export function bufferedEnd(audio: HTMLAudioElement): number {
    const ranges = audio.buffered;
    const position = audio.currentTime;
    for (let i = 0; i < ranges.length; i++) {
        if (ranges.start(i) <= position + 0.25 && ranges.end(i) >= position) {
            return ranges.end(i);
        }
    }
    return ranges.length > 0 ? ranges.end(ranges.length - 1) : 0;
}
