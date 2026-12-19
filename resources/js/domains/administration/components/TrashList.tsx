import type { LucideIcon } from 'lucide-react';

import { Card } from '@/shared/ui/Card';
import { routes } from '@/shared/routes';

import { TrashItem } from './TrashItem';

export interface TrashEntry {
    id: string;
    name: string;
    deleted_at: string;
}

export interface TrashListProps {
    title: string;
    icon: LucideIcon;
    entries: TrashEntry[];
    kind: 'groups' | 'secrets';
}

export function TrashList({ title, icon, entries, kind }: TrashListProps) {
    if (entries.length === 0) return null;
    return (
        <Card>
            <h2 className="border-b border-line px-4 py-3 text-lg font-medium text-ink">{title}</h2>
            <ul className="divide-y divide-line">
                {entries.map((entry) => (
                    <TrashItem
                        key={entry.id}
                        icon={icon}
                        name={entry.name}
                        deletedAt={entry.deleted_at}
                        restoreUrl={routes.trashRestoration(kind, entry.id)}
                    />
                ))}
            </ul>
        </Card>
    );
}
