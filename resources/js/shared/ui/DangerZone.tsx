import { type ReactNode, useId } from 'react';

import { useT } from '../i18n/useT';

/** GitHub-style closing section: the irreversible or structural actions, kept apart on a red-tinted panel. */
export function DangerZone({ children }: { children: ReactNode }) {
    const t = useT();
    const id = useId();
    return (
        <section aria-labelledby={id} className="flex flex-col gap-2.5 pt-4">
            <h2 id={id} className="text-lg font-medium text-ink">
                {t('danger.title')}
            </h2>
            <div className="divide-y divide-danger/20 rounded-card border border-danger/35 bg-danger-soft">
                {children}
            </div>
        </section>
    );
}
