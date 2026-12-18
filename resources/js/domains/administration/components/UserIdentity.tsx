import { Avatar } from '@/shared/ui/Avatar';

import type { UserRow } from './types';

export function UserIdentity({ user }: { user: UserRow }) {
    return (
        <span className="flex items-center gap-2.5">
            <Avatar name={user.name} />
            <span className="flex min-w-0 flex-col">
                <span className="truncate text-ink">{user.name}</span>
                <span className="truncate text-sm text-ink-3">{user.email}</span>
            </span>
        </span>
    );
}
