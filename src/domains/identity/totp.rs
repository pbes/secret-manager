//! RFC 6238 TOTP helpers (30 s steps, 6 digits, ±1 step skew).

use serde::Serialize;
use totp_rs::{Builder, Secret, Totp};

#[derive(Debug, Clone, Serialize)]
pub struct Provisioning {
    pub secret: String,
    pub otpauth_url: String,
    pub qr_code: String,
}

pub fn new_secret() -> String {
    Secret::generate().to_base32()
}

pub fn provisioning(secret: &str, account: &str) -> laravel::Result<Provisioning> {
    let totp = build(secret, account)?;
    let otpauth_url = totp.to_url()?;
    let qr = totp.to_qr_base64()?;

    Ok(Provisioning { secret: secret.to_owned(), otpauth_url, qr_code: format!("data:image/png;base64,{qr}") })
}

/// The matched time step when `code` is valid now, so callers can reject replays.
pub fn matching_step(secret: &str, code: &str) -> Option<i64> {
    let totp = build(secret, "verify").ok()?;
    let now = u64::try_from(laravel::now().timestamp().as_second()).ok()?;
    let step = totp.check(code.trim(), now)?;

    i64::try_from(step).ok()
}

/// The code an authenticator would show right now (used by tests and the dev seeder).
pub fn current_code(secret: &str) -> laravel::Result<String> {
    let totp = build(secret, "verify")?;
    let now = u64::try_from(laravel::now().timestamp().as_second())?;

    Ok(totp.generate(now).to_string())
}

fn build(secret: &str, account: &str) -> laravel::Result<Totp> {
    let secret = Secret::try_from_base32(secret)?;
    let issuer = laravel::config().app.name.replace(':', "");

    Builder::new()
        .with_secret(secret)
        .with_account_name(account.replace(':', ""))
        .with_issuer(Some(issuer))
        .build()
        .map_err(Into::into)
}
