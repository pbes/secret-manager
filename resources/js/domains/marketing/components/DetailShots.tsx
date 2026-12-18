import { useT } from '@/shared/i18n/useT';

import { DetailShot } from './DetailShot';
import { DETAILS } from './features';

export function DetailShots() {
    const t = useT();
    return (
        <section aria-labelledby="details-title" className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16">
            <h2 id="details-title" className="text-2xl font-medium tracking-[-0.01em] text-ink">
                {t('onepager.details_title')}
            </h2>
            <div className="grid gap-8 md:grid-cols-2">
                {DETAILS.map((detail) => (
                    <DetailShot key={detail.id} {...detail} />
                ))}
            </div>
        </section>
    );
}
