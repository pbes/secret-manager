import { LogOut, ShieldCheck, UserRound } from 'lucide-react';

import { LanguageSelect } from '../i18n/LanguageSelect';
import { useT } from '../i18n/useT';
import { ThemeSwitch } from '../theme/ThemeSwitch';
import type { AuthUser } from '../types';
import { MenuLink } from './MenuLink';
import { UserMenuIdentity } from './UserMenuIdentity';
import { routes } from '../routes';

export function UserMenuPanel({ user }: { user: AuthUser }) {
    const t = useT();
    return (
        <div className="flex w-64 flex-col gap-1">
            <UserMenuIdentity user={user} />
            <MenuLink href={routes.profile} icon={UserRound} label={t('menu.profile')} />
            <MenuLink href={routes.userRoles(user.id)} icon={ShieldCheck} label={t('menu.group_roles')} />
            <div className="flex items-center justify-between gap-2 px-2 py-1.5 text-sm text-ink-2">
                {t('theme.label')}
                <ThemeSwitch />
            </div>
            <div className="px-2 py-1">
                <LanguageSelect />
            </div>
            <MenuLink href={routes.logout} method="post" icon={LogOut} label={t('menu.sign_out')} />
        </div>
    );
}
