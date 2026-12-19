import { Link } from '@inertiajs/react';
import { KeyRound } from 'lucide-react';

import { routes } from '@/shared/routes';

import { ExpiryChip } from './ExpiryChip';
import { type Secret, secretKey } from './types';
import { useExpiry } from './useExpiry';

const ICON = 'flex size-7 shrink-0 items-center justify-center rounded-tile border border-line text-ink-2';
const NAME = 'truncate font-medium text-ink hover:underline';

export function SecretCardTitle({ secret }: { secret: Secret }) {
    const expiry = useExpiry(secret);
    return (
        <div className="flex items-start gap-2.5">
            <span className={ICON}>
                <KeyRound aria-hidden className="size-3.5" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
                <Link href={routes.permalink(secretKey(secret))} className={NAME}>
                    {secret.name}
                </Link>
                <span className="truncate text-sm text-ink-3">
                    {secret.public_value ?? secret.description ?? '\u00a0'}
                </span>
            </div>
            <ExpiryChip expiry={expiry} />
        </div>
    );
}
