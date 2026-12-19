import { Link } from '@inertiajs/react';

import { Logo } from '../ui/Logo';
import { routes } from '../routes';

export function HomeLink({ appName }: { appName: string }) {
    return (
        <Link
            href={routes.home}
            className="flex shrink-0 items-center gap-2 rounded-control px-1 py-0.5 font-medium text-ink"
        >
            <Logo />
            <span className="hidden sm:inline">{appName}</span>
        </Link>
    );
}
