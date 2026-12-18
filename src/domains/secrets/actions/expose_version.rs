use crate::domains::audit::{Event, record_event};
use crate::domains::identity::User;
use crate::domains::secrets::{Secret, SecretVersion};

/// Returns a historical value and records the access. Callers authorize (editors only).
pub async fn execute(actor: &User, secret: &Secret, version: SecretVersion) -> laravel::Result<String> {
    laravel::abort_unless(version.secret_id == secret.id, 404)?;
    let event = Event::new("secret.version_revealed")
        .by(actor.id, &actor.email)
        .on("secret", secret.id, &secret.name)
        .with(serde_json::json!({ "version": version.version }));
    record_event::execute(&event).await?;

    Ok(version.value.into_inner())
}
