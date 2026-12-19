use laravel::model::update;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::directory::Group;
use crate::domains::identity::User;
use crate::domains::secrets::Secret;
use crate::shared::validation::unique_as_invalid;

/// Moves a secret to another group; callers authorize editor access on both groups.
pub async fn execute(actor: &User, secret: &mut Secret, target: &Group) -> laravel::Result<()> {
    let from = secret.group_id;
    let moved = update!(secret { group_id: target.id }).await;
    unique_as_invalid(moved, "group_id", "The destination already has a secret with this name.")?;
    let event = Event::new(action::SECRET_MOVED)
        .by(actor.id, &actor.email)
        .on(target_kind::SECRET, secret.id, &secret.name)
        .with(serde_json::json!({ "from_group": from, "to_group": target.id }));

    record_event::execute(&event).await
}
