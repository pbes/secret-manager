import { Link } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';

import { closeMenu } from '../ui/closeMenu';

export interface MenuLinkProps {
    href: string;
    icon: LucideIcon;
    label: string;
    method?: 'get' | 'post';
}

export function MenuLink({ href, icon: Icon, label, method = 'get' }: MenuLinkProps) {
    return (
        <Link
            href={href}
            method={method}
            as={method === 'post' ? 'button' : 'a'}
            onClick={closeMenu}
            className="flex items-center gap-2 rounded-control px-2 py-1.5 text-left text-ink hover:bg-zone"
        >
            <Icon aria-hidden className="size-4 text-ink-3" />
            {label}
        </Link>
    );
}
