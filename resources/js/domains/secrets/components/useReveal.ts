import { useCallback, useState } from 'react';

import { useEscape } from '@/shared/useEscape';

import { SECRET_TTL_SECONDS } from '@/shared/clipboard';
import { postJson } from '@/shared/http';
import { useCountdown } from '@/shared/useCountdown';

/** Fetches a value for display (logged server-side) and hides it again after 30 seconds. */
export type Revealing = ReturnType<typeof useReveal>;

export function useReveal(url: string) {
    const [value, setValue] = useState<string | null>(null);
    const [failed, setFailed] = useState(false);
    const hide = useCallback(() => setValue(null), []);
    const { secondsLeft, start } = useCountdown(hide);
    useEscape(value !== null, hide);
    const reveal = useCallback(async () => {
        try {
            const response = await postJson<{ value: string }>(url);
            setFailed(false);
            setValue(response.value);
            start(SECRET_TTL_SECONDS);
        } catch {
            setFailed(true);
        }
    }, [url, start]);
    return { value, secondsLeft, failed, reveal, hide };
}
