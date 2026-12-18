import { NewSecretForm } from '@/domains/secrets';

import { EditGroupPanel } from './EditGroupPanel';
import type { GroupPanelName } from './GroupToolbar';
import { MembersPanel } from './MembersPanel';
import { NewGroupForm } from './NewGroupForm';
import type { GroupPageProps } from './types';

export interface GroupPanelsProps {
    page: GroupPageProps;
    panel: GroupPanelName | null;
    onClose: () => void;
}

/** The one working panel open above the canvas, if any. */
export function GroupPanels({ page, panel, onClose }: GroupPanelsProps) {
    if (panel === 'secret') return <NewSecretForm groupId={page.group.id} onClose={onClose} />;
    if (panel === 'group') return <NewGroupForm parentId={page.group.id} onClose={onClose} />;
    if (panel === 'edit') return <EditGroupPanel page={page} onClose={onClose} />;
    if (panel === 'members') return <MembersPanel page={page} onClose={onClose} />;
    return null;
}
