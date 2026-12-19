import { EnrollForm, type Provisioning, ProvisioningPanel } from '@/domains/identity';
import { useT } from '@/shared/i18n/useT';
import { AppLayout } from '@/shared/layout/AppLayout';
import { PageHeader } from '@/shared/ui/PageHeader';
import { Section } from '@/shared/ui/Section';
import { routes } from '@/shared/routes';

export default function MfaDeviceCreate({ provisioning, required }: { provisioning: Provisioning; required: boolean }) {
    const t = useT();
    const crumbs = [{ label: t('profile.page_title'), href: routes.profile }, { label: t('mfa.add_title') }];
    return (
        <AppLayout title={t('mfa.add_title')} breadcrumbs={crumbs}>
            <PageHeader
                title={t('mfa.add_title')}
                description={t(required ? 'mfa.enrol_required' : 'mfa.add_description')}
            />
            <Section title={t('mfa.step_scan')}>
                <ProvisioningPanel provisioning={provisioning} />
            </Section>
            <Section title={t('mfa.step_confirm')}>
                <EnrollForm />
            </Section>
        </AppLayout>
    );
}
