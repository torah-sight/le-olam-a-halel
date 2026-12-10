/** @rstest-environment jsdom */
import {afterEach, describe, expect, it, rs} from '@rstest/core';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import type {IMountedPage} from '../helpers/mountPage';
import {mountPage, resetDocument} from '../helpers/mountPage';

rs.mock('@/content/song/SONG_FILE', () => ({SONG_FILE: null}));

let page: IMountedPage;

afterEach(async () => {
    await page.unmount();
});

describe('before the recording exists', () => {
    it('says it is coming soon, has no audio element, no download and a button that cannot be pressed', async () => {
        resetDocument('/en/');
        page = await mountPage('en');
        const button = page.container.querySelector<HTMLButtonElement>('.play-button');
        expect(button?.disabled).toBe(true);
        expect(page.container.querySelector('audio')).toBeNull();
        expect(page.container.querySelector('.player-download')).toBeNull();
        expect(page.container.querySelector('.player-time')?.textContent).toBe(DICTIONARIES.en.player.soon);
        await page.act(() => button?.click());
        expect(page.container.querySelector('.player-spinner')).toBeNull();
        if (button !== null && button !== undefined) {
            button.disabled = false;
        }
        await page.act(() => button?.click());
        expect(page.container.querySelector('.player-spinner')).toBeNull();
        expect(button?.getAttribute('aria-label')).toBe(DICTIONARIES.en.player.play);
    });
});
