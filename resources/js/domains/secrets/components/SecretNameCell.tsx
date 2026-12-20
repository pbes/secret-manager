import { Link } from '@inertiajs/react';
import { KeyRound } from 'lucide-react';

import { routes } from '@/shared/routes';
import { Cell } from '@/shared/ui/Cell';
import { TitleStack } from '@/shared/ui/TitleStack';

import { type Secret, secretKey } from './types';

const ICON = 'flex size-7 shrink-0 items-center justify-center rounded-tile bg-zone text-ink-2';

/** The secret's name links to its page; the public value (or description) sits beneath it. */
export function SecretNameCell({ secret }: { secret: Secret }) {
    const leading = (
        <span className={ICON}>
            <KeyRound aria-hidden className="size-3.5" />
        </span>
    );
    const title = (
        <Link href={routes.permalink(secretKey(secret))} className="truncate font-medium text-ink hover:underline">
            {secret.name}
        </Link>
    );
    return (
        <Cell className="max-w-72">
            <TitleStack leading={leading} title={title} detail={secret.public_value ?? secret.description} />
        </Cell>
    );
}
