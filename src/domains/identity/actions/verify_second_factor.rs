use laravel::model::update;
use laravel::rate_limit::{self, Limit};
use laravel::validation::invalid;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::identity::{MfaDevice, RecoveryCode, User, totp};
use crate::shared::tokens;

const MAX_CODE_ATTEMPTS_PER_MINUTE: u32 = 5;

pub struct SecondFactor {
    pub code: Option<String>,
    pub recovery_code: Option<String>,
}

/// Accepts a fresh TOTP code from any of the user's devices, or an unused recovery code.
pub async fn execute(user: &User, answer: &SecondFactor) -> laravel::Result<()> {
    let key = format!("mfa:{}", user.id);
    if rate_limit::attempt(&key, Limit::per_minute(MAX_CODE_ATTEMPTS_PER_MINUTE)).await?.is_err() {
        invalid!(code => "Too many attempts. Please wait a minute and try again.");
    }
    let accepted = match (&answer.code, &answer.recovery_code) {
        (Some(code), _) => accept_totp(user, code).await?,
        (None, Some(recovery)) => accept_recovery_code(user, recovery).await?,
        (None, None) => false,
    };
    if !accepted {
        let event = Event::new(action::AUTH_MFA_FAILED).on(target_kind::USER, user.id, &user.email);
        record_event::execute(&event).await?;
        invalid!(code => "The code is invalid or was already used.");
    }

    rate_limit::clear(&key).await
}

async fn accept_totp(user: &User, code: &str) -> laravel::Result<bool> {
    let devices = MfaDevice::query().filter(MfaDevice::user_id.eq(user.id)).get().await?;
    for mut device in devices {
        let Some(step) = totp::matching_step(&device.secret, code) else {
            continue;
        };
        if device.last_used_step.is_some_and(|last| step <= last) {
            return Ok(false);
        }
        update!(device { last_used_step: step, last_used_at: laravel::now() }).await?;
        return Ok(true);
    }

    Ok(false)
}

async fn accept_recovery_code(user: &User, recovery: &str) -> laravel::Result<bool> {
    let hash = tokens::sha256_hex(&recovery.trim().to_lowercase());
    let unused = RecoveryCode::user_id.eq(user.id) & RecoveryCode::code_hash.eq(hash) & RecoveryCode::used_at.is_null();
    let Some(mut code) = RecoveryCode::query().filter(unused).first().await? else {
        return Ok(false);
    };
    update!(code { used_at: laravel::now() }).await?;
    let event =
        Event::new(action::MFA_RECOVERY_CODE_USED).by(user.id, &user.email).on(target_kind::USER, user.id, &user.email);
    record_event::execute(&event).await?;

    Ok(true)
}
