import { Link } from '@inertiajs/react';

import { useT } from '@/shared/i18n/useT';
import { ThemeSwitch } from '@/shared/theme/ThemeSwitch';
import { buttonClass } from '@/shared/ui/buttonClass';
import { Logo } from '@/shared/ui/Logo';
import { useSharedProps } from '@/shared/usePageProps';

export function OnePagerHeader() {
    const t = useT();
    const { app_name, auth } = useSharedProps();
    const cta = auth.user ? { href: '/', label: t('onepager.open_app') } : { href: '/login', label: t('auth.sign_in') };
    return (
        <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
            <span className="flex items-center gap-2 font-medium text-ink">
                <Logo className="size-7" />
                {app_name}
            </span>
            <div className="flex items-center gap-3">
                <ThemeSwitch />
                <Link href={cta.href} className={buttonClass('solid', 'md')}>
                    {cta.label}
                </Link>
            </div>
        </header>
    );
}
