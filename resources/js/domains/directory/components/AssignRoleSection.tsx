import { useT } from '@/shared/i18n/useT';
import { Card } from '@/shared/ui/Card';
import { SectionHeading } from '@/shared/ui/SectionHeading';

import { AssignRoleForm } from './AssignRoleForm';
import type { UserRolesProps } from './types';

/** Admins only, and only while some group is left to assign. */
export function AssignRoleSection({ page }: { page: UserRolesProps }) {
    const t = useT();
    const groups = page.group_options ?? [];
    if (!page.can_manage || groups.length === 0) return null;
    return (
        <section className="flex flex-col gap-3">
            <SectionHeading title={t('roles.assign_title')} />
            <Card className="p-4">
                <AssignRoleForm userId={page.member.id} groups={groups} />
            </Card>
        </section>
    );
}
