import { DEFAULT_LOCALE, hasLocale } from './translations';

const LOCALE_KEY = 'locale';
const CHANGED_AT_KEY = 'locale_changed_at';
const listeners = new Set<() => void>();

export interface LocaleChoice {
    locale: string;
    changedAt: string | null;
}

export function readLocaleChoice(): LocaleChoice {
    if (typeof localStorage === 'undefined') {
        return { locale: DEFAULT_LOCALE, changedAt: null };
    }
    const stored = localStorage.getItem(LOCALE_KEY);
    const locale = stored && hasLocale(stored) ? stored : DEFAULT_LOCALE;
    return { locale, changedAt: localStorage.getItem(CHANGED_AT_KEY) };
}

/** Stores the choice in the browser; `changedAt` defaults to now (a fresh manual choice). */
export function storeLocaleChoice(locale: string, changedAt = new Date().toISOString()): void {
    localStorage.setItem(LOCALE_KEY, locale);
    localStorage.setItem(CHANGED_AT_KEY, changedAt);
    document.documentElement.lang = locale;
    listeners.forEach((listener) => listener());
}

export function subscribeToLocale(listener: () => void): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export function currentLocale(): string {
    return readLocaleChoice().locale;
}
