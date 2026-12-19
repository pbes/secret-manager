import { router } from '@inertiajs/react';
import { useEffect } from 'react';

import type { AuthUser } from '../types';
import { readLocaleChoice, storeLocaleChoice } from './localeStore';
import { resolveLocaleSync } from './resolveLocaleSync';
import { routes } from '../routes';

/** Sends the browser's choice to the profile. */
export function saveLocaleToProfile(locale: string, chosenAt: string): void {
    router.put(
        routes.profileLanguage,
        { language: locale, chosen_at: chosenAt },
        { preserveScroll: true, preserveState: true },
    );
}

/** After sign-in, the newer of the browser's and the profile's language choice wins; the other side is updated. */
export function useLocaleSync(user: AuthUser | null): void {
    useEffect(() => {
        if (!user) return;
        const sync = resolveLocaleSync(readLocaleChoice(), user);
        if (sync.kind === 'push') saveLocaleToProfile(sync.locale, sync.chosenAt);
        if (sync.kind === 'pull') storeLocaleChoice(sync.locale, sync.chosenAt);
    }, [user]);
}
