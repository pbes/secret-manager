use laravel::db;
use laravel::model::create;
use laravel::str::Uuid;
use laravel::time::civil;

use crate::domains::audit::{Event, record_event};
use crate::domains::identity::User;
use crate::domains::secrets::{Secret, SecretVersion};
use crate::shared::validation::unique_as_invalid;

pub struct NewSecret {
    pub group_id: Uuid,
    pub name: String,
    pub description: Option<String>,
    pub public_value: Option<String>,
    pub slug: Option<String>,
    pub expires_on: Option<civil::Date>,
    pub value: String,
}

/// Creates a secret with its first encrypted version.
pub async fn execute(actor: &User, input: &NewSecret) -> laravel::Result<Secret> {
    db::transaction(async |_| {
        let created = create!(Secret {
            group_id: input.group_id,
            name: input.name.trim(),
            description: input.description.as_deref(),
            public_value: input.public_value.as_deref(),
            slug: input.slug.as_deref().map(str::to_lowercase),
            expires_on: input.expires_on,
        })
        .await;
        let secret = unique_as_invalid(created, "name", "This name or slug is already taken.")?;
        create!(SecretVersion { secret_id: secret.id, version: 1, value: &input.value, created_by: actor.id }).await?;
        let event = Event::new("secret.created").by(actor.id, &actor.email).on("secret", secret.id, &secret.name);
        record_event::execute(&event).await?;

        Ok(secret)
    })
    .await
}
