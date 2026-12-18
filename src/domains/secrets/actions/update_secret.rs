use laravel::db;
use laravel::model::{create, update};

use crate::domains::audit::{Event, record_event};
use crate::domains::identity::User;
use crate::domains::secrets::{Secret, SecretVersion};
use crate::shared::validation::unique_as_invalid;

pub struct SecretChanges {
    pub name: String,
    pub description: Option<String>,
    pub public_value: Option<String>,
    pub slug: Option<String>,
    /// A new secret value; `None` keeps the current one.
    pub value: Option<String>,
}

/// Saves metadata and, when the value changes, appends a new encrypted version.
pub async fn execute(actor: &User, secret: &mut Secret, changes: &SecretChanges) -> laravel::Result<()> {
    db::transaction(async |_| {
        let before = metadata(secret);
        save_metadata(secret, changes).await?;
        let new_version = match &changes.value {
            Some(value) => Some(append_version(actor, secret, value).await?),
            None => None,
        };
        let details = serde_json::json!({ "from": before, "to": metadata(secret), "new_version": new_version });
        let event =
            Event::new("secret.updated").by(actor.id, &actor.email).on("secret", secret.id, &secret.name).with(details);

        record_event::execute(&event).await
    })
    .await
}

async fn save_metadata(secret: &mut Secret, changes: &SecretChanges) -> laravel::Result<()> {
    let updated = update!(secret {
        name: changes.name.trim(),
        description: changes.description.as_deref(),
        public_value: changes.public_value.as_deref(),
        slug: changes.slug.as_deref().map(str::to_lowercase),
    })
    .await;

    unique_as_invalid(updated, "name", "This name or slug is already taken.")
}

fn metadata(secret: &Secret) -> serde_json::Value {
    serde_json::json!({
        "name": secret.name,
        "description": secret.description,
        "public_value": secret.public_value,
        "slug": secret.slug,
    })
}

async fn append_version(actor: &User, secret: &Secret, value: &str) -> laravel::Result<i32> {
    let latest = SecretVersion::query()
        .filter(SecretVersion::secret_id.eq(secret.id))
        .max(SecretVersion::version)
        .await?
        .unwrap_or(0);
    let version = latest + 1;
    create!(SecretVersion { secret_id: secret.id, version, value: value, created_by: actor.id }).await?;

    Ok(version)
}
