/** @rstest-environment jsdom */
import {afterEach, describe, expect, it, rs} from '@rstest/core';
import {boot} from '../helpers/entryHelpers';
import {resetDocument} from '../helpers/mountPage';

rs.mock('@/styles/index.css', () => ({}));
rs.mock('@fontsource-variable/inter', () => ({}));
rs.mock('@fontsource-variable/frank-ruhl-libre', () => ({}));

afterEach(() => {
    document.body.innerHTML = '';
});

describe('browser entry on a page that was not prerendered, as in the dev server', () => {
    it('renders it from scratch in the language of the address', async () => {
        resetDocument('/he/');
        document.body.innerHTML = '<div id="root"></div>';
        await boot();
        expect(document.documentElement.lang).toBe('he');
        expect(document.documentElement.dir).toBe('rtl');
        expect(document.querySelectorAll('.fact-card, .fact-card-strong')).toHaveLength(32);
    });
});
