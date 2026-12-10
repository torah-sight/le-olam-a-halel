/** @rstest-environment jsdom */
import {describe, expect, it, rs} from '@rstest/core';
import {boot} from '../helpers/entryHelpers';
import {resetDocument} from '../helpers/mountPage';

rs.mock('@/styles/index.css', () => ({}));
rs.mock('@fontsource-variable/inter', () => ({}));
rs.mock('@fontsource-variable/frank-ruhl-libre', () => ({}));

describe('browser entry on a page without #root', () => {
    it('stops with a clear message', async () => {
        resetDocument('/en/');
        await expect(boot()).rejects.toThrow('#root is missing from the page');
    });
});
