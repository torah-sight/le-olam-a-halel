/** @rstest-environment jsdom */
import {afterEach, describe, expect, it, rs} from '@rstest/core';
import {renderPages} from '@/entry/server';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {boot} from '../helpers/entryHelpers';
import {resetDocument} from '../helpers/mountPage';

rs.mock('@/styles/index.css', () => ({}));
rs.mock('@fontsource-variable/inter', () => ({}));
rs.mock('@fontsource-variable/frank-ruhl-libre', () => ({}));

afterEach(() => {
    document.body.innerHTML = '';
});

describe('browser entry on a prerendered page', () => {
    it('hydrates the page and sets the language of the document', async () => {
        resetDocument('/ru/');
        const prerendered = renderPages().find((page) => page.locale === 'ru');
        document.body.innerHTML = `<div id="root">${prerendered?.html ?? ''}</div>`;
        await boot();
        expect(document.documentElement.lang).toBe('ru');
        expect(document.documentElement.dir).toBe('ltr');
        expect(document.title).toBe(DICTIONARIES.ru.meta.title);
        expect(document.querySelectorAll('.piyut-line')).toHaveLength(22);
    });
});
