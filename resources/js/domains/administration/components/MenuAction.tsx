import { Link } from '@inertiajs/react';

import { cn } from '@/shared/cn';
import { closeMenu } from '@/shared/ui/closeMenu';

export interface MenuActionProps {
    href: string;
    label: string;
    method?: 'get' | 'post' | 'delete';
    danger?: boolean;
}

export function MenuAction({ href, label, method = 'post', danger }: MenuActionProps) {
    return (
        <Link
            href={href}
            method={method}
            as={method === 'get' ? 'a' : 'button'}
            preserveScroll={method !== 'get'}
            onClick={closeMenu}
            className={cn('rounded-control px-2 py-1.5 text-left hover:bg-zone', danger ? 'text-danger' : 'text-ink')}
        >
            {label}
        </Link>
    );
}
