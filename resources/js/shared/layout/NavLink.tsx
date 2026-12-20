import { Link } from '@inertiajs/react';

import { useT } from '../i18n/useT';
import type { NavItem } from './navItems';
import { railRowClass } from './railClasses';

export function NavLink({ item, path }: { item: NavItem; path: string }) {
    const t = useT();
    const active = item.matches(path);
    const Icon = item.icon;
    return (
        <Link href={item.href} aria-current={active ? 'page' : undefined} className={railRowClass(active)}>
            <Icon aria-hidden className="size-4 shrink-0 text-rail-ink-3" />
            {t(item.key)}
        </Link>
    );
}
