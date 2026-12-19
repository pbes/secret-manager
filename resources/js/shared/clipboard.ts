import { MS_PER_SECOND } from './time';

export const SECRET_TTL_SECONDS = 30;

/**
 * Copies a value that is still being fetched. ClipboardItem keeps the user's click as the
 * activation (Safari requires that); other browsers fall back to writeText after the fetch.
 */
export async function copyFromPromise(value: Promise<string>): Promise<void> {
    if (typeof ClipboardItem !== 'undefined' && navigator.clipboard.write) {
        const blob = value.then((text) => new Blob([text], { type: 'text/plain' }));
        await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
        return;
    }
    await navigator.clipboard.writeText(await value);
}

/** Clears the clipboard later, unless the user has copied something else meanwhile. */
export function scheduleClipboardClear(value: Promise<string>, seconds = SECRET_TTL_SECONDS): number {
    return window.setTimeout(() => void clearIfUnchanged(value), seconds * MS_PER_SECOND);
}

async function clearIfUnchanged(value: Promise<string>): Promise<void> {
    const copied = await value;
    try {
        if ((await navigator.clipboard.readText()) !== copied) {
            return;
        }
    } catch {
        // Reading needs a permission; without it, clearing is the safe default.
    }
    await navigator.clipboard.writeText('');
}
