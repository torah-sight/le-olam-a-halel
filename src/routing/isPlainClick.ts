/** The parts of a click event that tell a plain click from "open in a new tab" and the like. */
export interface IClickLike {
    /** Whether something already handled the click. */
    readonly defaultPrevented: boolean;
    /** Mouse button; 0 is the primary one. */
    readonly button: number;
    /** Meta key held. */
    readonly metaKey: boolean;
    /** Ctrl key held. */
    readonly ctrlKey: boolean;
    /** Shift key held. */
    readonly shiftKey: boolean;
    /** Alt key held. */
    readonly altKey: boolean;
}

/**
 * Whether a click is a plain primary-button click, which the page may handle itself; modified and
 * non-primary clicks are left to the browser.
 *
 * @param event - the click
 */
export function isPlainClick(event: IClickLike): boolean {
    const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    return !event.defaultPrevented && event.button === 0 && !modified;
}
