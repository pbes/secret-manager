import { Card } from '@/shared/ui/Card';

import { AccessBadge } from './AccessBadge';
import { GroupCardTitle } from './GroupCardTitle';
import { GroupCounts } from './GroupCounts';
import type { GroupCardData } from './types';

/** A group on the canvas: letter avatar, name, description and what it holds. */
export function GroupCard({ group }: { group: GroupCardData }) {
    return (
        <Card className="relative flex h-full flex-col gap-3 p-3.5 transition-[border-color,box-shadow,translate] duration-200 ease-out hover:-translate-y-px hover:border-line-strong hover:shadow-raised motion-reduce:hover:translate-y-0">
            <GroupCardTitle group={group} />
            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 text-sm text-ink-2">
                <GroupCounts secrets={group.secret_count} groups={group.child_count} />
                <AccessBadge access={group.access} hidden={group.hidden} />
            </div>
        </Card>
    );
}
