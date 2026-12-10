/** Quietest audible level below full volume, decibels; the slider spans this range. */
const RANGE_DB = 40;

/**
 * Turns the slider position into an `<audio>` volume on a decibel scale, which is how loudness is
 * heard: equal steps of the slider give equal steps of loudness. Full travel is 0 dB (volume 1),
 * the bottom is silence, 40% of the travel gives about 6% of the volume.
 *
 * @param position - slider position, 0 (left) to 1 (right)
 */
export function positionToVolume(position: number): number {
    if (position <= 0) {
        return 0;
    }
    return Math.min(1, 10 ** (((position - 1) * RANGE_DB) / 20));
}
