import type { AuthUser } from '../types';

export function UserMenuIdentity({ user }: { user: AuthUser }) {
    return (
        <div className="px-2 py-1.5">
            <p className="truncate font-medium text-ink">{user.name}</p>
            <p className="truncate text-sm text-ink-3">{user.email}</p>
        </div>
    );
}
