import { useT } from '../i18n/useT';
import { GroupTreeItem } from './GroupTreeItem';
import { RAIL_LABEL } from './railClasses';
import { useGroupTree } from './useGroupTree';

/** Every group the visitor can see, as a foldable tree; the current page's group is highlighted. */
export function GroupTree() {
    const t = useT();
    const rows = useGroupTree();
    return (
        <nav aria-label={t('nav.groups')} className="flex min-h-0 flex-1 flex-col gap-1">
            <p className={RAIL_LABEL}>{t('nav.groups')}</p>
            {rows.length === 0 && <p className="px-2 text-sm text-rail-ink-3">{t('nav.no_groups')}</p>}
            <ul className="-mr-2 flex flex-col gap-0.5 overflow-y-auto pr-2">
                {rows.map((row) => (
                    <GroupTreeItem key={row.group.id} {...row} />
                ))}
            </ul>
        </nav>
    );
}
