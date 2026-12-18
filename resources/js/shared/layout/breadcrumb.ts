export interface BreadcrumbItem {
    label: string;
    href?: string;
    /** Shown as a name only: the visitor may see it exists but not open it. */
    locked?: boolean;
}
