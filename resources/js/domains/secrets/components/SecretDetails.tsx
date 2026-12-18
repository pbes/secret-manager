import { useT } from '@/shared/i18n/useT';
import { Card } from '@/shared/ui/Card';

import { DetailRow } from './DetailRow';
import { GroupLink } from './GroupLink';
import { MembersOnly } from './MembersOnly';
import { PermalinkValue } from './PermalinkValue';
import { PublicValue } from './PublicValue';
import { SecretValue } from './SecretValue';
import { type SecretPageProps, secretKey } from './types';

export function SecretDetails({ page }: { page: SecretPageProps }) {
    const t = useT();
    const { secret } = page;
    const value = page.can.reveal ? <SecretValue secretId={secret.id} /> : <MembersOnly />;
    const permalink = <PermalinkValue path={`/s/${secretKey(secret)}`} />;
    return (
        <Card>
            <dl className="divide-y divide-line">
                <DetailRow label={t('secret.value')}>{value}</DetailRow>
                <DetailRow label={t('secret.public_value')}>
                    <PublicValue value={secret.public_value} />
                </DetailRow>
                <DetailRow label={t('secret.group')}>
                    <GroupLink groupId={secret.group_id} path={page.group_path} />
                </DetailRow>
                <DetailRow label={t('secret.permalink')}>{permalink}</DetailRow>
            </dl>
        </Card>
    );
}
