import { AssignRoleSection, RolesTable, userRolesCrumbs, type UserRolesProps } from '@/domains/directory';
import { useT } from '@/shared/i18n/useT';
import { AppLayout } from '@/shared/layout/AppLayout';
import { PageHeader } from '@/shared/ui/PageHeader';

/** A user's group roles: read-only for the user, managed here by admins. */
export default function UserRoles(page: UserRolesProps) {
    const t = useT();
    const title = page.is_self ? t('roles.my_title') : t('roles.title_for', { name: page.member.name });
    const description = `${page.member.email} · ${t('roles.inherit_note')}`;
    return (
        <AppLayout wide title={title} breadcrumbs={userRolesCrumbs(page, t)}>
            <PageHeader title={title} description={description} />
            <AssignRoleSection page={page} />
            <RolesTable page={page} />
        </AppLayout>
    );
}
