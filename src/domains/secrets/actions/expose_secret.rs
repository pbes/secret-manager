use serde::Serialize;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::identity::User;
use crate::domains::secrets::{Secret, SecretVersion};

#[derive(Clone, Copy, Debug, Serialize)]
pub enum Exposure {
    /// Shown on screen.
    Reveal,
    /// Copied to the clipboard without being shown.
    Copy,
}

/// Returns the current secret value and records who saw or copied it. Callers authorize.
pub async fn execute(actor: &User, secret: &Secret, exposure: Exposure) -> laravel::Result<String> {
    let current = SecretVersion::query()
        .filter(SecretVersion::secret_id.eq(secret.id))
        .order_by(SecretVersion::version.desc())
        .first_or_fail()
        .await?;
    let action = match exposure {
        Exposure::Reveal => action::SECRET_REVEALED,
        Exposure::Copy => action::SECRET_COPIED,
    };
    let event = Event::new(action)
        .by(actor.id, &actor.email)
        .on(target_kind::SECRET, secret.id, &secret.name)
        .with(serde_json::json!({ "version": current.version }));
    record_event::execute(&event).await?;

    Ok(current.value.into_inner())
}
