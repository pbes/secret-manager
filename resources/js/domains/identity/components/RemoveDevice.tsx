import { ActionLink } from '@/shared/ui/ActionLink';

export function RemoveDevice({ id, label }: { id: string; label: string }) {
    return <ActionLink href={`/profile/mfa-devices/${id}`} method="delete" label={label} variant="ghost" />;
}
