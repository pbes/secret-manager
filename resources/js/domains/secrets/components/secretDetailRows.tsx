import type { ReactNode } from 'react';

import { routes } from '@/shared/routes';

import { ExpiryValue } from './ExpiryValue';
import { GroupLink } from './GroupLink';
import { MembersOnly } from './MembersOnly';
import { PermalinkValue } from './PermalinkValue';
import { PublicValue } from './PublicValue';
import { SecretValue } from './SecretValue';
import { type SecretPageProps, secretKey } from './types';

/** The secret page's facts, in order; `label` is a translation key. */
export function secretDetailRows(page: SecretPageProps): { label: string; content: ReactNode }[] {
    const { secret } = page;
    const value = page.can.reveal ? <SecretValue secretId={secret.id} /> : <MembersOnly />;
    return [
        { label: 'secret.value', content: value },
        { label: 'secret.public_value', content: <PublicValue value={secret.public_value} /> },
        { label: 'secret.group', content: <GroupLink groupId={secret.group_id} path={page.group_path} /> },
        { label: 'secret.expires_on', content: <ExpiryValue secret={secret} /> },
        { label: 'secret.permalink', content: <PermalinkValue path={routes.permalink(secretKey(secret))} /> },
    ];
}
