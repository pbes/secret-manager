export interface MfaDevice {
    id: string;
    name: string;
    created_at: string;
    last_used_at: string | null;
}

export interface Provisioning {
    secret: string;
    otpauth_url: string;
    qr_code: string;
}
