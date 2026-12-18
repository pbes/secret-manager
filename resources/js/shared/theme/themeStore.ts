import { useSyncExternalStore } from 'react';

export type ThemeChoice = 'light' | 'dark' | 'system';

const KEY = 'theme';
const listeners = new Set<() => void>();

function prefersDark(): boolean {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function readTheme(): ThemeChoice {
    const stored = typeof localStorage === 'undefined' ? null : localStorage.getItem(KEY);
    return stored === 'light' || stored === 'dark' ? stored : 'system';
}

export function applyTheme(choice: ThemeChoice): void {
    localStorage.setItem(KEY, choice);
    document.documentElement.classList.toggle('dark', choice === 'dark' || (choice === 'system' && prefersDark()));
    listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export function useTheme(): ThemeChoice {
    return useSyncExternalStore(subscribe, readTheme, () => 'system');
}
