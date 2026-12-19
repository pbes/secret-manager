import { useT } from '@/shared/i18n/useT';
import { ActionLink } from '@/shared/ui/ActionLink';
import { Section } from '@/shared/ui/Section';
import { useFlash } from '@/shared/usePageProps';
import { routes } from '@/shared/routes';

import { RecoveryCodeList } from './RecoveryCodeList';

export function RecoveryCodesSection({ remaining }: { remaining: number }) {
    const t = useT();
    const codes = useFlash<string[]>('recoveryCodes');
    const regenerate = <ActionLink href={routes.recoveryCodes} method="post" label={t('recovery.regenerate')} />;
    return (
        <Section
            title={t('recovery.title')}
            description={t('recovery.remaining', { count: remaining })}
            footer={regenerate}
        >
            {Array.isArray(codes) && <RecoveryCodeList codes={codes} />}
            <p className="text-ink-2">{t('recovery.description')}</p>
        </Section>
    );
}
