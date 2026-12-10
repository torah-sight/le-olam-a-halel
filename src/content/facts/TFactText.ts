/**
 * The text of a fact: a single paragraph, or blocks in order — a string is a paragraph, an array of
 * strings is a short list of lines.
 */
export type TFactText = string | readonly (string | readonly string[])[];
