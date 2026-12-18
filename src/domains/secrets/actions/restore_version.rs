use laravel::model::create;

use crate::domains::audit::{Event, record_event};
use crate::domains::identity::User;
use crate::domains::secrets::{Secret, SecretVersion};

/// Makes an old value current again by appending it as the newest version.
pub async fn execute(actor: &User, secret: &Secret, version: SecretVersion) -> laravel::Result<()> {
    laravel::abort_unless(version.secret_id == secret.id, 404)?;
    let latest = SecretVersion::query()
        .filter(SecretVersion::secret_id.eq(secret.id))
        .max(SecretVersion::version)
        .await?
        .unwrap_or(0);
    let value: &str = &version.value;
    create!(SecretVersion { secret_id: secret.id, version: latest + 1, value: value, created_by: actor.id }).await?;
    let event = Event::new("secret.version_restored")
        .by(actor.id, &actor.email)
        .on("secret", secret.id, &secret.name)
        .with(serde_json::json!({ "restored_version": version.version, "new_version": latest + 1 }));

    record_event::execute(&event).await
}
