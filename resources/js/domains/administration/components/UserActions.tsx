import { MoreHorizontal } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { closeMenu } from '@/shared/ui/closeMenu';
import { PopoverMenu } from '@/shared/ui/PopoverMenu';

import { MenuAction } from './MenuAction';
import type { UserRow } from './types';
import { userMenuActions } from './userMenuActions';

const TRIGGER = 'flex rounded-control p-1.5 text-ink-3 hover:bg-zone hover:text-ink aria-expanded:bg-zone';
const ITEM = 'rounded-control px-2 py-1.5 text-left text-ink hover:bg-zone';

/** The row's `…` menu. */
export function UserActions({ user, onEdit }: { user: UserRow; onEdit: () => void }) {
    const t = useT();
    const trigger = <MoreHorizontal aria-hidden className="size-4" />;
    return (
        <PopoverMenu label={t('user.actions', { name: user.name })} trigger={trigger} triggerClassName={TRIGGER}>
            <div className="flex w-52 flex-col">
                <button type="button" onClick={(event) => (closeMenu(event), onEdit())} className={ITEM}>
                    {t('action.edit')}
                </button>
                {userMenuActions(user, t).map((action) => (
                    <MenuAction key={action.label} {...action} />
                ))}
            </div>
        </PopoverMenu>
    );
}
