/** The product mark: a keyhole in a rounded square, drawn in the current text colour. */
export function Logo({ className = 'size-6' }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
            <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="currentColor" />
            <circle cx="12" cy="10" r="3.25" fill="var(--canvas)" />
            <path d="M10.6 12.2h2.8l.9 5.3h-4.6z" fill="var(--canvas)" />
        </svg>
    );
}
