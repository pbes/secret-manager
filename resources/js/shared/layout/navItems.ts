import { FolderTree, type LucideIcon, ScrollText, Trash2, Users } from 'lucide-react';

import { routes } from '../routes';

export interface NavItem {
    href: string;
    key: string;
    icon: LucideIcon;
    adminOnly: boolean;
    matches: (url: string) => boolean;
}

const adminItem = (href: string, key: string, icon: LucideIcon): NavItem => ({
    href,
    key,
    icon,
    adminOnly: true,
    matches: (url) => url.startsWith(href),
});

export const DIRECTORY_ITEM: NavItem = {
    href: routes.home,
    key: 'nav.directory',
    icon: FolderTree,
    adminOnly: false,
    matches: (url) => url === routes.home,
};

export const ADMIN_ITEMS: NavItem[] = [
    adminItem(routes.users, 'nav.users', Users),
    adminItem(routes.trash, 'nav.trash', Trash2),
    adminItem(routes.businessLog, 'nav.business_log', ScrollText),
];
