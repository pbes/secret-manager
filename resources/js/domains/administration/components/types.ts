export type Role = 'admin' | 'user';

export interface UserRow {
    id: number;
    name: string;
    email: string;
    role: Role;
    language: string;
    deactivated_at: string | null;
    created_at: string;
    has_mfa: boolean;
    invitation_pending: boolean;
}

export interface UsersPageProps {
    users: UserRow[];
    filters: { q: string | null };
    locales: string[];
}
