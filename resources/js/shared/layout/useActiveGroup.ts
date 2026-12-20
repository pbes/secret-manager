import { usePage } from '@inertiajs/react';

interface GroupScopedProps {
    group?: { id: string };
    secret?: { group_id: string };
}

/** The group the current page is about (a group page, or the group a secret lives in). */
export function useActiveGroup(): string | null {
    const props = usePage().props as GroupScopedProps;
    return props.group?.id ?? props.secret?.group_id ?? null;
}
