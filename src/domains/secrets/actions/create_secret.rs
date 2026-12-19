use laravel::db;
use laravel::model::create;
use laravel::str::Uuid;
use laravel::time::civil;

use crate::domains::audit::{Event, action, record_event, target_kind};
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

const FIRST_VERSION: i32 = 1;

/// Creates a secret with its first encrypted version.
pub async fn execute(actor: &User, input: &NewSecret) -> laravel::Result<Secret> {
    db::transaction(async |_| {
        let secret = insert_secret(input).await?;
        create!(SecretVersion {
            secret_id: secret.id,
            version: FIRST_VERSION,
            value: &input.value,
            created_by: actor.id
        })
        .await?;
        record_event::execute(&created_event(actor, &secret)).await?;

        Ok(secret)
    })
    .await
}

async fn insert_secret(input: &NewSecret) -> laravel::Result<Secret> {
    let created = create!(Secret {
        group_id: input.group_id,
        name: input.name.trim(),
        description: input.description.as_deref(),
        public_value: input.public_value.as_deref(),
        slug: input.slug.as_deref().map(str::to_lowercase),
        expires_on: input.expires_on,
    })
    .await;

    unique_as_invalid(created, "name", "This name or slug is already taken.")
}

fn created_event(actor: &User, secret: &Secret) -> Event {
    Event::new(action::SECRET_CREATED).by(actor.id, &actor.email).on(target_kind::SECRET, secret.id, &secret.name)
}
