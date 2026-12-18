import { Link } from '@inertiajs/react';
import { ArrowDown } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { buttonClass } from '@/shared/ui/buttonClass';

export function HeroActions() {
    const t = useT();
    return (
        <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/login" className={buttonClass('primary', 'md')}>
                {t('auth.sign_in')}
            </Link>
            <a href="#features" className={buttonClass('secondary', 'md')}>
                <ArrowDown aria-hidden className="size-4" />
                {t('onepager.see_features')}
            </a>
        </div>
    );
}
