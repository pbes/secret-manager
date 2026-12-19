use laravel::model::update;
use laravel::time::Timestamp;
use laravel::validation::invalid;

use crate::domains::audit::{Event, action, record_event, target_kind};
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
    let event =
        Event::new(action::SECRET_RESTORED).by(admin.id, &admin.email).on(target_kind::SECRET, secret.id, &secret.name);

    record_event::execute(&event).await
}
