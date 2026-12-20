import type { GroupOption, Secret } from '@/domains/secrets';

export type Access = 'crumb' | 'browse' | 'viewer' | 'editor';
export type MembershipRole = 'viewer' | 'editor';

export interface GroupCardData {
    id: string;
    name: string;
    description: string | null;
    hidden: boolean;
    access: Access | null;
    child_count: number;
    secret_count: number;
}

export interface RecentSecret {
    secret: Secret;
    group_path: string;
}

export interface HomeProps {
    recent: RecentSecret[];
    roots: GroupCardData[];
    can_create_root: boolean;
}

export interface Crumb {
    id: string;
    name: string;
    access: Access | null;
}

export interface Group {
    id: string;
    parent_id: string | null;
    name: string;
    description: string | null;
    hidden: boolean;
}

export interface MemberRow {
    membership_id: string;
    user_id: number;
    name: string;
    email: string;
    role: MembershipRole;
}

export interface UserOption {
    id: number;
    name: string;
    email: string;
}

export interface GroupPageProps {
    group: Group;
    grant: { access: Access; granted_by: string | null } | null;
    granted_by: Crumb | null;
    breadcrumbs: Crumb[];
    children: GroupCardData[];
    secrets: Secret[];
    can: { edit: boolean; manage_members: boolean; create_root: boolean };
    move_targets: GroupOption[];
    members: MemberRow[] | null;
    users: UserOption[] | null;
}

export const canReveal = (access: Access | null | undefined): boolean => access === 'viewer' || access === 'editor';

export interface GroupEditProps {
    group: Group;
    breadcrumbs: Crumb[];
}

export interface RoleRow {
    membership_id: string;
    group_id: string;
    group_path: string;
    hidden: boolean;
    role: MembershipRole;
}

export interface UserRolesProps {
    member: { id: number; name: string; email: string };
    memberships: RoleRow[];
    /** Groups left to assign; only admins receive it. */
    group_options: GroupOption[] | null;
    can_manage: boolean;
    is_self: boolean;
}
