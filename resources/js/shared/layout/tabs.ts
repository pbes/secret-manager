export interface Tab {
    href: string;
    key: string;
    adminOnly: boolean;
    matches: (url: string) => boolean;
}

export const TABS: Tab[] = [
    {
        href: '/',
        key: 'nav.directory',
        adminOnly: false,
        matches: (url) => url === '/' || /^\/(groups|s|secrets)\//.test(url),
    },
    { href: '/admin/users', key: 'nav.users', adminOnly: true, matches: (url) => url.startsWith('/admin/users') },
    { href: '/admin/trash', key: 'nav.trash', adminOnly: true, matches: (url) => url.startsWith('/admin/trash') },
    {
        href: '/admin/business-log',
        key: 'nav.business_log',
        adminOnly: true,
        matches: (url) => url.startsWith('/admin/business-log'),
    },
];
