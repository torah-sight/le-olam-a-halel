/**
 * The song recording inside `public/`, e.g. `audio/le-olam-ahalel.mp3`; `null` until it is added.
 * The player shows "coming soon" while this is `null`. Browsers keep a played recording in their cache,
 * so a new recording needs a new file name.
 */
export const SONG_FILE: string | null = 'audio/le-olam-ahalel.mp3';
