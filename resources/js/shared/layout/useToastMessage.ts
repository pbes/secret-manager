import { useEffect, useState } from 'react';

import { useFlash, useSharedProps } from '../usePageProps';

const VISIBLE_MS = 5000;

/** The `toast` flash or session `status`, hidden after five seconds or when dismissed. */
export function useToastMessage(): { message: string | null; dismiss: () => void } {
    const toast = useFlash<string>('toast');
    const { status } = useSharedProps();
    const message = typeof toast === 'string' ? toast : status;
    const [hidden, setHidden] = useState<string | null>(null);
    useEffect(() => {
        const timer = window.setTimeout(() => setHidden(message), VISIBLE_MS);
        return () => window.clearTimeout(timer);
    }, [message]);
    return { message: message && message !== hidden ? message : null, dismiss: () => setHidden(message) };
}
