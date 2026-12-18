import { useT } from '../i18n/useT';
import type { AuthUser } from '../types';
import { Avatar } from '../ui/Avatar';
import { PopoverMenu } from '../ui/PopoverMenu';
import { UserMenuPanel } from './UserMenuPanel';

const TRIGGER = 'flex items-center rounded-control p-0.5 hover:bg-zone aria-expanded:bg-zone';

/** Avatar menu with profile, appearance, language and sign out. */
export function UserMenu({ user }: { user: AuthUser }) {
    const t = useT();
    return (
        <PopoverMenu label={t('menu.account')} trigger={<Avatar name={user.name} />} triggerClassName={TRIGGER}>
            <UserMenuPanel user={user} />
        </PopoverMenu>
    );
}
