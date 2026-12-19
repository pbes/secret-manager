/** Statuses the frontend tells apart; `PageExpired` is Laravel's CSRF/session-expiry status. */
export const HttpStatus = {
    Forbidden: 403,
    NotFound: 404,
    PageExpired: 419,
    ServerError: 500,
    ServiceUnavailable: 503,
} as const;

const XSRF_COOKIE = 'XSRF-TOKEN=';

function xsrfToken(): string {
    const cookie = document.cookie.split('; ').find((entry) => entry.startsWith(XSRF_COOKIE));
    return cookie ? decodeURIComponent(cookie.slice(XSRF_COOKIE.length)) : '';
}

/** POSTs JSON with the session's CSRF token and returns the parsed response, or throws with the status. */
export async function postJson<T>(url: string, body: Record<string, unknown> = {}): Promise<T> {
    const response = await fetch(url, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-XSRF-TOKEN': xsrfToken() },
        body: JSON.stringify(body),
    });
    if (!response.ok) {
        throw new Error(String(response.status));
    }
    return (await response.json()) as T;
}

export async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
    const response = await fetch(url, { credentials: 'same-origin', headers: { Accept: 'application/json' }, signal });
    if (!response.ok) {
        throw new Error(String(response.status));
    }
    return (await response.json()) as T;
}
