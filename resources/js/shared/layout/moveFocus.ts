import type { KeyboardEvent } from 'react';

/** Moves focus between the result links of the enclosing list with the arrow keys. */
export function moveFocus(event: KeyboardEvent<HTMLAnchorElement>): void {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const links = [...(event.currentTarget.closest('ul')?.querySelectorAll('a') ?? [])];
    const index = links.indexOf(event.currentTarget);
    const next = event.key === 'ArrowDown' ? index + 1 : index - 1;
    links[Math.max(0, Math.min(next, links.length - 1))]?.focus();
}
