import type { ReactNode } from 'react';

import { cn } from '../cn';

/** The work area beside the sidebar; admin tables get more width than the directory. */
export function PageColumn({ wide, children }: { wide?: boolean; children: ReactNode }) {
    return (
        <main className="flex-1 px-4 pt-7 pb-14 sm:px-7">
            <div className={cn('flex w-full flex-col gap-6', wide ? 'max-w-[90rem]' : 'max-w-7xl')}>{children}</div>
        </main>
    );
}
