import { Smartphone } from 'lucide-react';

import { formatDate } from '@/shared/format';
import { useLocale, useT } from '@/shared/i18n/useT';

import { RemoveDevice } from './RemoveDevice';
import type { MfaDevice } from './types';

export function DeviceRow({ device, removable }: { device: MfaDevice; removable: boolean }) {
    const t = useT();
    const locale = useLocale();
    const meta = { added: formatDate(device.created_at, locale), used: formatDate(device.last_used_at, locale) };
    return (
        <li className="flex items-center gap-3 py-2.5">
            <Smartphone aria-hidden className="size-4 text-ink-3" />
            <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-ink">{device.name}</span>
                <span className="text-sm text-ink-3">{t('mfa.device_meta', meta)}</span>
            </div>
            {removable && <RemoveDevice id={device.id} label={t('action.remove')} />}
        </li>
    );
}
