import { Link } from '@inertiajs/react';

import { Logo } from '../ui/Logo';
import { routes } from '../routes';

export function HomeLink({ appName }: { appName: string }) {
    return (
        <Link
            href={routes.home}
            className="flex shrink-0 items-center gap-2.5 rounded-control px-2 py-1 font-semibold text-rail-ink-strong"
        >
            <Logo className="size-7 text-primary" />
            <span className="truncate">{appName}</span>
        </Link>
    );
}
