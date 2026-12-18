import { useT } from '@/shared/i18n/useT';

import { Screenshot } from './Screenshot';

export function DetailShot({ id, shot }: { id: string; shot: string }) {
    const t = useT();
    return (
        <div className="flex flex-col gap-3">
            <Screenshot name={shot} alt={t(`onepager.${id}.alt`)} />
            <p className="text-ink-2">
                <span className="font-medium text-ink">{t(`onepager.${id}.title`)}</span> {t(`onepager.${id}.body`)}
            </p>
        </div>
    );
}
