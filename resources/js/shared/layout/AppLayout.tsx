import { Head } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { useLocaleSync } from '../i18n/useLocaleSync';
import { useSharedProps } from '../usePageProps';
import { AppFooter } from './AppFooter';
import type { BreadcrumbItem } from './breadcrumb';
import { FlashToast } from './FlashToast';
import { ImpersonationBanner } from './ImpersonationBanner';
import { PageColumn } from './PageColumn';
import { TabNav } from './TabNav';
import { TopBar } from './TopBar';

export interface AppLayoutProps {
    title: string;
    /** Shown above the page content once there is a parent to link back to. */
    breadcrumbs?: BreadcrumbItem[];
    /** Admin tables get a wider column than the directory canvas. */
    wide?: boolean;
    children: ReactNode;
}

/** Signed-in shell: top bar and tabs on a light band, then a centred column on the slate canvas. */
export function AppLayout({ title, breadcrumbs, wide, children }: AppLayoutProps) {
    const { auth } = useSharedProps();
    useLocaleSync(auth.user);
    return (
        <div className="flex min-h-screen flex-col">
            <Head title={title} />
            <ImpersonationBanner />
            <header className="border-b border-line bg-panel">
                <TopBar />
                <TabNav />
            </header>
            <PageColumn breadcrumbs={breadcrumbs} wide={wide}>
                {children}
            </PageColumn>
            <AppFooter />
            <FlashToast />
        </div>
    );
}
