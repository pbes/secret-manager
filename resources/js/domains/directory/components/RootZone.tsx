import { Zone } from '@/shared/ui/Zone';

import { ChildZoneLabel } from './ChildZoneLabel';
import { GroupCounts } from './GroupCounts';
import { GroupGrid } from './GroupGrid';
import { RootZoneNote } from './RootZoneNote';
import type { RootZoneData } from './types';

const COUNTS = 'hidden text-xs text-ink-3 sm:block';

/** A root group on the home canvas: its name and counts on the zone, its subgroups as cards inside. */
export function RootZone({ root: { group, children } }: { root: RootZoneData }) {
    const counts = (
        <span className={COUNTS}>
            <GroupCounts secrets={group.secret_count} groups={group.child_count} />
        </span>
    );
    const body = children.length === 0 ? <RootZoneNote group={group} /> : <GroupGrid groups={children} />;
    return (
        <Zone label={<ChildZoneLabel group={group} />} aside={counts}>
            {body}
        </Zone>
    );
}
