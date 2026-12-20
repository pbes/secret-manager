import { useT } from '../i18n/useT';
import { useSharedProps } from '../usePageProps';
import { ADMIN_ITEMS } from './navItems';
import { NavLink } from './NavLink';
import { RAIL_LABEL } from './railClasses';

/** Admin areas at the foot of the sidebar; absent for everyone else. */
export function AdminNav({ path }: { path: string }) {
    const t = useT();
    const { auth } = useSharedProps();
    if (!auth.user?.is_admin) return null;
    return (
        <div className="flex flex-col gap-0.5 border-t border-rail-line pt-3">
            <p className={RAIL_LABEL}>{t('nav.admin')}</p>
            {ADMIN_ITEMS.map((item) => (
                <NavLink key={item.href} item={item} path={path} />
            ))}
        </div>
    );
}
