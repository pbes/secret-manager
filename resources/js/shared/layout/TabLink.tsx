import { Link } from '@inertiajs/react';

import { cn } from '../cn';

export function TabLink({ href, label, active }: { href: string; label: string; active: boolean }) {
    return (
        <Link
            href={href}
            aria-current={active ? 'page' : undefined}
            className={cn(
                'border-b-2 py-2.5 text-base whitespace-nowrap transition-colors',
                active ? 'border-ink font-medium text-ink' : 'border-transparent text-ink-2 hover:text-ink',
            )}
        >
            {label}
        </Link>
    );
}
