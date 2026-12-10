import type {IEcho} from '@/content/echoes/IEcho';
import type {TLocale} from '@/i18n/locale/TLocale';
import {splitByParts} from '@/model/echoes/splitByParts';

/**
 * Returns the echoes after checking that every piyut fragment still stands in its line, and that its
 * translation still stands in the translation of that line; an edited text fails the build instead of
 * quoting words the piyut no longer has or bolding the wrong words.
 *
 * @param echoes - echoes to check
 * @param lines - the piyut, line by line
 * @param translations - the line translations per page language; null where there are none
 */
export function checkEchoes(
    echoes: readonly IEcho[],
    lines: readonly string[],
    translations: Readonly<Record<TLocale, readonly string[] | null>>,
): readonly IEcho[] {
    for (const echo of echoes) {
        if (splitByParts(lines[echo.line - 1] ?? '', echo.piyut) === null) {
            throw new Error(`echo of line ${echo.line}: «${echo.piyut.join(' … ')}» is not in the piyut text`);
        }
        for (const locale of Object.keys(translations) as TLocale[]) {
            const gloss = echo.gloss[locale];
            const translation = translations[locale]?.[echo.line - 1];
            if (gloss !== null && translation !== undefined && splitByParts(translation, gloss.piyut) === null) {
                const parts = gloss.piyut.join(' … ');
                throw new Error(`echo of line ${echo.line} (${locale}): «${parts}» is not in «${translation}»`);
            }
        }
    }
    return echoes;
}
