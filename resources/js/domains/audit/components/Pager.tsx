import { useT } from '@/shared/i18n/useT';
import type { Paginated } from '@/shared/types';
import { ActionLink } from '@/shared/ui/ActionLink';

export function Pager({ page }: { page: Paginated<unknown> }) {
    const t = useT();
    const position = { page: page.current_page, pages: Math.max(page.last_page, 1), total: page.total };
    return (
        <nav aria-label={t('pager.label')} className="flex items-center justify-between text-sm text-ink-2">
            <span className="tabular">{t('pager.position', position)}</span>
            <span className="flex gap-2">
                {page.prev_page_url && <ActionLink href={page.prev_page_url} label={t('pager.previous')} />}
                {page.next_page_url && <ActionLink href={page.next_page_url} label={t('pager.next')} />}
            </span>
        </nav>
    );
}
