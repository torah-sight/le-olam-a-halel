import {CarburetorProvider} from '@react-carburetor/core';
import type {ReactElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from '@rstest/core';
import {createPageScope} from '@/app/createPageScope';
import {VerseCard} from '@/components/piyut/commandment/VerseCard';
import {PiyutWord} from '@/components/piyut/text/PiyutWord';
import {TriangleLetter} from '@/components/piyut/triangle/TriangleLetter';
import {WordDetails} from '@/components/piyut/triangle/WordDetails';
import {piyutViewToken} from '@/stores/view/piyutViewToken';

/**
 * Renders one component inside a page scope to a string.
 *
 * @param element - the component
 * @param prepare - what to do with the stores first
 */
function render(element: ReactElement, prepare?: (scope: ReturnType<typeof createPageScope>) => void): string {
    const scope = createPageScope('en');
    prepare?.(scope);
    try {
        return renderToStaticMarkup(<CarburetorProvider scope={scope}>{element}</CarburetorProvider>);
    } finally {
        scope.dispose();
    }
}

describe('components given an index outside the data', () => {
    it('draw nothing for a word, a letter or a verse that does not exist', () => {
        expect(render(<PiyutWord index={999} />)).toBe('');
        expect(render(<TriangleLetter index={9999} />)).toBe('');
        expect(render(<VerseCard verse={5} />)).toBe('');
    });

    it('show the hint instead of details for a picked word that does not exist', () => {
        const html = render(<WordDetails />, (scope) => scope.get(piyutViewToken).selectWord(500));
        expect(html).toContain('details-hint');
        expect(html).not.toContain('word-details');
    });
});
