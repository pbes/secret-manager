import { Head } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { Card } from '../ui/Card';
import { Logo } from '../ui/Logo';
import { useSharedProps } from '../usePageProps';
import { FlashToast } from './FlashToast';
import { GuestFooter } from './GuestFooter';

export interface GuestLayoutProps {
    title: string;
    description?: string;
    children: ReactNode;
}

/** Sign-in and account-recovery pages: one centred card on the slate canvas. */
export function GuestLayout({ title, description, children }: GuestLayoutProps) {
    const { app_name } = useSharedProps();
    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-canvas px-4 py-12">
            <Head title={title} />
            <div className="flex items-center gap-2 text-lg font-medium text-ink">
                <Logo className="size-7" />
                {app_name}
            </div>
            <Card className="w-full max-w-sm p-6 shadow-raised">
                <h1 className="text-xl font-medium text-ink">{title}</h1>
                {description && <p className="mt-1 text-ink-2">{description}</p>}
                <div className="mt-5">{children}</div>
            </Card>
            <GuestFooter />
            <FlashToast />
        </main>
    );
}
