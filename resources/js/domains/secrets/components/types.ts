import type { GroupOption } from './groupOption';

export interface Secret {
    id: string;
    group_id: string;
    name: string;
    description: string | null;
    public_value: string | null;
    slug: string | null;
    /** "YYYY-MM-DD"; the secret counts as expired from this day on. */
    expires_on: string | null;
    created_at: string;
    updated_at: string;
}

export interface VersionRow {
    id: string;
    version: number;
    created_at: string;
    created_by: string | null;
}

export interface SecretPageProps {
    secret: Secret;
    group_path: string;
    breadcrumbs: { id: string; name: string; access: string | null }[];
    grant: { access: string; granted_by: string | null } | null;
    can: { reveal: boolean; edit: boolean };
    versions: VersionRow[];
    move_targets: GroupOption[];
}

export const secretKey = (secret: Secret): string => secret.slug ?? secret.id;

export interface SecretEditProps {
    secret: Secret;
    breadcrumbs: { id: string; name: string; access: string | null }[];
}
