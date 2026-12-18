import { useT } from '@/shared/i18n/useT';

import type { GroupPageProps } from './types';

/** The group's own description, and where the visitor's role comes from when it is inherited. */
export function GroupDescription({ page }: { page: GroupPageProps }) {
    const t = useT();
    const source = page.granted_by && page.granted_by.id !== page.group.id ? page.granted_by.name : null;
    return (
        <span className="flex flex-col gap-0.5">
            {page.group.description && <span>{page.group.description}</span>}
            {source && <span className="text-sm text-ink-3">{t('group.inherited_from', { group: source })}</span>}
        </span>
    );
}
