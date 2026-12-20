import type { ReactNode } from 'react';

import { Cell } from '@/shared/ui/Cell';

import { MembersOnly } from './MembersOnly';

/** For visitors who may see that the secret exists but not use it: no value, no actions. */
export function LockedValueCells({ between }: { between: ReactNode }) {
    return (
        <>
            <Cell>
                <MembersOnly />
            </Cell>
            {between}
            <Cell />
        </>
    );
}
