import { X } from 'lucide-react';
import type { ReactNode } from 'react';

import { useT } from '../i18n/useT';
import { Card } from './Card';

export interface PanelProps {
    title: string;
    onClose: () => void;
    children: ReactNode;
}

const CLOSE = 'rounded-control p-1 text-ink-3 hover:bg-zone hover:text-ink';

/** An inline working panel above the canvas (create, edit, members): no modal, the page stays in view. */
export function Panel({ title, onClose, children }: PanelProps) {
    const t = useT();
    return (
        <Card className="shadow-raised">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <h2 className="text-lg font-medium text-ink">{title}</h2>
                <button type="button" onClick={onClose} aria-label={t('action.close')} className={CLOSE}>
                    <X aria-hidden className="size-4" />
                </button>
            </div>
            <div className="p-4">{children}</div>
        </Card>
    );
}
