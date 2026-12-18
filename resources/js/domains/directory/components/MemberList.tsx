import { useT } from '@/shared/i18n/useT';

import { MemberItem } from './MemberItem';
import type { MemberRow } from './types';

export function MemberList({ groupId, members }: { groupId: string; members: MemberRow[] }) {
    const t = useT();
    if (members.length === 0) return <p className="py-2 text-sm text-ink-3">{t('member.empty')}</p>;
    return (
        <ul className="divide-y divide-line">
            {members.map((member) => (
                <MemberItem key={member.membership_id} groupId={groupId} member={member} />
            ))}
        </ul>
    );
}
