import type { Translate } from '@/shared/i18n/useT';

import type { MenuActionProps } from './MenuAction';
import type { UserRow } from './types';

/** The account actions that apply to this user right now; the server still enforces every rule. */
export function userMenuActions(user: UserRow, t: Translate): MenuActionProps[] {
    const base = `/admin/users/${user.id}`;
    const active = !user.deactivated_at;
    const actions: (MenuActionProps | false)[] = [
        user.invitation_pending && { href: `${base}/invitation`, label: t('user.resend_invitation') },
        user.has_mfa && { href: `${base}/mfa-reset`, label: t('user.reset_mfa') },
        user.role === 'user' && active && { href: `${base}/impersonation`, label: t('user.impersonate') },
        active
            ? { href: `${base}/deactivation`, label: t('user.deactivate'), danger: true }
            : { href: `${base}/deactivation`, label: t('user.reactivate'), method: 'delete' },
    ];
    return actions.filter((action) => action !== false);
}
