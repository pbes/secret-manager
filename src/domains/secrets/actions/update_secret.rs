use laravel::db;
use laravel::model::{create, update};
use laravel::time::{Timestamp, civil};

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::identity::User;
use crate::domains::secrets::{Secret, SecretVersion};
use crate::shared::validation::unique_as_invalid;

pub struct SecretChanges {
    pub name: String,
    pub description: Option<String>,
    pub public_value: Option<String>,
    pub slug: Option<String>,
    pub expires_on: Option<civil::Date>,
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
        let event = Event::new(action::SECRET_UPDATED)
            .by(actor.id, &actor.email)
            .on(target_kind::SECRET, secret.id, &secret.name)
            .with(details);

        record_event::execute(&event).await
    })
    .await
}

async fn save_metadata(secret: &mut Secret, changes: &SecretChanges) -> laravel::Result<()> {
    let new_expiry = secret.expires_on != changes.expires_on;
    let updated = update!(secret {
        name: changes.name.trim(),
        description: changes.description.as_deref(),
        public_value: changes.public_value.as_deref(),
        slug: changes.slug.as_deref().map(str::to_lowercase),
        expires_on: changes.expires_on,
    })
    .await;
    unique_as_invalid(updated, "name", "This name or slug is already taken.")?;
    if new_expiry {
        rearm_expiry_notices(secret).await?;
    }

    Ok(())
}

/// A new expiry date earns its own warning and notice.
async fn rearm_expiry_notices(secret: &mut Secret) -> laravel::Result<()> {
    update!(secret { expiry_warned_at: None::<Timestamp>, expired_notified_at: None::<Timestamp> }).await
}

fn metadata(secret: &Secret) -> serde_json::Value {
    serde_json::json!({
        "name": secret.name,
        "description": secret.description,
        "public_value": secret.public_value,
        "slug": secret.slug,
        "expires_on": secret.expires_on,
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
