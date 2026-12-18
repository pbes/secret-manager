use laravel::validation::invalid;

use crate::config::Security;
use crate::domains::audit::{Event, record_event};
use crate::domains::identity::{MfaDevice, User};

pub async fn execute(user: &User, device: MfaDevice) -> laravel::Result<()> {
    laravel::abort_unless(device.user_id == user.id, 404)?;
    let remaining = MfaDevice::query().filter(MfaDevice::user_id.eq(user.id)).count().await?;
    if remaining <= 1 && laravel::config().section::<Security>().mfa_required {
        invalid!(device => "You can't remove your last authenticator while MFA is required.");
    }
    let event = Event::new("mfa.device_removed").by(user.id, &user.email).on("mfa_device", device.id, &device.name);
    device.delete().await?;

    record_event::execute(&event).await
}
