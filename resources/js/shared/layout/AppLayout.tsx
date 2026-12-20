import { Head } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { useLocaleSync } from '../i18n/useLocaleSync';
import { useSharedProps } from '../usePageProps';
import { AppFooter } from './AppFooter';
import type { BreadcrumbItem } from './breadcrumb';
import { DrawerBackdrop } from './DrawerBackdrop';
import { FlashToast } from './FlashToast';
import { ImpersonationBanner } from './ImpersonationBanner';
import { PageColumn } from './PageColumn';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { useMenuDrawer } from './useMenuDrawer';

export interface AppLayoutProps {
    title: string;
    /** The trail in the top bar; defaults to the page title alone. */
    breadcrumbs?: BreadcrumbItem[];
    /** Admin tables get a wider column than the directory. */
    wide?: boolean;
    children: ReactNode;
}

/** Signed-in shell: the dark group sidebar, then a top bar and the work area. */
export function AppLayout({ title, breadcrumbs, wide, children }: AppLayoutProps) {
    const menu = useMenuDrawer();
    useLocaleSync(useSharedProps().auth.user);
    const top = { breadcrumbs: breadcrumbs ?? [{ label: title }], menuOpen: menu.open, onToggleMenu: menu.toggle };
    return (
        <div className="flex min-h-screen bg-canvas">
            <Head title={title} />
            <Sidebar open={menu.open} />
            {menu.open && <DrawerBackdrop onClose={menu.close} />}
            <div className="flex min-w-0 flex-1 flex-col">
                <ImpersonationBanner />
                <TopBar {...top} />
                <PageColumn wide={wide}>{children}</PageColumn>
                <AppFooter />
            </div>
            <FlashToast />
        </div>
    );
}
