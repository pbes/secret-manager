import { PageHeader } from '@/shared/ui/PageHeader';

import { AccessBadge } from './AccessBadge';
import { GroupDescription } from './GroupDescription';
import { type GroupPanelName, GroupToolbar } from './GroupToolbar';
import type { GroupPageProps } from './types';

export function GroupHeader({ page, onOpen }: { page: GroupPageProps; onOpen: (panel: GroupPanelName) => void }) {
    const title = (
        <span className="flex flex-wrap items-center gap-2">
            {page.group.name}
            <AccessBadge access={page.grant?.access ?? null} hidden={page.group.hidden} />
        </span>
    );
    const actions = <GroupToolbar can={page.can} groupId={page.group.id} onOpen={onOpen} />;
    return <PageHeader title={title} description={<GroupDescription page={page} />} actions={actions} />;
}
