import { Form } from '@inertiajs/react';

import { useT } from '@/shared/i18n/useT';
import { ActionLink } from '@/shared/ui/ActionLink';
import { Button } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';
import { routes } from '@/shared/routes';

import { FilterFields } from './FilterFields';
import type { LogFilterValues } from './types';
import { withoutBlanks } from './withoutBlanks';

const GRID = 'grid items-end gap-3 sm:grid-cols-3 lg:grid-cols-6';

export function LogFilters({ filters, actions }: { filters: LogFilterValues; actions: string[] }) {
    const t = useT();
    return (
        <Card className="p-4">
            <Form action={routes.businessLog} method="get" transform={withoutBlanks} className={GRID}>
                <FilterFields filters={filters} actions={actions} />
                <div className="flex gap-2">
                    <Button type="submit" variant="solid">
                        {t('audit.apply')}
                    </Button>
                    <ActionLink href={routes.businessLog} label={t('audit.reset')} variant="ghost" />
                </div>
            </Form>
        </Card>
    );
}
