import { Lock } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { IconText } from '@/shared/ui/IconText';

/** Shown instead of value controls to someone who may see the secret exists but not use it. */
export function MembersOnly() {
    const t = useT();
    return <IconText icon={Lock} text={t('secret.members_only')} className="text-sm text-ink-3" />;
}
