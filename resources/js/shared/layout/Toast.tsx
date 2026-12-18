import { CircleCheck, X } from 'lucide-react';

import { useT } from '../i18n/useT';

const BOX =
    'pointer-events-auto flex items-center gap-2.5 rounded-card border border-line bg-card py-2 pr-2 pl-3 text-ink shadow-raised';

export function Toast({ message, onDismiss }: { message: string; onDismiss: () => void }) {
    const t = useT();
    return (
        <div className={BOX}>
            <CircleCheck aria-hidden className="size-4 text-success" />
            <span>{message}</span>
            <button
                type="button"
                aria-label={t('action.dismiss')}
                onClick={onDismiss}
                className="rounded-control p-1 text-ink-3 hover:text-ink"
            >
                <X aria-hidden className="size-3.5" />
            </button>
        </div>
    );
}
