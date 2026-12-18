import { type AuditPageProps, ChainCheck, ExportLink, LogFilters, LogTable, Pager } from '@/domains/audit';
import { useT } from '@/shared/i18n/useT';
import { AppLayout } from '@/shared/layout/AppLayout';
import { PageHeader } from '@/shared/ui/PageHeader';

export default function Index({ logs, filters, actions }: AuditPageProps) {
    const t = useT();
    const toolbar = (
        <>
            <ChainCheck />
            <ExportLink />
        </>
    );
    return (
        <AppLayout wide title={t('nav.business_log')} breadcrumbs={[{ label: t('nav.business_log') }]}>
            <PageHeader title={t('nav.business_log')} description={t('audit.description')} actions={toolbar} />
            <LogFilters filters={filters} actions={actions} />
            <LogTable entries={logs.data} />
            <Pager page={logs} />
        </AppLayout>
    );
}
