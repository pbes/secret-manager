/** Locale-aware date and time, e.g. "18 Dec 2026, 17:16". */
export function formatDateTime(value: string | null | undefined, locale: string): string {
    if (!value) return '—';
    return new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
}

export function formatDate(value: string | null | undefined, locale: string): string {
    if (!value) return '—';
    return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(value));
}
