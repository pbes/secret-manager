import { Link } from '@inertiajs/react';

import { routes } from '@/shared/routes';

export function GroupLink({ groupId, path }: { groupId: string; path: string }) {
    return (
        <Link href={routes.group(groupId)} className="text-primary hover:underline">
            {path}
        </Link>
    );
}
