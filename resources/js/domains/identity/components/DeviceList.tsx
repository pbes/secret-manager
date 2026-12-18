import { DeviceRow } from './DeviceRow';
import type { MfaDevice } from './types';

export function DeviceList({ devices, required }: { devices: MfaDevice[]; required: boolean }) {
    return (
        <ul className="divide-y divide-line">
            {devices.map((device) => (
                <DeviceRow key={device.id} device={device} removable={!required || devices.length > 1} />
            ))}
        </ul>
    );
}
