import { cn } from '@/shared/cn';

export interface ScreenshotProps {
    name: string;
    alt: string;
    eager?: boolean;
}

const FRAME = 'overflow-hidden rounded-card border border-line bg-card shadow-raised';
const IMAGE = 'block h-auto w-full';

/** A real capture of the app, swapped for its dark twin when the page is dark. */
export function Screenshot({ name, alt, eager = false }: ScreenshotProps) {
    const image = { width: 1120, height: 760, loading: eager ? 'eager' : 'lazy' } as const;
    return (
        <figure className={FRAME}>
            <img {...image} src={`/one-pager/${name}-light.jpg`} alt={alt} className={cn(IMAGE, 'dark:hidden')} />
            <img {...image} src={`/one-pager/${name}-dark.jpg`} alt="" className={cn(IMAGE, 'hidden dark:block')} />
        </figure>
    );
}
