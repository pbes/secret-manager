import { useT } from '@/shared/i18n/useT';

import { FeatureRow } from './FeatureRow';
import { FEATURES } from './features';

export function FeatureList() {
    const t = useT();
    return (
        <section
            id="features"
            aria-labelledby="features-title"
            className="mx-auto flex max-w-6xl flex-col gap-20 px-5 py-16"
        >
            <h2 id="features-title" className="sr-only">
                {t('onepager.features_title')}
            </h2>
            {FEATURES.map((feature, index) => (
                <FeatureRow key={feature.id} feature={feature} flip={index % 2 === 1} />
            ))}
        </section>
    );
}
