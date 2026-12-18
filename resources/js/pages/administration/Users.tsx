import { UserPlus } from 'lucide-react';
import { useState } from 'react';

import {
    EditUserPanel,
    InviteUserPanel,
    type UserRow,
    type UsersPageProps,
    UserSearch,
    UsersTable,
} from '@/domains/administration';
import { useT } from '@/shared/i18n/useT';
import { AppLayout } from '@/shared/layout/AppLayout';
import { IconButton } from '@/shared/ui/IconButton';
import { ErrorNotice } from '@/shared/ui/ErrorNotice';
import { PageHeader } from '@/shared/ui/PageHeader';

export default function Users({ users, filters, locales }: UsersPageProps) {
    const t = useT();
    const [inviting, setInviting] = useState(false);
    const [editing, setEditing] = useState<UserRow | null>(null);
    const invite = (
        <IconButton icon={UserPlus} label={t('user.invite_title')} variant="solid" onClick={() => setInviting(true)} />
    );
    return (
        <AppLayout wide title={t('nav.users')} breadcrumbs={[{ label: t('nav.users') }]}>
            <PageHeader title={t('nav.users')} description={t('user.description')} actions={invite} />
            {inviting && <InviteUserPanel locales={locales} onClose={() => setInviting(false)} />}
            {editing && <EditUserPanel key={editing.id} user={editing} onClose={() => setEditing(null)} />}
            <ErrorNotice fields={['user', 'role']} />
            <UserSearch query={filters.q} />
            <UsersTable users={users} onEdit={setEditing} />
        </AppLayout>
    );
}
