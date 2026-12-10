import {describe, expect, it} from '@rstest/core';
import {PIYUT_HEBREW} from '@/content/piyut/PIYUT_HEBREW';
import {PIYUT_TITLE_HEBREW} from '@/content/piyut/PIYUT_TITLE_HEBREW';
import {gematria} from '../helpers/gematria';

/**
 * The gematria of a range of lines, counted from line 1.
 *
 * @param from - first line
 * @param to - last line
 */
function lines(from: number, to: number): number {
    return gematria(PIYUT_HEBREW.slice(from - 1, to).join(' '));
}

/**
 * The numbers the page states as facts, recomputed from the text. If the text of the piyut changes,
 * these fail first, so a finding on the page cannot quietly stop being true.
 */
describe('numbers behind the findings', () => {
    it('gematria helper uses the standard values, finals as regular', () => {
        expect(gematria('אבג')).toBe(6);
        expect(gematria('מם')).toBe(80);
        expect(gematria('עֵקֶב')).toBe(172);
        expect(gematria('')).toBe(0);
    });

    it('the whole piyut is 31348 = 68 · 461 = 42² + 172² = 118² + 132²', () => {
        const total = lines(1, 22);
        expect(total).toBe(31348);
        expect(total).toBe(68 * 461);
        expect(total).toBe(42 ** 2 + 172 ** 2);
        expect(total).toBe(118 ** 2 + 132 ** 2);
        expect(total).toBe(4 * 7837);
    });

    it('the second part (lines 11–22) is 16590 and has 32 divisors', () => {
        const second = lines(11, 22);
        expect(second).toBe(16590);
        const divisors = Array.from({length: second}, (_, i) => i + 1).filter((n) => second % n === 0);
        expect(divisors).toHaveLength(32);
        expect([395, 474, 21].every((n) => second % n === 0)).toBe(true);
    });

    it('line 10 is 446, the last line is 630, the title is 242', () => {
        expect(lines(10, 10)).toBe(446);
        expect(lines(22, 22)).toBe(630);
        expect(gematria(PIYUT_TITLE_HEBREW)).toBe(242);
    });

    it('the second word of the title is 66, and its extended form is 86', () => {
        expect(gematria('אֲהַלֵּל')).toBe(66);
        expect(gematria('אֲהַלְלֶךָּ')).toBe(86);
    });

    it('the key words of the findings have the stated values', () => {
        expect(gematria('תְּהַלֵּל')).toBe(465);
        expect(gematria('חיים')).toBe(68);
        expect(gematria('אמתך')).toBe(461);
        expect(gematria('מֵאִתְּךָ')).toBe(461);
        expect(gematria('אֵיתָן')).toBe(461);
        expect(gematria('לִבִּי')).toBe(42);
        expect(gematria('הַסְּלִיחָה')).toBe(118);
        expect(gematria('לְדוֹדִי')).toBe(54);
        expect(gematria('מַמְתַקִּים')).toBe(630);
        expect(gematria('וּמֶלֶךְ עוֹלָם')).toBe(242);
        expect(gematria('זְכַרְיָה')).toBe(242);
        expect(gematria('הָאֱמֶת')).toBe(446);
        expect(gematria('דֶּרֶךְ')).toBe(224);
    });
});
