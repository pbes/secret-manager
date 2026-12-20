import { usePage } from '@inertiajs/react';

import { cn } from '../cn';
import { useT } from '../i18n/useT';
import { useSharedProps } from '../usePageProps';
import { AdminNav } from './AdminNav';
import { CommandSearch } from './CommandSearch';
import { GroupTree } from './GroupTree';
import { HomeLink } from './HomeLink';
import { DIRECTORY_ITEM } from './navItems';
import { NavLink } from './NavLink';

const PANEL =
    'fixed inset-y-0 left-0 z-40 flex w-64 flex-col gap-4 bg-rail px-3 py-4 transition-transform duration-200 ease-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 motion-reduce:transition-none';

/** The dark rail: brand, search, the group tree and, for admins, the admin areas. A drawer below lg. */
export function Sidebar({ open }: { open: boolean }) {
    const t = useT();
    const { app_name } = useSharedProps();
    const path = usePage().url.split('?')[0];
    return (
        <aside
            aria-label={t('nav.label')}
            className={cn(PANEL, open ? 'translate-x-0' : '-translate-x-full max-lg:invisible')}
        >
            <HomeLink appName={app_name} />
            <CommandSearch />
            <NavLink item={DIRECTORY_ITEM} path={path} />
            <GroupTree />
            <AdminNav path={path} />
        </aside>
    );
}
