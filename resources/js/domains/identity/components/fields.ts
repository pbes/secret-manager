import type { FieldSpec } from '@/shared/ui/FieldList';

/** Matches the server's `PasswordRule::min` in `src/app.rs`. */
export const PASSWORD_MIN_LENGTH = 12;
/** TOTP codes are six digits (RFC 6238 default, see `src/domains/identity/totp.rs`). */
const CODE_DIGITS = 6;

const CODE: FieldSpec = {
    name: 'code',
    label: 'auth.code',
    inputMode: 'numeric',
    autoComplete: 'one-time-code',
    pattern: `[0-9]{${CODE_DIGITS}}`,
    maxLength: CODE_DIGITS,
    required: true,
};

export const LOGIN_FIELDS: FieldSpec[] = [
    { name: 'email', label: 'auth.email', type: 'email', autoComplete: 'username', required: true },
    { name: 'password', label: 'auth.password', type: 'password', autoComplete: 'current-password', required: true },
];

export const EMAIL_FIELDS: FieldSpec[] = [LOGIN_FIELDS[0]];

export const CODE_FIELDS: FieldSpec[] = [CODE];

export const RECOVERY_FIELDS: FieldSpec[] = [
    { name: 'recovery_code', label: 'auth.recovery_code', autoComplete: 'off', required: true },
];

export const NEW_PASSWORD_FIELDS: FieldSpec[] = [
    {
        name: 'password',
        label: 'auth.new_password',
        hint: 'auth.password_hint',
        type: 'password',
        autoComplete: 'new-password',
        minLength: PASSWORD_MIN_LENGTH,
        required: true,
    },
    { name: 'password_confirmation', label: 'auth.confirm_password', type: 'password', autoComplete: 'new-password' },
];

export const CURRENT_PASSWORD_FIELDS: FieldSpec[] = [
    { name: 'current_password', label: 'password.current', type: 'password', autoComplete: 'current-password' },
    ...NEW_PASSWORD_FIELDS,
];

export const ENROLL_FIELDS: FieldSpec[] = [
    { name: 'name', label: 'mfa.device_name', placeholder: 'Work phone', required: true },
    CODE,
];

export const PROFILE_FIELDS: FieldSpec[] = [{ name: 'name', label: 'profile.name', required: true }];
