import { Card } from '@/shared/ui/Card';

import { MembersOnly } from './MembersOnly';
import { SecretCardTitle } from './SecretCardTitle';
import { SecretValue } from './SecretValue';
import type { Secret } from './types';

/** A secret on the canvas: name, public value, and the value controls when the visitor may use them. */
export function SecretCard({ secret, canReveal }: { secret: Secret; canReveal: boolean }) {
    return (
        <Card className="flex h-full flex-col gap-3 p-3.5">
            <SecretCardTitle secret={secret} />
            {canReveal ? <SecretValue secretId={secret.id} /> : <MembersOnly />}
        </Card>
    );
}
