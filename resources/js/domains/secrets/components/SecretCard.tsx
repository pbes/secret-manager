import { Card } from '@/shared/ui/Card';

import { MembersOnly } from './MembersOnly';
import { SecretCardTitle } from './SecretCardTitle';
import { SecretPlace } from './SecretPlace';
import { SecretValue } from './SecretValue';
import type { Secret } from './types';

export interface SecretCardProps {
    secret: Secret;
    canReveal: boolean;
    /** The group path, when the card is shown outside its group. */
    place?: string;
}

/** A secret on the canvas: name, public value, and the value controls when the visitor may use them. */
export function SecretCard({ secret, canReveal, place }: SecretCardProps) {
    return (
        <Card className="flex h-full flex-col gap-3 p-3.5">
            <SecretCardTitle secret={secret} />
            {place && <SecretPlace path={place} />}
            {canReveal ? <SecretValue secretId={secret.id} /> : <MembersOnly />}
        </Card>
    );
}
