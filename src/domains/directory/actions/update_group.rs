use laravel::model::update;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::directory::Group;
use crate::domains::identity::User;
use crate::shared::validation::unique_as_invalid;

pub struct GroupChanges {
    pub name: String,
    pub description: Option<String>,
    pub hidden: bool,
}

pub async fn execute(actor: &User, group: &mut Group, changes: &GroupChanges) -> laravel::Result<()> {
    let before = serde_json::json!({ "name": group.name, "description": group.description, "hidden": group.hidden });
    let updated = update!(group {
        name: changes.name.trim(),
        description: changes.description.as_deref(),
        hidden: changes.hidden,
    })
    .await;
    unique_as_invalid(updated, "name", "A sibling group already has this name.")?;
    let after = serde_json::json!({ "name": group.name, "description": group.description, "hidden": group.hidden });
    let event = Event::new(action::GROUP_UPDATED)
        .by(actor.id, &actor.email)
        .on(target_kind::GROUP, group.id, &group.name)
        .with(serde_json::json!({ "from": before, "to": after }));

    record_event::execute(&event).await
}
