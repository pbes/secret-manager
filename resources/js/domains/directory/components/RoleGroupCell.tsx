import { Link } from '@inertiajs/react';
import { Folder } from 'lucide-react';

import { routes } from '@/shared/routes';
import { Cell } from '@/shared/ui/Cell';

const LINK = 'inline-flex items-center gap-2 font-medium text-ink hover:underline';

export function RoleGroupCell({ groupId, path }: { groupId: string; path: string }) {
    return (
        <Cell>
            <Link href={routes.group(groupId)} className={LINK}>
                <Folder aria-hidden className="size-4 shrink-0 text-ink-3" />
                {path}
            </Link>
        </Cell>
    );
}
