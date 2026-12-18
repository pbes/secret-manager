import { useT } from '@/shared/i18n/useT';
import { FieldList } from '@/shared/ui/FieldList';
import { SelectField } from '@/shared/ui/SelectField';

import type { UserRow } from './types';
import { USER_FIELDS } from './userFields';

/** Name, email and role; only admins reach these fields, and only admins change emails. */
export function UserFields({ errors, user }: { errors: Record<string, string>; user?: UserRow }) {
    const t = useT();
    const roles = [
        { value: 'user', label: t('role.user') },
        { value: 'admin', label: t('role.admin') },
    ];
    return (
        <>
            <FieldList fields={USER_FIELDS} errors={errors} values={user} />
            <SelectField
                label={t('user.role')}
                name="role"
                options={roles}
                defaultValue={user?.role ?? 'user'}
                error={errors.role}
            />
        </>
    );
}
