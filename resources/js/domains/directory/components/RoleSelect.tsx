import { useT } from '@/shared/i18n/useT';

import type { MembershipRole } from './types';

export interface RoleSelectProps {
    name?: string;
    value?: MembershipRole;
    defaultValue?: MembershipRole;
    onChange?: (role: MembershipRole) => void;
}

export function RoleSelect({ name, value, defaultValue, onChange }: RoleSelectProps) {
    const t = useT();
    return (
        <select
            name={name}
            value={value}
            defaultValue={defaultValue}
            aria-label={t('member.role')}
            onChange={(event) => onChange?.(event.target.value as MembershipRole)}
            className="h-8 rounded-control border border-line bg-card px-2 text-base text-ink"
        >
            <option value="viewer">{t('access.viewer')}</option>
            <option value="editor">{t('access.editor')}</option>
        </select>
    );
}
