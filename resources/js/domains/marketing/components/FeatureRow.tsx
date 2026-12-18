import { cn } from '@/shared/cn';
import { useT } from '@/shared/i18n/useT';

import { FeaturePoints } from './FeaturePoints';
import type { Feature } from './features';
import { Screenshot } from './Screenshot';

const ROW = 'grid items-center gap-8 lg:gap-14';
const COPY_FIRST = 'lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]';
const SHOT_FIRST = 'lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]';

/** Copy on one side, the screen it describes on the other; rows alternate sides on wide screens. */
export function FeatureRow({ feature, flip }: { feature: Feature; flip: boolean }) {
    const t = useT();
    return (
        <article className={cn(ROW, flip ? SHOT_FIRST : COPY_FIRST)}>
            <div className={cn('flex flex-col gap-4', flip && 'lg:order-2')}>
                <h3 className="text-2xl font-medium tracking-[-0.01em] text-balance text-ink">{t(feature.title)}</h3>
                <p className="text-pretty text-ink-2">{t(feature.body)}</p>
                <FeaturePoints points={feature.points} />
            </div>
            <Screenshot name={feature.shot} alt={t(`onepager.${feature.id}.alt`)} />
        </article>
    );
}
