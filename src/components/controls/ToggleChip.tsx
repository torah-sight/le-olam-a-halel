import {AntiHookComponent} from '@react-carburetor/core';

/** Props of {@link ToggleChip}. */
export interface IToggleChipProps {
    /** Visible label. */
    readonly label: string;
    /** Whether the option is on. */
    readonly pressed: boolean;
    /** Flips the option; pass a stable (bound) function. */
    readonly onToggle: () => void;
}

/** An on/off chip button, announced as a toggle by `aria-pressed`. */
export class ToggleChip extends AntiHookComponent<IToggleChipProps> {
    /** Renders the chip. */
    public override render() {
        const {label, pressed, onToggle} = this.props;
        return (
            <button type="button" className="toggle-chip" aria-pressed={pressed} onClick={onToggle}>
                {label}
            </button>
        );
    }
}
