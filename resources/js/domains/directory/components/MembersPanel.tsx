import { useT } from '@/shared/i18n/useT';
import { Panel } from '@/shared/ui/Panel';

import { AddMemberForm } from './AddMemberForm';
import { MemberList } from './MemberList';
import type { GroupPageProps } from './types';

/** Admin-only: who holds a role on this group (roles also apply to every subgroup). */
export function MembersPanel({ page, onClose }: { page: GroupPageProps; onClose: () => void }) {
    const t = useT();
    const members = page.members ?? [];
    const candidates = (page.users ?? []).filter((user) => !members.some((member) => member.user_id === user.id));
    return (
        <Panel title={t('member.title')} onClose={onClose}>
            <p className="pb-3 text-ink-2">{t('member.inheritance')}</p>
            <MemberList groupId={page.group.id} members={members} />
            <div className="border-t border-line pt-4">
                {candidates.length > 0 && <AddMemberForm groupId={page.group.id} users={candidates} />}
            </div>
        </Panel>
    );
}
