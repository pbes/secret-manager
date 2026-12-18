import type { FormDataConvertible } from '@inertiajs/core';

/** Drops empty filters so the URL (and the CSV export link built from it) stays short. */
export function withoutBlanks(data: Record<string, FormDataConvertible>): Record<string, FormDataConvertible> {
    return Object.fromEntries(Object.entries(data).filter(([, value]) => value !== ''));
}
