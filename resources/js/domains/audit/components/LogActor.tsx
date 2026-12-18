import { useT } from '@/shared/i18n/useT';

import type { LogEntry } from './types';

/** The real actor, and the impersonated user when an admin acted as someone. */
export function LogActor({ entry }: { entry: LogEntry }) {
    const t = useT();
    return (
        <span className="flex flex-col">
            <span className="text-ink">{entry.actor_label ?? t('audit.system')}</span>
            {entry.impersonated_user_label && (
                <span className="text-xs text-warning">
                    {t('audit.as_user', { user: entry.impersonated_user_label })}
                </span>
            )}
        </span>
    );
}
