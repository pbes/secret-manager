import { Link } from '@inertiajs/react';

import { useT } from '@/shared/i18n/useT';
import { buttonClass } from '@/shared/ui/buttonClass';

export function ClosingCall() {
    const t = useT();
    return (
        <footer className="border-t border-line bg-panel">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-12">
                <div className="flex max-w-xl flex-col gap-2">
                    <h2 className="text-2xl font-medium tracking-[-0.01em] text-ink">{t('onepager.closing_title')}</h2>
                    <p className="text-ink-2">{t('onepager.closing_body')}</p>
                </div>
                <Link href="/login" className={buttonClass('solid', 'md')}>
                    {t('auth.sign_in')}
                </Link>
            </div>
        </footer>
    );
}
