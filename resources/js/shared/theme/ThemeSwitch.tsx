import { Monitor, Moon, Sun } from 'lucide-react';

import { useT } from '../i18n/useT';
import { ThemeButton } from './ThemeButton';
import { type ThemeChoice, useTheme } from './themeStore';

const CHOICES = [
    { value: 'light', icon: Sun },
    { value: 'dark', icon: Moon },
    { value: 'system', icon: Monitor },
] as const satisfies readonly { value: ThemeChoice; icon: typeof Sun }[];

/** Light, dark or follow the system; the root view applies the stored choice before first paint. */
export function ThemeSwitch() {
    const current = useTheme();
    const t = useT();
    return (
        <fieldset className="flex rounded-control border border-line p-0.5">
            <legend className="sr-only">{t('theme.label')}</legend>
            {CHOICES.map(({ value, icon }) => (
                <ThemeButton key={value} value={value} icon={icon} active={current === value} />
            ))}
        </fieldset>
    );
}
