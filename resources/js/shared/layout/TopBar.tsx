import type { BreadcrumbItem } from './breadcrumb';
import { Breadcrumbs } from './Breadcrumbs';
import { MenuButton } from './MenuButton';
import { UserMenu } from './UserMenu';
import { useSharedProps } from '../usePageProps';

export interface TopBarProps {
    breadcrumbs: BreadcrumbItem[];
    menuOpen: boolean;
    onToggleMenu: () => void;
}

/** Where you are on the left, who you are on the right. */
export function TopBar({ breadcrumbs, menuOpen, onToggleMenu }: TopBarProps) {
    const { auth } = useSharedProps();
    return (
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-line bg-canvas/95 px-4 backdrop-blur-sm sm:px-7">
            <MenuButton open={menuOpen} onToggle={onToggleMenu} />
            <Breadcrumbs items={breadcrumbs} />
            {auth.user && <UserMenu user={auth.user} />}
        </header>
    );
}
