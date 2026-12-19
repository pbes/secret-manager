use laravel::model::create;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::identity::{MfaDevice, User};

use super::regenerate_recovery_codes;

pub struct NewMfaDevice {
    pub name: String,
    pub secret: String,
    pub verified_step: i64,
}

/// Stores a verified authenticator. The first device also issues recovery codes, returned once.
pub async fn execute(user: &User, device: &NewMfaDevice) -> laravel::Result<Option<Vec<String>>> {
    let is_first = !user.has_mfa().await?;
    let stored = create!(MfaDevice {
        user_id: user.id,
        name: &device.name,
        secret: &device.secret,
        last_used_step: device.verified_step,
    })
    .await?;
    let event = Event::new(action::MFA_DEVICE_ADDED).by(user.id, &user.email).on(
        target_kind::MFA_DEVICE,
        stored.id,
        &stored.name,
    );
    record_event::execute(&event).await?;

    if is_first {
        return Ok(Some(regenerate_recovery_codes::execute(user).await?));
    }
    Ok(None)
}
