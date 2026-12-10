import {describe, expect, it} from '@rstest/core';
import {bufferedEnd} from '@/components/piyut/player/bufferedEnd';
import {formatTime} from '@/components/piyut/player/formatTime';
import {positionToVolume} from '@/components/piyut/player/positionToVolume';

/**
 * An audio element with the given buffered ranges.
 *
 * @param currentTime - playback position
 * @param ranges - buffered `[start, end]` pairs
 */
function audio(currentTime: number, ranges: [number, number][]): HTMLAudioElement {
    const buffered = {
        length: ranges.length,
        start: (i: number) => ranges[i]?.[0] ?? 0,
        end: (i: number) => ranges[i]?.[1] ?? 0,
    };
    return {currentTime, buffered} as unknown as HTMLAudioElement;
}

describe('formatTime', () => {
    it('writes minutes and two-digit seconds', () => {
        expect(formatTime(0)).toBe('0:00');
        expect(formatTime(9)).toBe('0:09');
        expect(formatTime(59.9)).toBe('0:59');
        expect(formatTime(61)).toBe('1:01');
        expect(formatTime(188)).toBe('3:08');
        expect(formatTime(3600)).toBe('60:00');
    });

    it('reads anything that is not a time as 0:00', () => {
        expect(formatTime(Number.NaN)).toBe('0:00');
        expect(formatTime(Number.POSITIVE_INFINITY)).toBe('0:00');
        expect(formatTime(-5)).toBe('0:00');
    });
});

describe('positionToVolume', () => {
    it('is silent at the bottom and full at the top', () => {
        expect(positionToVolume(0)).toBe(0);
        expect(positionToVolume(-1)).toBe(0);
        expect(positionToVolume(1)).toBe(1);
        expect(positionToVolume(2)).toBe(1);
    });

    it('is on a decibel scale: 40% of the travel is below 10% of the volume', () => {
        expect(positionToVolume(0.4)).toBeLessThan(0.1);
        expect(positionToVolume(0.4)).toBeCloseTo(0.0631, 3);
        expect(positionToVolume(0.5)).toBeCloseTo(0.1, 5);
        expect(positionToVolume(0.8)).toBeCloseTo(0.398, 2);
    });

    it('rises with the slider', () => {
        const steps = Array.from({length: 101}, (_, i) => positionToVolume(i / 100));
        steps.slice(1).forEach((volume, index) => expect(volume).toBeGreaterThan(steps[index] ?? 0));
    });
});

describe('bufferedEnd', () => {
    it('is the end of the range the position is in', () => {
        expect(bufferedEnd(audio(10, [[0, 45], [183, 188]]))).toBe(45);
        expect(bufferedEnd(audio(185, [[0, 45], [183, 188]]))).toBe(188);
    });

    it('counts a range that starts just ahead of the position', () => {
        expect(bufferedEnd(audio(10, [[10.2, 30]]))).toBe(30);
    });

    it('falls back to the last range when the position is in none', () => {
        expect(bufferedEnd(audio(100, [[0, 45], [183, 188]]))).toBe(188);
    });

    it('is 0 with nothing buffered', () => {
        expect(bufferedEnd(audio(0, []))).toBe(0);
    });
});
