import { useCallback, useState } from 'react';

import { copyFromPromise, SECRET_TTL_SECONDS, scheduleClipboardClear } from '@/shared/clipboard';
import { postJson } from '@/shared/http';
import { useCountdown } from '@/shared/useCountdown';

const noop = (): void => undefined;

/** Copies without showing the value (logged server-side) and clears the clipboard after 30 seconds. */
export type Copying = ReturnType<typeof useCopy>;

export function useCopy(url: string) {
    const [failed, setFailed] = useState(false);
    const { secondsLeft, start } = useCountdown(noop);
    const copy = useCallback(async () => {
        const value = postJson<{ value: string }>(url).then((response) => response.value);
        try {
            await copyFromPromise(value);
            scheduleClipboardClear(value);
            setFailed(false);
            start(SECRET_TTL_SECONDS);
        } catch {
            setFailed(true);
        }
    }, [url, start]);
    return { copied: secondsLeft > 0, secondsLeft, failed, copy };
}
