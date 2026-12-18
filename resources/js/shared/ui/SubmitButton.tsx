import { Button } from './Button';

export function SubmitButton({ label, processing }: { label: string; processing: boolean }) {
    return (
        <Button type="submit" variant="solid" disabled={processing}>
            {label}
        </Button>
    );
}
