import { useT } from '@/shared/i18n/useT';

import { HeroActions } from './HeroActions';
import { Screenshot } from './Screenshot';

const HEADLINE = 'text-4xl font-medium tracking-[-0.025em] text-balance text-ink sm:text-5xl sm:leading-[1.08]';

export function Hero() {
    const t = useT();
    return (
        <section className="mx-auto flex max-w-6xl flex-col gap-10 px-5 pt-10 pb-16 sm:pt-16">
            <div className="flex max-w-3xl flex-col gap-5">
                <p className="text-sm font-medium tracking-wide text-primary uppercase">{t('onepager.eyebrow')}</p>
                <h1 className={HEADLINE}>{t('onepager.headline')}</h1>
                <p className="max-w-2xl text-lg text-pretty text-ink-2">{t('onepager.lead')}</p>
                <HeroActions />
            </div>
            <Screenshot name="directory" alt={t('onepager.hero.alt')} eager />
        </section>
    );
}
