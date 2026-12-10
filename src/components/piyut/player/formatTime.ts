/**
 * Formats seconds as m:ss; anything not finite reads as 0:00.
 *
 * @param seconds - time in seconds
 */
export function formatTime(seconds: number): string {
    const whole = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
    const minutes = Math.floor(whole / 60);
    const rest = whole % 60;
    return `${minutes}:${rest < 10 ? '0' : ''}${rest}`;
}
