import { Form } from '@inertiajs/react';
import { Search } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { routes } from '@/shared/routes';

export function UserSearch({ query }: { query: string | null }) {
    const t = useT();
    return (
        <Form action={routes.users} method="get" options={{ preserveState: true, replace: true }}>
            <label className="flex h-8 w-full max-w-xs items-center gap-2 rounded-control border border-line bg-card px-2.5">
                <Search aria-hidden className="size-4 text-ink-3" />
                <span className="sr-only">{t('user.search')}</span>
                <input
                    type="search"
                    name="q"
                    defaultValue={query ?? ''}
                    placeholder={t('user.search')}
                    className="w-full bg-transparent text-ink outline-none placeholder:text-ink-3"
                />
            </label>
        </Form>
    );
}
