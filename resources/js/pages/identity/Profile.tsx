import {
    DevicesSection,
    type MfaDevice,
    PasswordSection,
    ProfileSection,
    RecoveryCodesSection,
} from '@/domains/identity';
import { useT } from '@/shared/i18n/useT';
import { AppLayout } from '@/shared/layout/AppLayout';
import { PageHeader } from '@/shared/ui/PageHeader';
import { useSharedProps } from '@/shared/usePageProps';

interface Props {
    user: { name: string; email: string };
    devices: MfaDevice[];
    recovery_codes_left: number;
    mfa_required: boolean;
}

export default function Profile({ user, devices, recovery_codes_left, mfa_required }: Props) {
    const t = useT();
    const { auth } = useSharedProps();
    const impersonating = Boolean(auth.impersonator);
    return (
        <AppLayout title={t('profile.page_title')} breadcrumbs={[{ label: t('profile.page_title') }]}>
            <PageHeader title={t('profile.page_title')} description={user.email} />
            <ProfileSection name={user.name} email={user.email} />
            {!impersonating && <PasswordSection />}
            {!impersonating && <DevicesSection devices={devices} required={mfa_required} />}
            {!impersonating && devices.length > 0 && <RecoveryCodesSection remaining={recovery_codes_left} />}
        </AppLayout>
    );
}
