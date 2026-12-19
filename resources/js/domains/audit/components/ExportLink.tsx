import { Download } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { buttonClass } from '@/shared/ui/buttonClass';
import { routes } from '@/shared/routes';

/** A plain download link (not an Inertia visit) carrying the current filters. */
export function ExportLink() {
    const t = useT();
    return (
        <a href={routes.businessLogExport(window.location.search)} className={buttonClass('solid', 'md')}>
            <Download aria-hidden className="size-4" />
            {t('audit.export')}
        </a>
    );
}
