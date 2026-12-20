import { Folder } from 'lucide-react';

/** Where a secret lives, for cards shown away from their group (e.g. recently used on the home page). */
export function SecretPlace({ path }: { path: string }) {
    return (
        <span className="flex min-w-0 items-center gap-1 text-xs text-ink-3">
            <Folder aria-hidden className="size-3 shrink-0" />
            <span className="truncate">{path}</span>
        </span>
    );
}
