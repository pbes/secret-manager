import { Link } from '@inertiajs/react';

import { useT } from '@/shared/i18n/useT';
import { closeMenu } from '@/shared/ui/closeMenu';

import type { GroupAction } from './groupActions';
import type { GroupPanelName } from './GroupToolbar';

const ITEM = 'flex items-center gap-2 rounded-control px-2 py-1.5 text-left text-ink hover:bg-zone';

export function GroupMenuItem({ action, onOpen }: { action: GroupAction; onOpen: (panel: GroupPanelName) => void }) {
    const t = useT();
    const { icon: Icon, labelKey, panel, href } = action;
    const content = [<Icon key="icon" aria-hidden className="size-4 text-ink-3" />, t(labelKey)];
    if (href)
        return (
            <Link href={href} className={ITEM} onClick={closeMenu}>
                {content}
            </Link>
        );
    return (
        <button type="button" className={ITEM} onClick={(event) => (closeMenu(event), panel && onOpen(panel))}>
            {content}
        </button>
    );
}
