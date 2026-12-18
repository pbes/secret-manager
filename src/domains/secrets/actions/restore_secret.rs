use laravel::model::update;
use laravel::time::Timestamp;
use laravel::validation::invalid;

use crate::domains::audit::{Event, record_event};
use crate::domains::directory::Group;
use crate::domains::identity::User;
use crate::domains::secrets::Secret;
use crate::shared::validation::unique_as_invalid;

pub async fn execute(admin: &User, mut secret: Secret) -> laravel::Result<()> {
    if Group::find_or_fail(secret.group_id).await?.is_deleted() {
        invalid!(secret => "Restore the secret's group first.");
    }
    let restored = update!(secret { deleted_at: None::<Timestamp> }).await;
    unique_as_invalid(restored, "secret", "The group already has a secret with this name. Rename it first.")?;
    let event = Event::new("secret.restored").by(admin.id, &admin.email).on("secret", secret.id, &secret.name);

    record_event::execute(&event).await
}
