import { useT } from '@/shared/i18n/useT';
import { IconButton } from '@/shared/ui/IconButton';

import type { GroupAction } from './groupActions';
import type { GroupPanelName } from './GroupToolbar';

/** A secondary toolbar action; hidden on phones, where GroupMoreMenu offers it instead. */
export function GroupActionButton({
    action,
    onOpen,
}: {
    action: GroupAction;
    onOpen: (panel: GroupPanelName) => void;
}) {
    const t = useT();
    const { icon, labelKey, panel } = action;
    return <IconButton icon={icon} label={t(labelKey)} onClick={() => onOpen(panel)} className="max-sm:hidden" />;
}
