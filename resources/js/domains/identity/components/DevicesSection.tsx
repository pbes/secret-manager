import { ShieldCheck } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { EmptyState } from '@/shared/ui/EmptyState';
import { ErrorNotice } from '@/shared/ui/ErrorNotice';
import { Section } from '@/shared/ui/Section';

import { AddDeviceLink } from './AddDeviceLink';
import { DeviceList } from './DeviceList';
import type { MfaDevice } from './types';

export function DevicesSection({ devices, required }: { devices: MfaDevice[]; required: boolean }) {
    const t = useT();
    const description = required ? t('mfa.required_description') : t('mfa.description');
    const empty = (
        <EmptyState icon={ShieldCheck} title={t('mfa.empty_title')} description={t('mfa.empty_description')} />
    );
    return (
        <Section title={t('mfa.title')} description={description} footer={<AddDeviceLink />}>
            {devices.length === 0 ? empty : <DeviceList devices={devices} required={required} />}
            <ErrorNotice fields={['device']} />
        </Section>
    );
}
