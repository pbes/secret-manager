import { Link } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';

import { type ButtonVariant, buttonClass } from './buttonClass';

export interface ActionLinkProps {
    href: string;
    label: string;
    method?: 'get' | 'post' | 'put' | 'delete';
    variant?: ButtonVariant;
    icon?: LucideIcon;
    className?: string;
}

/** An Inertia request (GET navigation or a POST/DELETE action) that looks like a button. */
export function ActionLink({
    href,
    label,
    method = 'get',
    variant = 'secondary',
    icon: Icon,
    className,
}: ActionLinkProps) {
    const acts = method !== 'get';
    const link = { href, method, as: acts ? 'button' : 'a', preserveScroll: acts } as const;
    return (
        <Link {...link} className={buttonClass(variant, 'md', className)}>
            {Icon && <Icon aria-hidden className="size-4" />}
            {label}
        </Link>
    );
}
