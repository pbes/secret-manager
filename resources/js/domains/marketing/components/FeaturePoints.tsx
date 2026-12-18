import { Check } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';

export function FeaturePoints({ points }: { points: string[] }) {
    const t = useT();
    return (
        <ul className="flex flex-col gap-2">
            {points.map((point) => (
                <li key={point} className="flex gap-2 text-ink">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-success" />
                    {t(point)}
                </li>
            ))}
        </ul>
    );
}
