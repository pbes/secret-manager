import { useT } from '@/shared/i18n/useT';
import { ActionLink } from '@/shared/ui/ActionLink';
import { IconButton } from '@/shared/ui/IconButton';

import type { GroupAction } from './groupActions';
import type { GroupPanelName } from './GroupToolbar';

const DESKTOP_ONLY = 'max-sm:hidden';

/** A secondary toolbar action; hidden on phones, where GroupMoreMenu offers it instead. */
export function GroupActionButton({
    action,
    onOpen,
}: {
    action: GroupAction;
    onOpen: (panel: GroupPanelName) => void;
}) {
    const t = useT();
    const { icon, labelKey, panel, href } = action;
    if (href) return <ActionLink href={href} label={t(labelKey)} icon={icon} className={DESKTOP_ONLY} />;
    return (
        <IconButton icon={icon} label={t(labelKey)} onClick={() => panel && onOpen(panel)} className={DESKTOP_ONLY} />
    );
}
