import { cn } from '../cn';

const TINTS = [
    'bg-[#e6f4fe] text-[#0d74ce] dark:bg-[#0d2847] dark:text-[#70b8ff]',
    'bg-[#e6f6eb] text-[#218358] dark:bg-[#132d21] dark:text-[#71d083]',
    'bg-[#fff1e7] text-[#cc4e00] dark:bg-[#331e0b] dark:text-[#ffa057]',
    'bg-[#f7edfe] text-[#8e4ec6] dark:bg-[#301c3b] dark:text-[#d19dff]',
    'bg-[#ffefef] text-[#ce2c31] dark:bg-[#3b1219] dark:text-[#ff9592]',
    'bg-[#e7f9f5] text-[#008573] dark:bg-[#0d2d2a] dark:text-[#0bd8b6]',
];

function tintFor(seed: string): string {
    let sum = 0;
    for (let index = 0; index < seed.length; index++) sum += seed.charCodeAt(index);
    return TINTS[sum % TINTS.length];
}

/** Pastel rounded-square letter avatar, stable per name. */
export function Avatar({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' | 'lg' }) {
    const dimensions = { sm: 'size-5 text-[11px]', md: 'size-7 text-sm', lg: 'size-9 text-base' }[size];
    return (
        <span
            aria-hidden
            className={cn(
                'inline-flex shrink-0 items-center justify-center rounded-[6px] font-medium',
                dimensions,
                tintFor(name),
            )}
        >
            {name.trim().charAt(0).toUpperCase() || '?'}
        </span>
    );
}
