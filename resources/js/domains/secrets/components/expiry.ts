export type ExpiryState = 'expired' | 'expiring' | 'scheduled';

export interface Expiry {
    state: ExpiryState;
    /** Whole days until the expiry date; zero or less once expired. */
    days: number;
}

const DAY_MS = 86_400_000;

/** Today in the visitor's calendar, as "YYYY-MM-DD". */
export function localToday(now = new Date()): string {
    const shifted = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
    return shifted.toISOString().slice(0, 10);
}

/** Mirrors the server: expired from the expiry date on, expiring within the notice window. */
export function expiryOf(expiresOn: string | null, today: string, noticeDays: number): Expiry | null {
    if (!expiresOn) return null;
    const days = Math.round((Date.parse(expiresOn) - Date.parse(today)) / DAY_MS);
    if (days <= 0) return { state: 'expired', days };
    return { state: days <= noticeDays ? 'expiring' : 'scheduled', days };
}
