import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {PiyutLine} from '@/components/piyut/text/PiyutLine';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {PIYUT_MODEL} from '@/model/piyut/PIYUT_MODEL';
import {SHMOT_LINE_COUNT} from '@/model/piyut/SHMOT_LINE_COUNT';
import type {TPiyutPart} from '@/model/piyut/TPiyutPart';
import {localeToken} from '@/stores/locale/localeToken';

/** Line indices of each part. */
const PART_LINES: Readonly<Record<TPiyutPart, readonly number[]>> = {
    shmot: PIYUT_MODEL.lines.map(lineIndex).slice(0, SHMOT_LINE_COUNT),
    dvarim: PIYUT_MODEL.lines.map(lineIndex).slice(SHMOT_LINE_COUNT),
};

/**
 * The index of a line.
 *
 * @param _words - words of the line
 * @param index - line index
 */
function lineIndex(_words: readonly number[], index: number): number {
    return index;
}

/**
 * Renders one line.
 *
 * @param line - line index
 */
function renderLine(line: number): JSX.Element {
    return <PiyutLine key={line} line={line} />;
}

/** Props of {@link PiyutPart}. */
export interface IPiyutPartProps {
    /** Which part. */
    readonly part: TPiyutPart;
}

/** One part of the piyut with the verse it is built on. */
export class PiyutPart extends ScopedAntiHookComponent<IPiyutPartProps> {
    /** Renders the part. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {part} = this.props;
        const labels = DICTIONARIES[locale].text;
        return (
            <div className="piyut-part">
                <h3 className="part-title" data-part={part}>
                    {part === 'shmot' ? labels.partShmot : labels.partDvarim}
                </h3>
                <ol className="piyut-lines">{PART_LINES[part].map(renderLine)}</ol>
            </div>
        );
    }
}
