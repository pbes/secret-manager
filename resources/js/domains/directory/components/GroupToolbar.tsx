import { KeyRound } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { IconButton } from '@/shared/ui/IconButton';

import { GroupActionButton } from './GroupActionButton';
import { groupActions } from './groupActions';
import { GroupMoreMenu } from './GroupMoreMenu';
import type { GroupPageProps } from './types';

export type GroupPanelName = 'secret' | 'group' | 'edit' | 'members';

export function GroupToolbar({ can, onOpen }: { can: GroupPageProps['can']; onOpen: (panel: GroupPanelName) => void }) {
    const t = useT();
    const actions = groupActions(can);
    const newSecret = (
        <IconButton icon={KeyRound} label={t('secret.new_title')} variant="solid" onClick={() => onOpen('secret')} />
    );
    return (
        <>
            {actions.map((action) => (
                <GroupActionButton key={action.panel} action={action} onOpen={onOpen} />
            ))}
            {actions.length > 0 && <GroupMoreMenu actions={actions} onOpen={onOpen} />}
            {can.edit && newSecret}
        </>
    );
}
