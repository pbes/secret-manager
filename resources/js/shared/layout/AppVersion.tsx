import { useT } from '../i18n/useT';
import { useSharedProps } from '../usePageProps';

export function AppVersion() {
    const { app_version } = useSharedProps();
    const t = useT();
    return <span className="text-xs text-ink-3 tabular">{t('app.version', { version: app_version })}</span>;
}
