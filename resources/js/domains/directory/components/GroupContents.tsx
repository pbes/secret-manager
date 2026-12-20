import { CanvasNotice } from './CanvasNotice';
import { GroupSecrets } from './GroupSecrets';
import { Subgroups } from './Subgroups';
import { canReveal, type GroupPageProps } from './types';

/** The group's own secrets first, then the groups inside it. */
export function GroupContents({ page }: { page: GroupPageProps }) {
    return (
        <div className="flex flex-col gap-8">
            <CanvasNotice page={page} />
            {page.secrets.length > 0 && (
                <GroupSecrets secrets={page.secrets} canReveal={canReveal(page.grant?.access)} />
            )}
            {page.children.length > 0 && <Subgroups groups={page.children} />}
        </div>
    );
}
