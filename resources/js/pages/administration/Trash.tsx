import { Folder, KeyRound, Trash2 } from 'lucide-react';

import { type TrashEntry, TrashList } from '@/domains/administration';
import { useT } from '@/shared/i18n/useT';
import { AppLayout } from '@/shared/layout/AppLayout';
import { EmptyState } from '@/shared/ui/EmptyState';
import { ErrorNotice } from '@/shared/ui/ErrorNotice';
import { PageHeader } from '@/shared/ui/PageHeader';

interface Props {
    groups: TrashEntry[];
    secrets: TrashEntry[];
    retention_days: number;
}

export default function Trash({ groups, secrets, retention_days }: Props) {
    const t = useT();
    return (
        <AppLayout wide title={t('nav.trash')} breadcrumbs={[{ label: t('nav.trash') }]}>
            <PageHeader title={t('nav.trash')} description={t('trash.description', { days: retention_days })} />
            <ErrorNotice fields={['group', 'secret']} />
            {groups.length + secrets.length === 0 && (
                <EmptyState icon={Trash2} title={t('trash.empty_title')} description={t('trash.empty_description')} />
            )}
            <TrashList title={t('trash.secrets')} icon={KeyRound} entries={secrets} kind="secrets" />
            <TrashList title={t('trash.groups')} icon={Folder} entries={groups} kind="groups" />
        </AppLayout>
    );
}
