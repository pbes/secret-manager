import { useEffect } from 'react';

/** While `active`, pressing Escape runs `action` (e.g. hiding a revealed secret). */
export function useEscape(active: boolean, action: () => void): void {
    useEffect(() => {
        if (!active) return undefined;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') action();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [active, action]);
}
