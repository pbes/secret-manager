import type { LucideIcon } from 'lucide-react';

import { cn } from '../cn';
import { useT } from '../i18n/useT';
import { applyTheme, type ThemeChoice } from './themeStore';

export function ThemeButton({ value, icon: Icon, active }: { value: ThemeChoice; icon: LucideIcon; active: boolean }) {
    const t = useT();
    return (
        <button
            type="button"
            aria-pressed={active}
            aria-label={t(`theme.${value}`)}
            onClick={() => applyTheme(value)}
            className={cn('rounded-[4px] p-1 text-ink-3', active && 'bg-zone text-ink')}
        >
            <Icon aria-hidden className="size-3.5" />
        </button>
    );
}
