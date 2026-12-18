import type { ReactNode } from 'react';

import { cn } from '@/shared/cn';

import { MaskedValue } from './MaskedValue';
import { ShownValue } from './ShownValue';
import type { Revealing } from './useReveal';

const WELL =
    'flex flex-wrap items-start justify-end gap-x-2 gap-y-1 rounded-control border border-line bg-panel py-1 pr-1 pl-2';

/**
 * The masked value, swapped in place for the revealed one, with its actions on the right.
 * A revealed value claims at least 16rem, so on a phone the actions drop below it instead of
 * squeezing the credential into a broken column.
 */
export function ValueWell({ revealing, actions }: { revealing: Revealing; actions: ReactNode }) {
    const shown = revealing.value !== null;
    return (
        <div className={WELL}>
            <div className={cn('flex min-h-7 min-w-0 flex-1 items-center', shown && 'basis-64')}>
                {shown ? <ShownValue value={revealing.value ?? ''} /> : <MaskedValue />}
            </div>
            {actions}
        </div>
    );
}
