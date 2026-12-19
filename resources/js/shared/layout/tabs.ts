import { routes } from '../routes';

export interface Tab {
    href: string;
    key: string;
    adminOnly: boolean;
    matches: (url: string) => boolean;
}

const DIRECTORY_PAGES = /^\/(groups|s|secrets)\//;

const adminTab = (href: string, key: string): Tab => ({
    href,
    key,
    adminOnly: true,
    matches: (url) => url.startsWith(href),
});

export const TABS: Tab[] = [
    {
        href: routes.home,
        key: 'nav.directory',
        adminOnly: false,
        matches: (url) => url === routes.home || DIRECTORY_PAGES.test(url),
    },
    adminTab(routes.users, 'nav.users'),
    adminTab(routes.trash, 'nav.trash'),
    adminTab(routes.businessLog, 'nav.business_log'),
];
