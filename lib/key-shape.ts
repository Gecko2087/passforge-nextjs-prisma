const DEPTHS = 6;
const MAX_TEETH = 24;

/**
 * Turns a text into the depths of a key's teeth. Same text, same teeth.
 * One tooth per character up to 24; longer texts fold over the same 24 teeth.
 * This is a drawing, not a hash: showing it gives away part of the text.
 */
export function teethFor(text: string): number[] {
    const teeth = Array.from({ length: Math.min(text.length, MAX_TEETH) }, () => 0);
    for (let index = 0; index < text.length; index++) {
        const tooth = index % MAX_TEETH;
        teeth[tooth] = (teeth[tooth] * 31 + text.charCodeAt(index) * 7 + (text.charCodeAt(index) >> 3)) % 9973;
    }
    return teeth.map(value => value % DEPTHS + 1);
}
