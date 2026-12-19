use laravel::http::StatusCode;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::identity::User;
use crate::domains::secrets::{Secret, SecretVersion};

/// Returns a historical value and records the access. Callers authorize (editors only).
pub async fn execute(actor: &User, secret: &Secret, version: SecretVersion) -> laravel::Result<String> {
    laravel::abort_unless(version.secret_id == secret.id, StatusCode::NOT_FOUND)?;
    let event = Event::new(action::SECRET_VERSION_REVEALED)
        .by(actor.id, &actor.email)
        .on(target_kind::SECRET, secret.id, &secret.name)
        .with(serde_json::json!({ "version": version.version }));
    record_event::execute(&event).await?;

    Ok(version.value.into_inner())
}
