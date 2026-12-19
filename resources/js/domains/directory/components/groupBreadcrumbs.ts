import type { BreadcrumbItem } from '@/shared/layout/breadcrumb';
import { routes } from '@/shared/routes';

export interface GroupCrumb {
    id: string;
    name: string;
    access: string | null;
}

/** Directory, then every group down to `crumbs`' last; groups the visitor can't open show as names only. */
export function groupBreadcrumbs(directory: string, crumbs: GroupCrumb[]): BreadcrumbItem[] {
    const groups = crumbs.map((crumb) => ({
        label: crumb.name,
        href: routes.group(crumb.id),
        locked: crumb.access === 'crumb',
    }));
    return [{ label: directory, href: routes.home }, ...groups];
}
