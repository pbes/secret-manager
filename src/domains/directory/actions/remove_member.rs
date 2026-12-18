use crate::domains::audit::{Event, record_event};
use crate::domains::directory::{Group, Membership};
use crate::domains::identity::User;

pub async fn execute(admin: &User, group: &Group, membership: Membership) -> laravel::Result<()> {
    let event = Event::new("membership.removed")
        .by(admin.id, &admin.email)
        .on("group", group.id, &group.name)
        .with(serde_json::json!({ "user_id": membership.user_id, "role": membership.role }));
    membership.delete().await?;

    record_event::execute(&event).await
}
