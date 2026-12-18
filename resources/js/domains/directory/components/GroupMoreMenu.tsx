import { MoreHorizontal } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { PopoverMenu } from '@/shared/ui/PopoverMenu';

import type { GroupAction } from './groupActions';
import { GroupMenuItem } from './GroupMenuItem';
import type { GroupPanelName } from './GroupToolbar';

const TRIGGER =
    'flex size-8 items-center justify-center rounded-control border border-line bg-card text-ink-2 sm:hidden';

/** On phones the secondary actions fold into one menu so "New secret" keeps its row. */
export function GroupMoreMenu({
    actions,
    onOpen,
}: {
    actions: GroupAction[];
    onOpen: (panel: GroupPanelName) => void;
}) {
    const t = useT();
    const trigger = <MoreHorizontal aria-hidden className="size-4" />;
    return (
        <PopoverMenu label={t('group.more_actions')} trigger={trigger} triggerClassName={TRIGGER}>
            <div className="flex w-48 flex-col">
                {actions.map((action) => (
                    <GroupMenuItem key={action.labelKey} action={action} onOpen={onOpen} />
                ))}
            </div>
        </PopoverMenu>
    );
}
