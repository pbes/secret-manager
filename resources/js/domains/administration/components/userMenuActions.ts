import type { Translate } from '@/shared/i18n/useT';
import { routes } from '@/shared/routes';

import type { MenuActionProps } from './MenuAction';
import type { UserRow } from './types';

/** The account actions that apply to this user right now; the server still enforces every rule. */
export function userMenuActions(user: UserRow, t: Translate): MenuActionProps[] {
    const active = !user.deactivated_at;
    const actions: (MenuActionProps | false)[] = [
        { href: routes.userRoles(user.id), label: t('user.group_roles'), method: 'get' },
        user.invitation_pending && { href: routes.userInvitation(user.id), label: t('user.resend_invitation') },
        user.has_mfa && { href: routes.userMfaReset(user.id), label: t('user.reset_mfa') },
        user.role === 'user' && active && { href: routes.userImpersonation(user.id), label: t('user.impersonate') },
        active
            ? { href: routes.userDeactivation(user.id), label: t('user.deactivate'), danger: true }
            : { href: routes.userDeactivation(user.id), label: t('user.reactivate'), method: 'delete' },
    ];
    return actions.filter((action) => action !== false);
}
