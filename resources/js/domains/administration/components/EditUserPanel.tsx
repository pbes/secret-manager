import { useT } from '@/shared/i18n/useT';
import { FormPanel } from '@/shared/ui/FormPanel';
import { routes } from '@/shared/routes';

import type { UserRow } from './types';
import { UserFields } from './UserFields';

export function EditUserPanel({ user, onClose }: { user: UserRow; onClose: () => void }) {
    const t = useT();
    const panel = { title: t('user.edit_title', { name: user.name }), submitLabel: t('action.save'), onClose };
    return (
        <FormPanel {...panel} action={routes.user(user.id)} method="put">
            {(errors) => (
                <div className="grid gap-4 sm:grid-cols-3">
                    <UserFields errors={errors} user={user} />
                </div>
            )}
        </FormPanel>
    );
}
