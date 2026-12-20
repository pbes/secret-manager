import { useState } from 'react';

import {
    GroupContents,
    GroupDangerZone,
    GroupHeader,
    type GroupPageProps,
    type GroupPanelName,
    GroupPanels,
    groupBreadcrumbs,
} from '@/domains/directory';
import { useT } from '@/shared/i18n/useT';
import { AppLayout } from '@/shared/layout/AppLayout';

export default function Group(page: GroupPageProps) {
    const t = useT();
    const [panel, setPanel] = useState<GroupPanelName | null>(null);
    const crumbs = groupBreadcrumbs(t('nav.directory'), page.breadcrumbs);
    return (
        <AppLayout title={page.group.name} breadcrumbs={crumbs}>
            <GroupHeader page={page} onOpen={setPanel} />
            <GroupPanels key={page.group.id} page={page} panel={panel} onClose={() => setPanel(null)} />
            <GroupContents page={page} />
            {page.can.edit && <GroupDangerZone page={page} />}
        </AppLayout>
    );
}
