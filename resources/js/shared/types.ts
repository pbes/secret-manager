export interface AuthUser {
    id: number;
    name: string;
    email: string;
    is_admin: boolean;
    language: string;
    language_changed_at: string | null;
}

export interface SharedProps {
    [key: string]: unknown;
    app_name: string;
    /** The backend's Cargo package version. */
    app_version: string;
    auth: { user: AuthUser | null; impersonator: { name: string } | null };
    locales: string[];
    mfa_required: boolean;
    /** Owners are warned this many days before a secret expires. */
    expiry_notice_days: number;
    status: string | null;
    errors: Record<string, string>;
}

export interface Paginated<T> {
    data: T[];
    current_page: number;
    last_page: number;
    total: number;
    next_page_url: string | null;
    prev_page_url: string | null;
}
