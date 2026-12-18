import { EyeOff, Lock } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { Badge } from '@/shared/ui/Badge';
import { IconText } from '@/shared/ui/IconText';

import type { Access } from './types';

/** The visitor's effective role on a group, plus a marker for hidden groups. */
export function AccessBadge({ access, hidden }: { access: Access | null; hidden?: boolean }) {
    const t = useT();
    const role = access === 'viewer' || access === 'editor';
    return (
        <span className="inline-flex items-center gap-1.5">
            {role && <Badge tone={access === 'editor' ? 'primary' : 'neutral'}>{t(`access.${access}`)}</Badge>}
            {access === 'crumb' && <Badge>{<IconText icon={Lock} text={t('access.crumb')} />}</Badge>}
            {hidden && <Badge>{<IconText icon={EyeOff} text={t('group.hidden')} />}</Badge>}
        </span>
    );
}
