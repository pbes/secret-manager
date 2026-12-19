import { ActionLink } from '@/shared/ui/ActionLink';
import { routes } from '@/shared/routes';

export function RemoveDevice({ id, label }: { id: string; label: string }) {
    return <ActionLink href={routes.mfaDevice(id)} method="delete" label={label} variant="ghost" />;
}
