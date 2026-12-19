use laravel::model::update;
use laravel::str::Uuid;
use laravel::validation::invalid;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::directory::{AccessMap, Group};
use crate::domains::identity::User;
use crate::shared::validation::unique_as_invalid;

pub struct GroupMove<'a> {
    pub group: &'a mut Group,
    pub new_parent: Option<Uuid>,
    /// The actor's access map, used to reject moving a group into its own subtree.
    pub access: &'a AccessMap,
}

pub async fn execute(actor: &User, change: GroupMove<'_>) -> laravel::Result<()> {
    let group_id = change.group.id;
    if change.new_parent.is_some_and(|parent| change.access.is_within(parent, group_id)) {
        invalid!(parent_id => "A group can't move into itself or one of its subgroups.");
    }
    let from = change.group.parent_id;
    let moved = update!(change.group { parent_id: change.new_parent }).await;
    unique_as_invalid(moved, "parent_id", "The destination already has a group with this name.")?;
    let event = Event::new(action::GROUP_MOVED)
        .by(actor.id, &actor.email)
        .on(target_kind::GROUP, group_id, &change.group.name)
        .with(serde_json::json!({ "from_parent": from, "to_parent": change.new_parent }));

    record_event::execute(&event).await
}
