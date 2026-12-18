import { useEffect } from 'react';

/** Runs `action` on Ctrl/⌘ + `key`. */
export function useHotkey(key: string, action: () => void): void {
    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === key) {
                event.preventDefault();
                action();
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [key, action]);
}
