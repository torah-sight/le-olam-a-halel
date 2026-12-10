import type {IEcho} from '@/content/echoes/IEcho';

/**
 * Returns the echoes after checking that every piyut fragment still stands in its line;
 * an edited text fails the build instead of quoting words the piyut no longer has.
 *
 * @param echoes - echoes to check
 * @param lines - the piyut, line by line
 */
export function checkEchoes(echoes: readonly IEcho[], lines: readonly string[]): readonly IEcho[] {
    for (const echo of echoes) {
        const line = (lines[echo.line - 1] ?? '').normalize('NFC');
        if (!line.includes(echo.piyut.normalize('NFC'))) {
            throw new Error(`echo of line ${echo.line}: «${echo.piyut}» is not in the piyut text`);
        }
    }
    return echoes;
}
