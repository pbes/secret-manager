import { ChevronRight } from 'lucide-react';

import { cn } from '../cn';
import { useT } from '../i18n/useT';

export interface TreeToggleProps {
    name: string;
    expandable: boolean;
    collapsed: boolean;
    onToggle: () => void;
}

/** Folds a branch of the tree; leaves keep the same indent with an empty slot. */
export function TreeToggle({ name, expandable, collapsed, onToggle }: TreeToggleProps) {
    const t = useT();
    if (!expandable) return <span aria-hidden className="size-5 shrink-0" />;
    return (
        <button
            type="button"
            onClick={onToggle}
            aria-expanded={!collapsed}
            aria-label={t('nav.toggle_group', { name })}
            className="flex size-5 shrink-0 items-center justify-center rounded-tag text-rail-ink-3 hover:bg-rail-raised hover:text-rail-ink-strong"
        >
            <ChevronRight aria-hidden className={cn('size-3.5 transition-transform', !collapsed && 'rotate-90')} />
        </button>
    );
}
