import { MS_PER_DAY, MS_PER_MINUTE } from '@/shared/time';

export type ExpiryState = 'expired' | 'expiring' | 'scheduled';

export interface Expiry {
    state: ExpiryState;
    /** Whole days until the expiry date; zero or less once expired. */
    days: number;
}

/** Length of the "YYYY-MM-DD" prefix of an ISO timestamp. */
const ISO_DATE_LENGTH = 10;

/** Today in the visitor's calendar, as "YYYY-MM-DD". */
export function localToday(now = new Date()): string {
    const shifted = new Date(now.getTime() - now.getTimezoneOffset() * MS_PER_MINUTE);
    return shifted.toISOString().slice(0, ISO_DATE_LENGTH);
}

/** Mirrors the server: expired from the expiry date on, expiring within the notice window. */
export function expiryOf(expiresOn: string | null, today: string, noticeDays: number): Expiry | null {
    if (!expiresOn) return null;
    const days = Math.round((Date.parse(expiresOn) - Date.parse(today)) / MS_PER_DAY);
    if (days <= 0) return { state: 'expired', days };
    return { state: days <= noticeDays ? 'expiring' : 'scheduled', days };
}
