const GAP = 6;
const EDGE = 8;

/** Positions an open popover under its trigger, right-aligned and kept inside the viewport. */
export function placeBelow(panel: HTMLElement, trigger: HTMLElement | null): void {
    if (!trigger || !panel.matches(':popover-open')) return;
    const anchor = trigger.getBoundingClientRect();
    const right = Math.max(EDGE, window.innerWidth - anchor.right);
    const fitsBelow = anchor.bottom + GAP + panel.offsetHeight <= window.innerHeight - EDGE;
    const top = fitsBelow ? anchor.bottom + GAP : Math.max(EDGE, anchor.top - GAP - panel.offsetHeight);
    Object.assign(panel.style, { position: 'fixed', inset: 'auto', top: `${top}px`, right: `${right}px` });
}
