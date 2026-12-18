import { usePage } from '@inertiajs/react';

import { useT } from '../i18n/useT';
import { useSharedProps } from '../usePageProps';
import { TabLink } from './TabLink';
import { TABS } from './tabs';

/** Underlined tabs; admin areas appear only for admins. */
export function TabNav() {
    const { url } = usePage();
    const { auth } = useSharedProps();
    const t = useT();
    const path = url.split('?')[0];
    return (
        <nav aria-label={t('nav.label')} className="flex gap-5 overflow-x-auto px-4 sm:px-6">
            {TABS.filter((tab) => !tab.adminOnly || auth.user?.is_admin).map((tab) => (
                <TabLink key={tab.href} href={tab.href} label={t(tab.key)} active={tab.matches(path)} />
            ))}
        </nav>
    );
}
