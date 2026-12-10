import {existsSync, readFileSync} from 'node:fs';
import {describe, expect, it} from '@rstest/core';
import {LEGAL} from '@/content/legal/LEGAL';

/**
 * A file of the repository as text.
 *
 * @param path - path from the root
 */
function read(path: string): string {
    return readFileSync(path, 'utf8');
}

describe('licences', () => {
    it('license the code under GPL-3.0-or-later', () => {
        expect(read('LICENSE').trimStart().startsWith('GNU GENERAL PUBLIC LICENSE')).toBe(true);
        expect(JSON.parse(read('package.json')).license).toBe('GPL-3.0-or-later');
    });

    it('license the text of the piyut under CC BY 4.0 with a link to the site, in English and Russian', () => {
        const terms = read('LICENSE-CONTENT.md');
        expect(terms).toContain('CC BY 4.0');
        expect(terms).toContain(LEGAL.textLicense.url);
        expect(terms.split(LEGAL.site).length).toBeGreaterThan(4);
        expect(terms).toContain('# Лицензии на содержимое');
    });

    it('keep the recording and the pictures reserved', () => {
        const terms = read('LICENSE-CONTENT.md');
        expect(terms).toContain('public/audio/');
        expect(terms).toContain('public/images/');
        expect(terms).toContain('all rights reserved');
    });

    it('name only files that exist', () => {
        const terms = read('LICENSE-CONTENT.md');
        const files = [...terms.matchAll(/`(src\/[^`]+\.ts)`/g)].map((match) => match[1] ?? '');
        expect(files.length).toBeGreaterThan(3);
        for (const file of files) {
            expect(existsSync(file)).toBe(true);
        }
    });

    it('are told in every README, with the link to the site', () => {
        for (const readme of ['README.md', 'README.ru.md', 'README.he.md']) {
            const text = read(readme);
            expect(text).toContain('CC BY 4.0');
            expect(text).toContain('GPL-3.0-or-later');
            expect(text).toContain(LEGAL.site);
        }
    });

    it('point the footer at the published terms of this repository', () => {
        expect(LEGAL.terms.endsWith('/LICENSE-CONTENT.md')).toBe(true);
        expect(LEGAL.codeLicense.url.endsWith('/LICENSE')).toBe(true);
        expect(LEGAL.site.startsWith('https://')).toBe(true);
    });
});
