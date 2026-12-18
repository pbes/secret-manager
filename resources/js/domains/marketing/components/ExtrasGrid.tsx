import { useT } from '@/shared/i18n/useT';

import { EXTRAS } from './features';

export function ExtrasGrid() {
    const t = useT();
    return (
        <section aria-label={t('onepager.extras_label')} className="mx-auto max-w-6xl px-5 pb-16">
            <dl className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                {EXTRAS.map(({ id, title, body }) => (
                    <div key={id} className="flex flex-col gap-1.5 bg-card p-5">
                        <dt className="font-medium text-ink">{t(title)}</dt>
                        <dd className="text-sm text-pretty text-ink-2">{t(body)}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
