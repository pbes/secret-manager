import { LogOut, UserRound } from 'lucide-react';

import { LanguageSelect } from '../i18n/LanguageSelect';
import { useT } from '../i18n/useT';
import { ThemeSwitch } from '../theme/ThemeSwitch';
import type { AuthUser } from '../types';
import { MenuLink } from './MenuLink';
import { routes } from '../routes';

export function UserMenuPanel({ user }: { user: AuthUser }) {
    const t = useT();
    return (
        <div className="flex w-64 flex-col gap-1">
            <div className="px-2 py-1.5">
                <p className="truncate font-medium text-ink">{user.name}</p>
                <p className="truncate text-sm text-ink-3">{user.email}</p>
            </div>
            <MenuLink href={routes.profile} icon={UserRound} label={t('menu.profile')} />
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
