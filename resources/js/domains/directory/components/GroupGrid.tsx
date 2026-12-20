import { CardGrid } from './CardGrid';
import { GroupCard } from './GroupCard';
import type { GroupCardData } from './types';

export function GroupGrid({ groups }: { groups: GroupCardData[] }) {
    return (
        <CardGrid>
            {groups.map((group) => (
                <GroupCard key={group.id} group={group} />
            ))}
        </CardGrid>
    );
}
