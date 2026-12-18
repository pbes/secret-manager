import { Link } from '@inertiajs/react';

export function GroupLink({ groupId, path }: { groupId: string; path: string }) {
    return (
        <Link href={`/groups/${groupId}`} className="text-primary hover:underline">
            {path}
        </Link>
    );
}
