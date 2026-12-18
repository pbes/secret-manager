import { Link } from '@inertiajs/react';
import { KeyRound } from 'lucide-react';

import { type Secret, secretKey } from './types';

export function SecretCardTitle({ secret }: { secret: Secret }) {
    return (
        <div className="flex items-start gap-2.5">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-[6px] border border-line text-ink-2">
                <KeyRound aria-hidden className="size-3.5" />
            </span>
            <div className="flex min-w-0 flex-col">
                <Link href={`/s/${secretKey(secret)}`} className="truncate font-medium text-ink hover:underline">
                    {secret.name}
                </Link>
                <span className="truncate text-sm text-ink-3">
                    {secret.public_value ?? secret.description ?? '\u00a0'}
                </span>
            </div>
        </div>
    );
}
