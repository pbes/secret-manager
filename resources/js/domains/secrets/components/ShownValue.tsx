const LOOK =
    'max-h-48 min-w-0 flex-1 overflow-auto px-1 py-0.5 font-mono text-sm whitespace-pre-wrap break-all text-ink select-all';

/** The revealed value in place of the mask; multi-line values keep their line breaks. */
export function ShownValue({ value }: { value: string }) {
    return <pre className={LOOK}>{value}</pre>;
}
