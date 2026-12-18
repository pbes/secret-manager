export function FieldLabel({ htmlFor, children, hidden }: { htmlFor: string; children: string; hidden?: boolean }) {
    return (
        <label htmlFor={htmlFor} className={hidden ? 'sr-only' : 'text-sm font-medium text-ink'}>
            {children}
        </label>
    );
}
