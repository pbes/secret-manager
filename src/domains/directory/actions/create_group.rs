use laravel::model::create;
use laravel::str::Uuid;

use crate::domains::audit::{Event, record_event};
use crate::domains::directory::Group;
use crate::domains::identity::User;
use crate::shared::validation::unique_as_invalid;

pub struct NewGroup {
    pub parent_id: Option<Uuid>,
    pub name: String,
    pub description: Option<String>,
    pub hidden: bool,
}

/// Creates a group; callers authorize (admins for roots, editors of the parent otherwise).
pub async fn execute(actor: &User, input: &NewGroup) -> laravel::Result<Group> {
    let created = create!(Group {
        parent_id: input.parent_id,
        name: input.name.trim(),
        description: input.description.as_deref(),
        hidden: input.hidden,
    })
    .await;
    let group = unique_as_invalid(created, "name", "A sibling group already has this name.")?;
    let event = Event::new("group.created")
        .by(actor.id, &actor.email)
        .on("group", group.id, &group.name)
        .with(serde_json::json!({ "parent_id": group.parent_id, "hidden": group.hidden }));
    record_event::execute(&event).await?;

    Ok(group)
}
