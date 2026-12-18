import { useT } from '@/shared/i18n/useT';

import type { Provisioning } from './types';

/** QR code to scan, with the secret spelled out for manual entry. */
export function ProvisioningPanel({ provisioning }: { provisioning: Provisioning }) {
    const t = useT();
    const grouped = provisioning.secret.match(/.{1,4}/g)?.join(' ') ?? provisioning.secret;
    return (
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start">
            <img
                src={provisioning.qr_code}
                alt={t('mfa.qr_alt')}
                className="size-44 rounded-card border border-line bg-white p-2"
            />
            <div className="flex flex-col gap-2">
                <p className="text-ink-2">{t('mfa.scan')}</p>
                <p className="text-sm text-ink-3">{t('mfa.manual')}</p>
                <code className="rounded-control bg-zone px-2 py-1 font-mono text-sm break-all text-ink select-all">
                    {grouped}
                </code>
            </div>
        </div>
    );
}
