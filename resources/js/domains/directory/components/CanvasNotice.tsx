import { FolderOpen, Lock } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { EmptyState } from '@/shared/ui/EmptyState';

import type { GroupPageProps } from './types';

/** Explains an empty canvas: a restricted (crumb) group, or one with nothing in it yet. */
export function CanvasNotice({ page }: { page: GroupPageProps }) {
    const t = useT();
    if (page.grant?.access === 'crumb') {
        return <EmptyState icon={Lock} title={t('group.crumb_title')} description={t('group.crumb_description')} />;
    }
    if (page.secrets.length > 0 || page.children.length > 0) return null;
    const description = t(page.can.edit ? 'group.empty_editor' : 'group.empty_viewer');
    return <EmptyState icon={FolderOpen} title={t('group.empty_title')} description={description} />;
}
