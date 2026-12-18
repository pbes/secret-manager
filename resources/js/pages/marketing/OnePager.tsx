import { Head } from '@inertiajs/react';

import { ClosingCall, DetailShots, ExtrasGrid, FeatureList, Hero, OnePagerHeader } from '@/domains/marketing';
import { useT } from '@/shared/i18n/useT';

/** The public product page at /one-pager; every picture is a capture of the real app. */
export default function OnePager() {
    const t = useT();
    return (
        <div className="min-h-screen bg-canvas">
            <Head title={t('onepager.title')}>
                <meta name="description" head-key="description" content={t('onepager.lead')} />
            </Head>
            <OnePagerHeader />
            <main>
                <Hero />
                <FeatureList />
                <DetailShots />
                <ExtrasGrid />
            </main>
            <ClosingCall />
        </div>
    );
}
