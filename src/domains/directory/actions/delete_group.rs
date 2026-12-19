use laravel::db;
use laravel::model::update;
use laravel::validation::invalid;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::directory::Group;
use crate::domains::identity::User;

/// Moves an empty group to the trash.
pub async fn execute(actor: &User, mut group: Group) -> laravel::Result<()> {
    let id = group.id;
    let is_empty = db::query!(
        "SELECT NOT EXISTS (SELECT 1 FROM groups WHERE parent_id = {id} AND deleted_at IS NULL) \
         AND NOT EXISTS (SELECT 1 FROM secrets WHERE group_id = {id} AND deleted_at IS NULL)"
    )
    .scalar::<bool>()
    .await?
    .unwrap_or(false);
    if !is_empty {
        invalid!(group => "Only empty groups can be deleted. Move or delete its subgroups and secrets first.");
    }
    update!(group { deleted_at: laravel::now() }).await?;
    let event =
        Event::new(action::GROUP_DELETED).by(actor.id, &actor.email).on(target_kind::GROUP, group.id, &group.name);

    record_event::execute(&event).await
}
