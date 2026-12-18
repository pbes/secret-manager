import { KeyRound } from 'lucide-react';

import type { Secret } from '@/domains/secrets';
import { useT } from '@/shared/i18n/useT';
import { IconText } from '@/shared/ui/IconText';
import { Zone } from '@/shared/ui/Zone';

import { SecretGrid } from './SecretGrid';
import { type Access, canReveal } from './types';

export function OwnSecretsZone({ secrets, access }: { secrets: Secret[]; access: Access | null }) {
    const t = useT();
    const label = <IconText icon={KeyRound} text={t('group.secrets_here')} className="font-medium text-ink" />;
    return (
        <Zone label={label} aside={<span className="text-xs text-ink-3 tabular">{secrets.length}</span>}>
            <SecretGrid secrets={secrets} canReveal={canReveal(access)} />
        </Zone>
    );
}
