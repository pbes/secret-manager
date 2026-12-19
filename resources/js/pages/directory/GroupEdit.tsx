import { router } from '@inertiajs/react';

import { EditGroupForm, type GroupEditProps, groupBreadcrumbs } from '@/domains/directory';
import { useT } from '@/shared/i18n/useT';
import { AppLayout } from '@/shared/layout/AppLayout';
import { routes } from '@/shared/routes';

/** Its own URL, so a refresh keeps the form open; saving redirects to the group. */
export default function GroupEdit({ group, breadcrumbs }: GroupEditProps) {
    const t = useT();
    const crumbs = [...groupBreadcrumbs(t('nav.directory'), breadcrumbs), { label: t('action.edit') }];
    return (
        <AppLayout title={t('group.edit_title')} breadcrumbs={crumbs}>
            <EditGroupForm group={group} onCancel={() => router.visit(routes.group(group.id))} />
        </AppLayout>
    );
}
