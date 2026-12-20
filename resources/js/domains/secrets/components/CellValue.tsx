import { MaskedValue } from './MaskedValue';

const SHOWN =
    'block max-h-24 overflow-auto rounded-tag bg-zone px-1.5 py-0.5 font-mono text-sm whitespace-pre-wrap break-all text-ink select-all';

/** Six dots until revealed; then the value itself, scrolling inside the cell rather than growing the row. */
export function CellValue({ value }: { value: string | null }) {
    if (value === null) return <MaskedValue />;
    return <code className={SHOWN}>{value}</code>;
}
