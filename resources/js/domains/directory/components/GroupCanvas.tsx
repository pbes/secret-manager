import { CanvasNotice } from './CanvasNotice';
import { ChildZone } from './ChildZone';
import { OwnSecretsZone } from './OwnSecretsZone';
import type { GroupPageProps } from './types';

/** Secrets of this group first, then each child group as a zone of its own. */
export function GroupCanvas({ page }: { page: GroupPageProps }) {
    return (
        <div className="flex flex-col gap-3">
            <CanvasNotice page={page} />
            {page.secrets.length > 0 && <OwnSecretsZone secrets={page.secrets} access={page.grant?.access ?? null} />}
            {page.children.map((child) => (
                <ChildZone key={child.group.id} group={child.group} secrets={child.secrets} />
            ))}
        </div>
    );
}
