import type { Translate } from '@/shared/i18n/useT';
import type { BreadcrumbItem } from '@/shared/layout/breadcrumb';
import { routes } from '@/shared/routes';

import type { UserRolesProps } from './types';

/** Your own page stands alone; an admin's view of someone else sits under Users. */
export function userRolesCrumbs(page: UserRolesProps, t: Translate): BreadcrumbItem[] {
    if (page.is_self) return [{ label: t('roles.my_title') }];
    return [{ label: t('nav.users'), href: routes.users }, { label: page.member.name }, { label: t('roles.title') }];
}
