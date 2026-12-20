import type { ReactNode } from 'react';

import { useT } from '@/shared/i18n/useT';
import { routes } from '@/shared/routes';
import { Cell } from '@/shared/ui/Cell';
import { FieldError } from '@/shared/ui/FieldError';

import { CellValue } from './CellValue';
import { useCopy } from './useCopy';
import { useReveal } from './useReveal';
import { ValueActions } from './ValueActions';

/** The value cell, the row's other cells (`between`), then Reveal / Copy at the row's end. */
export function SecretValueCells({ secretId, between }: { secretId: string; between: ReactNode }) {
    const t = useT();
    const revealing = useReveal(routes.secretReveals(secretId));
    const copying = useCopy(routes.secretCopies(secretId));
    return (
        <>
            <Cell className="w-72">
                <CellValue value={revealing.value} />
                <FieldError message={revealing.failed || copying.failed ? t('secret.unavailable') : undefined} />
            </Cell>
            {between}
            <Cell className="w-px">
                <ValueActions copying={copying} revealing={revealing} />
            </Cell>
        </>
    );
}
