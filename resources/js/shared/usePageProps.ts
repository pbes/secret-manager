import { usePage } from '@inertiajs/react';

import type { SharedProps } from './types';

/** The current page's shared props (app name, signed-in user, locales). */
export function useSharedProps(): SharedProps {
    return usePage().props as unknown as SharedProps;
}

/** A one-time flash value set with `inertia::flash` on the server. */
export function useFlash<T>(key: string): T | undefined {
    const flash = usePage().flash as Record<string, unknown> | undefined;
    return flash?.[key] as T | undefined;
}
