import type { Secret } from '@/domains/secrets';

/** Case-insensitive match on what a row shows: name, public value and description. */
export function matchesFilter(secret: Secret, filter: string): boolean {
    const term = filter.trim().toLowerCase();
    if (!term) return true;
    return [secret.name, secret.public_value, secret.description].some((text) => text?.toLowerCase().includes(term));
}
