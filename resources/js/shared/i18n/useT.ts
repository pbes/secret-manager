import { useCallback, useSyncExternalStore } from 'react';

import { currentLocale, subscribeToLocale } from './localeStore';
import { DEFAULT_LOCALE, translate } from './translations';

export type Translate = (key: string, replacements?: Record<string, string | number>) => string;

export function useLocale(): string {
    return useSyncExternalStore(subscribeToLocale, currentLocale, () => DEFAULT_LOCALE);
}

/** The translator for the visitor's chosen language. */
export function useT(): Translate {
    const locale = useLocale();
    return useCallback((key, replacements) => translate(locale, key, replacements), [locale]);
}
